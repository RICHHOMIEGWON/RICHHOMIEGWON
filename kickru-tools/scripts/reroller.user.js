// ==UserScript==
// @name         Kickru Potential Reroller
// @match        https://kickru.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(() => {
  const KEY = 'second-life-football-life-v2';
  const TARGET = 98, MAX = 500;
  let running = false;

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const getRaw = () => localStorage.getItem(KEY);

  function getPotential() {
    try {
      const v = JSON.parse(getRaw())?.life?.core?.player?.potential;
      return typeof v === 'number' ? v : null;
    } catch {
      return null;
    }
  }

  const txt = b => b.innerText.replace(/\s+/g, ' ').trim();
  const visible = e => e && e.getClientRects().length && !e.disabled;
  const btns = () => [...document.querySelectorAll('button')].filter(visible);
  const byText = t => btns().find(b => txt(b).includes(t));
  const exact = t => btns().find(b => txt(b) === t);
  const byLabel = l => btns().find(b => b.getAttribute('aria-label') === l);
  const applyBtn = () => {
    const b = document.querySelector('.su-load-go')?.closest('button');
    return visible(b) ? b : null;
  };
  const styleBtn = () => [...document.querySelectorAll('button.su-cand')].find(visible);

  const isFocusScreen = () => document.body.innerText.includes('집중해서 키울 능력치');
  const topTwoRows = () => {
    const cands = [...document.querySelectorAll('button, [role="checkbox"], [role="button"], li, label, div')]
      .filter(e => visible(e) && txt(e).length < 20 && /^\S+ \d{1,3}$/.test(txt(e)));
    const rows = cands.filter(e => !cands.some(o => o !== e && e.contains(o)));
    return rows
      .map(el => ({ el, v: parseInt(txt(el).match(/(\d{1,3})$/)[1], 10) }))
      .sort((a, b) => b.v - a.v)
      .slice(0, 2)
      .map(r => r.el);
  };

  function realClick(el) {
    const r = el.getBoundingClientRect();
    const o = { bubbles: true, cancelable: true, view: window,
      clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 };
    for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) {
      const E = t.startsWith('pointer') ? PointerEvent : MouseEvent;
      el.dispatchEvent(new E(t, o));
    }
  }

  async function waitFor(fn, ms = 8000) {
    const end = Date.now() + ms;
    while (Date.now() < end) { const v = fn(); if (v) return v; await sleep(200); }
    throw new Error('버튼/상태를 찾지 못함');
  }

  const panel = document.createElement('div');
  panel.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647;padding:12px;border-radius:10px;background:#171923;color:#fff;font:13px sans-serif';
  panel.innerHTML = '<div id="s">대기 중</div><button id="go">시작</button> <button id="no">중지</button>';
  document.body.appendChild(panel);
  const say = t => panel.querySelector('#s').textContent = t;
  panel.querySelector('#no').onclick = () => { running = false; say('중지됨'); };
  panel.querySelector('#go').onclick = main;

  async function main() {
    if (running) return;
    running = true;

    try {
      for (let i = 1; running && i <= MAX; i++) {
        const p0 = getPotential();
        if (p0 !== null && p0 >= TARGET) { say(`목표 달성! 잠재력 ${p0}`); break; }

        const before = getRaw();
        if (before) {
          say(`#${i}/${MAX} 초기화 중`);
          realClick(await waitFor(() => byLabel('설정')));
          realClick(await waitFor(() => byText('새로운 인생 시작')));
          realClick(await waitFor(() => byText('확인')));
          await sleep(1000);
        }

        say(`#${i}/${MAX} 선수 생성 중`);
        const last = {};
        const click = (k, b, cd) => {
          if (!b || Date.now() - (last[k] || 0) < cd) return false;
          last[k] = Date.now();
          realClick(b);
          return true;
        };

        const end = Date.now() + 40000;
        let p = null;
        let picked = false;

        while (running && Date.now() < end) {
          const now = getRaw();
          if (now && now !== before && getPotential() !== null) { p = getPotential(); break; }

          const ap = applyBtn();
          const nextReady = ap && last.apply && Date.now() - last.apply > 800;

          if (click('start', byText('유스 시즌 시작'), 3000)) {}
          else if (click('a2', byText('이 아바타로 할게요'), 1500)) {}
          else if (click('a1', byLabel('아바타 1'), 1500)) {}
          else if (click('s2', byText('이 스타일로 할게요'), 1500)) {}
          else if (click('s1', styleBtn(), 1500)) {}
          else if (isFocusScreen()) {
            if (!picked) {
              const rows = topTwoRows();
              if (rows.length === 2) {
                for (const r of rows) { realClick(r); await sleep(250); }
                picked = true;
                await sleep(400);
              }
            } else {
              click('make', byText('선수 만들기'), 3000);
            }
          }
          else if (click('make', byText('선수 만들기'), 3000)) {}
          else if (ap && !last.apply) { click('apply', ap, 99999); }
          else if ((!ap || nextReady) && click('next', exact('다음'), 1500)) {}
          await sleep(300);
        }

        if (!running) break;
        if (p === null) {
          throw new Error('잠재력을 읽지 못함 (life.core.player.potential 경로 확인 필요)');
        }

        say(`#${i}/${MAX} 잠재력 ${p}`);
        if (p >= TARGET) { say(`목표 달성! 잠재력 ${p} (${i}회)`); break; }
        await sleep(800);
      }
    } catch (e) {
      say('중단: ' + e.message);
      console.error(e);
    }
    running = false;
  }
})();
