const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const path = require('path');

const KEY = 'second-life-football-life-v2';
const existingAward = { year: 2030, category: '발롱도르', competition: '발롱도르', name: '2030 발롱도르' };

const store = {};
store[KEY] = JSON.stringify({
  format: 'second-life-football-life',
  version: 2,
  life: {
    careerAwards: [existingAward],
    history: [
      { year: 2028, path: 'academy', awards: [] },
      { year: 2029, path: 'professional', seasonLabel: '2029', ballonRank: 3 },
      { year: 2030, path: 'professional', awards: [existingAward] },
      { year: 2031, path: 'professional' }
    ]
  }
});

let reloaded = false;
const ctx = {
  localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = String(v)) },
  location: { reload: () => (reloaded = true) },
  console,
  setTimeout: (f) => f()
};

const code = fs.readFileSync(path.join(__dirname, '..', 'scripts', 'award-editor.js'), 'utf8');
vm.runInNewContext(code, ctx);

let life = JSON.parse(store[KEY]).life;
const years = life.careerAwards.filter((a) => a.category === '발롱도르').map((a) => a.year).sort();

assert.deepStrictEqual(years, [2029, 2030, 2031], '프로 시즌(2029~2031)만 추가, 유스(2028) 제외, 2030 중복 없음');
assert.strictEqual(life.history[1].ballonRank, undefined, '2위 이하 순위 기록 제거');
assert.strictEqual(life.history[3].awards.length, 1, 'history에 수상 반영');
assert.strictEqual(life.history[0].awards.length, 0, '유스 시즌은 수상 없음');

// 재실행해도 중복 없어야 함
vm.runInNewContext(code, ctx);
life = JSON.parse(store[KEY]).life;
assert.strictEqual(life.careerAwards.filter((a) => a.category === '발롱도르').length, 3, '재실행 시 중복 없음');

assert.ok(store[KEY + '-backup-ballon'], '백업 저장됨');
assert.ok(reloaded, '새로고침 호출됨');

console.log('PASS test-award-editor.js');
