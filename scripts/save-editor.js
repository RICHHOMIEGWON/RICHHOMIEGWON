(() => {
  const OPT = {
    fixAging: true,
    stopInjuries: true,
    maxCondition: true,
    maxWeakFoot: true,
    clearAclHistory: false,
    clearMilitary: false,
    money: 0
  };
  const BEST_AGING_SEED = 652147;

  const KEY = "second-life-football-life-v2";
  const raw = localStorage.getItem(KEY);
  if (!raw) throw new Error("세이브를 찾지 못했습니다. 변경하지 않았습니다.");

  const data = JSON.parse(raw);
  const life = data?.life;
  const player = life?.core?.player;
  if (!player?.attributes) throw new Error("선수 능력치를 찾지 못했습니다. 변경하지 않았습니다.");

  localStorage.setItem(KEY + "-backup", raw);

  for (const k of Object.keys(player.attributes)) player.attributes[k] = 99;
  if (life.seasonStartAttributes)
    for (const k of Object.keys(life.seasonStartAttributes)) life.seasonStartAttributes[k] = 99;

  player.potential = 99;
  life.generationalTalent = true;
  life.potentialGrade = "generational";

  if (OPT.fixAging) {
    life.hiddenCurve = "long";
    const dp = (life.developmentProfile ??= {
      version: 1, seed: BEST_AGING_SEED, curve: "long", speed: 1.6, potential: 99
    });
    dp.seed = BEST_AGING_SEED;
    dp.curve = "long";
    dp.speed = 1.6;
    dp.potential = 99;
    life.hiddenDurability = 0.75;
  } else if (life.developmentProfile) {
    life.developmentProfile.potential = 99;
  }

  if (OPT.stopInjuries) {
    if (typeof player.injury === "number") player.injury = 0;
    for (const ev of life.events ?? []) {
      if (ev.kind === "injury" || ev.kind === "illness") {
        ev.remainingWeeks = 0;
        ev.resolved = true;
        ev.injuryLossApplied = true;
      }
    }
  }
  if (OPT.clearAclHistory) {
    const notAcl = (e) => e?.code !== "acl";
    life.events = (life.events ?? []).filter(notAcl);
    for (const h of life.history ?? []) if (Array.isArray(h.events)) h.events = h.events.filter(notAcl);
  }

  if (OPT.maxCondition) { player.energy = 100; player.morale = 100; player.reputation = 100; }
  if (OPT.maxWeakFoot) { life.weakFoot = 100; player.weakFoot = 100; }

  if (OPT.clearMilitary && life.military && life.military.status !== "notRequired") {
    life.military.status = "completed";
    life.military.monthsRemaining = 0;
  }
  if (OPT.money > 0) player.earnings = (player.earnings ?? 0) + OPT.money;

  localStorage.setItem(KEY, JSON.stringify(data));

  console.log("수정 완료", {
    선수: player.name,
    능력치: { ...player.attributes },
    곡선: life.hiddenCurve,
    노화시드: life.developmentProfile?.seed,
    rules: life.rules,
    note: (life.rules ?? 0) >= 3 ? "노화 타입(iron) 적용됨" : "rules<3 이라 노화 타입 보정은 미적용, 곡선(long)만 적용"
  });

  setTimeout(() => location.reload(), 300);
})();
