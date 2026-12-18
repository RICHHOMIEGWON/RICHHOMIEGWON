const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const path = require('path');

const KEY = 'second-life-football-life-v2';
const attrs = ['pace', 'shooting', 'passing', 'dribbling', 'defending', 'physical', 'reflexes', 'handling', 'positioning', 'kicking'];
const mkAttrs = (v) => Object.fromEntries(attrs.map((a) => [a, v]));

const store = {};
store[KEY] = JSON.stringify({
  format: 'second-life-football-life',
  version: 2,
  savedAt: 'x',
  life: {
    rules: 4,
    core: {
      player: {
        name: '테스트',
        attributes: mkAttrs(70),
        potential: 80,
        energy: 40,
        morale: 30,
        reputation: 20,
        injury: 12,
        weakFoot: 25
      }
    },
    seasonStartAttributes: mkAttrs(70),
    hiddenCurve: 'late',
    hiddenDurability: 1.3,
    weakFoot: 25,
    developmentProfile: { version: 1, seed: 5, curve: 'late', speed: 1, potential: 80 },
    events: [
      { kind: 'injury', severity: 3, remainingWeeks: 20, resolved: false, code: 'acl' },
      { kind: 'growth', remainingWeeks: 0 }
    ],
    history: [{ events: [{ code: 'acl' }] }],
    military: { status: 'pending', monthsRemaining: 0 }
  }
});

let reloaded = false;
const ctx = {
  localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = String(v)) },
  location: { reload: () => (reloaded = true) },
  console,
  setTimeout: (f) => f(),
  alert() {}
};

const code = fs.readFileSync(path.join(__dirname, '..', 'scripts', 'save-editor.js'), 'utf8');
vm.runInNewContext(code, ctx);

const out = JSON.parse(store[KEY]).life;
const p = out.core.player;

assert.ok(attrs.every((a) => p.attributes[a] === 99 && out.seasonStartAttributes[a] === 99), '능력치/시즌시작 능력치 99');
assert.ok(p.potential === 99 && out.generationalTalent, '잠재력 99');
assert.ok(out.hiddenCurve === 'long' && out.developmentProfile.curve === 'long', '노화 곡선 long 적용');
assert.strictEqual(out.hiddenDurability, 0.75, '부상확률 최저값 적용');
assert.ok(p.injury === 0 && out.events[0].resolved && out.events[0].injuryLossApplied, '부상 해제');
assert.ok(p.energy === 100 && p.morale === 100 && p.reputation === 100, '컨디션 최대');
assert.ok(out.weakFoot === 100 && p.weakFoot === 100, '약발 최대');
assert.strictEqual(out.history[0].events.length, 1, '기본값에서는 ACL 기록 유지 (clearAclHistory=false)');
assert.ok(store[KEY + '-backup'], '백업 저장됨');
assert.ok(reloaded, '새로고침 호출됨');

console.log('PASS test-save-editor.js');
