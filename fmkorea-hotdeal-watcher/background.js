// ==================== 사용자 설정 영역 ====================
const CONFIG = {
  hotdealUrl: 'https://www.fmkorea.com/hotdeal',

  // 빈 배열 []이면 전체 카테고리 감시
  targetCategories: [],

  // 최우선 확인 키워드 (대소문자 무시, 화력 점수 보너스 적용)
  priorityTitleKeywords: ['에어팟', 'airpods', 'mxp63', 'mxp93'],

  // 제목에 포함되면 제외할 단어 (제외 없이 전부 보려면 []로 비우세요)
  excludeTitleKeywords: ['리퍼', '중고', '렌탈'],

  // 댓글 본문에서 감지할 '가격 오류' 관련 키워드
  commentErrorKeywords: [
    '가격 오류', '가격오류', '오류딜', '오류 같', '오류같',
    '취소엔딩', '취소 엔딩', '취소각', '배째',
    '잘못 올린', '잘못올린', '가격 실수', '가격실수', '역대급 오류'
  ],

  // 10분 내 추천수/화력 급상승 알림 설정
  hotAlert: {
    enabled: true,
    maxAgeMinutes: 10,         // 글 등록 후 10분 이내
    minVotes: 15,              // 추천수 15 이상이면 즉시 알림
    useWeightedScore: true,    // false로 바꾸면 순수 추천수(minVotes) 조건만 사용
    voteWeight: 1.0,           // 추천수 가중치
    commentWeight: 0.4,        // 댓글수 가중치
    priorityBonus: 5.0,        // 관심 키워드(에어팟 등) 포함 시 보너스 점수
    scoreThreshold: 20.0,      // 화력 점수 기준
    nightMultiplier: 0.7       // 새벽(01:00~07:00) 기준 완화 배율 (끄려면 1.0)
  },

  // 속도 및 차단 방지 설정
  scanIntervalMinutes: 1.5,          // 목록 확인 주기 (1.5분 = 90초)
  postFetchDelayMs: 2500,            // 게시글 간 최소 대기 시간 (2.5초 + 랜덤 1.5초)
  maxPostsPerCycle: 8,               // 1회 주기당 댓글 확인할 최대 게시글 수
  cooldownOnBlockMs: 10 * 60 * 1000  // 차단 의심 시 대기 시간 (10분)
};
// ==========================================================

const ALARM_NAME = 'fmk_hotdeal_scan';
const ICON_PATH = 'icons/icon128.png';

let isScanning = false;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const normalize = (str) => (str || '').replace(/\s+/g, ' ').trim().toLowerCase();

async function getStorage(defaults) {
  return chrome.storage.local.get(defaults);
}

async function setStatus(message) {
  const time = new Date().toLocaleTimeString('ko-KR', { hour12: false });
  await chrome.storage.local.set({ lastStatus: `[${time}] ${message}` });
}

function trimMap(obj, limit = 500) {
  const keys = Object.keys(obj);
  if (keys.length > limit) {
    keys.slice(0, keys.length - limit).forEach((k) => delete obj[k]);
  }
  return obj;
}

async function ensureOffscreenDocument() {
  const contexts = await chrome.runtime.getContexts({
    contextTypes: ['OFFSCREEN_DOCUMENT']
  });
  if (contexts.length > 0) return;

  await chrome.offscreen.createDocument({
    url: 'offscreen.html',
    reasons: ['DOM_PARSER'],
    justification: 'FMKorea 핫딜 목록 및 댓글 HTML 파싱'
  });
}

async function parseInOffscreen(type, html) {
  await ensureOffscreenDocument();
  return chrome.runtime.sendMessage({
    target: 'offscreen',
    type,
    html,
    baseUrl: CONFIG.hotdealUrl
  });
}

