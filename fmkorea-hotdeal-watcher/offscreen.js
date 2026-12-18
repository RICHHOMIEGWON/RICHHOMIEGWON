function parseAgeMinutes(rawText) {
  const text = (rawText || '').replace(/\s+/g, ' ').trim();
  if (!text) return null;

  if (text.includes('방금') || text.includes('초 전')) return 0;

  const minMatch = text.match(/(\d+)\s*분\s*전/);
  if (minMatch) return parseInt(minMatch[1], 10);

  const hourMatch = text.match(/(\d+)\s*시간\s*전/);
  if (hourMatch) return parseInt(hourMatch[1], 10) * 60;

  // 오늘 작성된 HH:MM 형식 처리
  const hmMatch = text.match(/^(\d{1,2}):(\d{2})$/);
  if (hmMatch) {
    const postH = parseInt(hmMatch[1], 10);
    const postM = parseInt(hmMatch[2], 10);
    const now = new Date();
    const nowTotal = now.getHours() * 60 + now.getMinutes();
    const postTotal = postH * 60 + postM;

    let diff = nowTotal - postTotal;
    // 자정 전후(예: 23:55 작성 → 00:03 확인) 보정
    if (diff < -60) diff += 1440;
    if (diff < 0) diff = 0;
    return diff;
  }

  // 날짜 형식(YYYY.MM.DD 등)은 10분 초과로 간주
  if (/\d{2,4}[.\-/]\d{1,2}/.test(text)) return 9999;

  return null;
}

function parseVoteCount(el) {
  // 펨코 핫딜 리스트/테이블의 추천수 영역 탐색 (댓글수 제외)
  const voteEl = el.querySelector(
    '.pc_voted_count .count, .voted_count, .vote_count, .count:not(.comment_count), td.m_no_voted'
  );
  if (voteEl) {
    const m = (voteEl.textContent || '').match(/\d+/);
    if (m) return parseInt(m[0], 10);
  }

  // 텍스트에 '추천 18' 형태로 들어있는 경우 보조 파싱
  const textMatch = (el.textContent || '').match(/추천\s*[: ]?\s*(\d+)/);
  return textMatch ? parseInt(textMatch[1], 10) : 0;
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.target !== 'offscreen') return;

  const doc = new DOMParser().parseFromString(msg.html, 'text/html');

  if (msg.type === 'PARSE_LIST') {
    const items = doc.querySelectorAll('.fm_best_widget li.li, ul.bd_lst li, table.bd_lst tbody tr');
    const posts = [];

    items.forEach((el) => {
      if (el.classList.contains('notice') || el.querySelector('.notice')) return;

      const linkEl =
        el.querySelector('a.hotdeal_var8') ||
        el.querySelector('h3.title a') ||
        el.querySelector('td.title a.hx') ||
        el.querySelector('a[href*="/"]');

      if (!linkEl) return;

      const href = linkEl.getAttribute('href') || '';
      const idMatch = href.match(/\/(\d{7,})|document_srl=(\d+)/);
      if (!idMatch) return;

      const postId = idMatch[1] || idMatch[2];
      const url = new URL(href, msg.baseUrl).href;
      const title = (linkEl.textContent || '').replace(/\s+/g, ' ').trim();

      const catEl = el.querySelector('.category, td.cate, span.cate');
      const category = (catEl ? catEl.textContent : '').replace(/\s+/g, ' ').trim();

      const cmtEl = el.querySelector('.comment_count, a.replyNum, span.replyNum');
      const cmtNumMatch = (cmtEl ? cmtEl.textContent : '').match(/\d+/);
      const commentCount = cmtNumMatch ? parseInt(cmtNumMatch[0], 10) : 0;

      const timeEl = el.querySelector('.regdate, td.time, span.time');
      const ageMinutes = parseAgeMinutes(timeEl ? timeEl.textContent : '');
      const voteCount = parseVoteCount(el);

      posts.push({ postId, url, title, category, commentCount, voteCount, ageMinutes });
    });

    sendResponse(posts);
    return;
  }

  if (msg.type === 'PARSE_COMMENTS') {
    const commentNodes = doc.querySelectorAll(
      '#cmtPosition .xe_content, .fdb_lst_ul .xe_content, .fdb_lst_ul .comment-content, .comment_content'
    );
    const comments = Array.from(commentNodes)
      .map((n) => (n.textContent || '').replace(/\s+/g, ' ').trim())
      .filter(Boolean);

    sendResponse(comments);
  }
});
