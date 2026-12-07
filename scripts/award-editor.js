(() => {
  const KEY = "second-life-football-life-v2";
  const raw = localStorage.getItem(KEY);
  if (!raw) throw new Error("세이브를 찾지 못했습니다. 변경하지 않았습니다.");

  const data = JSON.parse(raw);
  const life = data?.life;
  if (!life || !Array.isArray(life.history)) throw new Error("커리어 기록을 찾지 못했습니다. 변경하지 않았습니다.");

  localStorage.setItem(KEY + "-backup-ballon", raw);

  life.careerAwards ??= [];
  const owned = new Set(
    life.careerAwards.filter((a) => a.category === "발롱도르").map((a) => a.awardYear ?? a.year)
  );

  let added = 0;
  for (const h of life.history) {
    if (h.path !== "professional") continue;
    if (owned.has(h.year)) { delete h.ballonRank; continue; }

    const award = {
      year: h.year,
      seasonLabel: h.seasonLabel ?? String(h.year),
      competition: "발롱도르",
      category: "발롱도르",
      name: `${h.year} 발롱도르`,
      value: 9.99,
      details: "수동 기록",
      benchmark: 5.3
    };
    life.careerAwards.push(award);
    (h.awards ??= []).push(award);
    delete h.ballonRank;
    owned.add(h.year);
    added++;
  }

  localStorage.setItem(KEY, JSON.stringify(data));
  console.log(`발롱도르 ${added}개 추가, 총 ${owned.size}개`);

  setTimeout(() => location.reload(), 300);
})();