async function sendAlert(title, message, url) {
  const notifId = `fmk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const { notifUrls } = await getStorage({ notifUrls: {} });
  notifUrls[notifId] = url;
  trimMap(notifUrls, 100);
  await chrome.storage.local.set({ notifUrls });

  chrome.notifications.create(notifId, {
    type: 'basic',
    iconUrl: ICON_PATH,
    title,
    message,
    priority: 2
  });
}

function isPriorityPost(post) {
  const titleLower = normalize(post.title);
  return CONFIG.priorityTitleKeywords.some((kw) => titleLower.includes(normalize(kw)));
}

function isTargetPost(post) {
  const titleLower = normalize(post.title);
  const catLower = normalize(post.category);

  if (CONFIG.excludeTitleKeywords.some((kw) => titleLower.includes(normalize(kw)))) {
    return false;
  }
  if (CONFIG.targetCategories.length === 0) return true;

  const isTargetCat = CONFIG.targetCategories.some((cat) => catLower.includes(normalize(cat)));
  return isPriorityPost(post) || isTargetCat;
}

function evaluateHotPost(post) {
  const h = CONFIG.hotAlert;
  if (!h.enabled) return null;
  if (post.ageMinutes === null || post.ageMinutes > h.maxAgeMinutes) return null;

  const hour = new Date().getHours();
  const mult = hour >= 1 && hour < 7 ? h.nightMultiplier : 1.0;

  const effectiveMinVotes = Math.ceil(h.minVotes * mult);
  const effectiveThreshold = Number((h.scoreThreshold * mult).toFixed(1));

  const bonus = isPriorityPost(post) ? h.priorityBonus : 0;
  const score = Number(
    (post.voteCount * h.voteWeight + post.commentCount * h.commentWeight + bonus).toFixed(1)
  );

  if (post.voteCount >= effectiveMinVotes) {
    return {
      reason: `추천 급상승 (${post.ageMinutes}분 만에 추천 ${post.voteCount})`,
      score
    };
  }

  if (h.useWeightedScore && score >= effectiveThreshold) {
    return {
      reason: `화력 급상승 (${post.ageMinutes}분 · 추천 ${post.voteCount} / 댓글 ${post.commentCount} · ${score}점)`,
      score
    };
  }

  return null;
}

async function runScanCycle(force = false) {
  if (isScanning) return;

  const state = await getStorage({
    enabled: true,
    pausedUntil: 0,
    seenComments: {},
    alertedPosts: {},
    alertedHotPosts: {}
  });

  if (!force && !state.enabled) return;

  if (Date.now() < state.pausedUntil) {
    const remainMin = Math.ceil((state.pausedUntil - Date.now()) / 60000);
    await setStatus(`차단 보호 대기 중 (약 ${remainMin}분 남음)`);
    return;
  }

  isScanning = true;
  try {
    await setStatus('전체 목록 확인 중...');
    const listRes = await fetch(CONFIG.hotdealUrl, { credentials: 'include' });
    if (listRes.status === 403 || listRes.status === 429) {
      await chrome.storage.local.set({ pausedUntil: Date.now() + CONFIG.cooldownOnBlockMs });
      await setStatus(`접근 제한(${listRes.status}) 감지 → 10분 대기`);
      return;
    }

    const listHtml = await listRes.text();
    if (listHtml.includes('보안문자') || listHtml.includes('잠시 후 다시 시도')) {
      await chrome.storage.local.set({ pausedUntil: Date.now() + CONFIG.cooldownOnBlockMs });
      await setStatus('보안 확인 감지 → 10분 대기');
      return;
    }

    const allPosts = await parseInOffscreen('PARSE_LIST', listHtml);
    const targetPosts = allPosts.filter((p) => isTargetPost(p));

    const seenComments = state.seenComments;
    const alertedPosts = state.alertedPosts;
    const alertedHotPosts = state.alertedHotPosts;

    // 1단계: 10분 내 추천수/화력 급상승 즉시 체크 (추가 요청 없음)
    let hotAlertCount = 0;
    for (const post of targetPosts) {
      if (alertedHotPosts[post.postId]) continue;
      const hit = evaluateHotPost(post);
      if (hit) {
        alertedHotPosts[post.postId] = Date.now();
        hotAlertCount++;
        await sendAlert(
          `[초반 화력 포착] ${post.title}`,
          `${hit.reason}`,
          post.url
        );
      }
    }

    // 2단계: 새 댓글이 달린 글 중 '가격 오류' 댓글 확인
    const candidates = targetPosts
      .filter((p) => !alertedPosts[p.postId])
      .filter((p) => p.commentCount > (seenComments[p.postId] || 0))
      .sort((a, b) => {
        const prioDiff = Number(isPriorityPost(b)) - Number(isPriorityPost(a));
        if (prioDiff !== 0) return prioDiff;
        const diffA = a.commentCount - (seenComments[a.postId] || 0);
        const diffB = b.commentCount - (seenComments[b.postId] || 0);
        return diffB - diffA;
      })
      .slice(0, CONFIG.maxPostsPerCycle);

    let errorAlertCount = 0;
    for (let i = 0; i < candidates.length; i++) {
      const post = candidates[i];
      await setStatus(`댓글 확인 중 (${i + 1}/${candidates.length})`);

      const postRes = await fetch(post.url, { credentials: 'include' });
      if (postRes.status === 403 || postRes.status === 429) {
        await chrome.storage.local.set({ pausedUntil: Date.now() + CONFIG.cooldownOnBlockMs });
        await setStatus(`접근 제한(${postRes.status}) 감지 → 10분 대기`);
        break;
      }

      const postHtml = await postRes.text();
      const comments = await parseInOffscreen('PARSE_COMMENTS', postHtml);

      let matchedKeyword = null;
      let matchedComment = null;

      for (const cmt of comments) {
        const cmtNorm = normalize(cmt);
        const found = CONFIG.commentErrorKeywords.find((kw) => cmtNorm.includes(normalize(kw)));
        if (found) {
          matchedKeyword = found;
          matchedComment = cmt.slice(0, 80);
          break;
        }
      }

      seenComments[post.postId] = post.commentCount;

      if (matchedKeyword) {
        alertedPosts[post.postId] = Date.now();
        errorAlertCount++;
        await sendAlert(
          `[가격 오류 감지: ${matchedKeyword}] ${post.title}`,
          `댓글: "${matchedComment}"`,
          post.url
        );
      }

      if (i < candidates.length - 1) {
        await sleep(CONFIG.postFetchDelayMs + Math.floor(Math.random() * 1500));
      }
    }

    await chrome.storage.local.set({
      seenComments: trimMap(seenComments, 500),
      alertedPosts: trimMap(alertedPosts, 500),
      alertedHotPosts: trimMap(alertedHotPosts, 500)
    });
    await setStatus(
      `완료 (댓글확인 ${candidates.length}건 / 화력 ${hotAlertCount} / 오류 ${errorAlertCount})`
    );
  } catch (err) {
    await setStatus(`오류 발생: ${err.message}`);
  } finally {
    isScanning = false;
  }
}

async function setupAlarm() {
  const existing = await chrome.alarms.get(ALARM_NAME);
  if (!existing) {
    chrome.alarms.create(ALARM_NAME, {
      delayInMinutes: 0.1,
      periodInMinutes: CONFIG.scanIntervalMinutes
    });
  }
}

chrome.runtime.onInstalled.addListener(async () => {
  await chrome.storage.local.set({ enabled: true });
  await setupAlarm();
  await setStatus('설치 완료 · 백그라운드 감시 시작');
});

chrome.runtime.onStartup.addListener(async () => {
  await setupAlarm();
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM_NAME) {
    runScanCycle(false);
  }
});

chrome.notifications.onClicked.addListener(async (notifId) => {
  const { notifUrls } = await getStorage({ notifUrls: {} });
  const url = notifUrls[notifId];
  if (url) {
    chrome.tabs.create({ url });
    chrome.notifications.clear(notifId);
  }
});

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.target === 'offscreen') return;

  if (msg.type === 'SCAN_NOW') {
    runScanCycle(true).then(() => sendResponse({ ok: true }));
    return true;
  }
  if (msg.type === 'TEST_ALERT') {
    sendAlert(
      '알림 테스트 성공',
      '10분 내 추천수 급상승 또는 가격 오류 댓글이 감지되면 이 알림이 뜹니다.',
      CONFIG.hotdealUrl
    ).then(() => sendResponse({ ok: true }));
    return true;
  }
});
