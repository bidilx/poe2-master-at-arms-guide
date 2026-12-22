#!/usr/bin/env node
/**
 * Builds stages-data.js — the per-stage dataset behind the stage-focused view.
 *
 * Verified sources (all fetched 2026-12-16 KST, stored under assets/sources/):
 *   assets/sources/pob/*.xml         poe.ninja raw POB exports (XML, unmodified)
 *   assets/sources/tree-1.0.0-en.json  grindinggear/poe2-skilltree-export tag 1.0.0
 *   assets/sources/tree-1.0-kr.json    poe2db.tw /data/passive-skill-tree/1.0/data_kr.json
 *
 * Run: node build-stages.js
 */
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const SRC = path.join(ROOT, "assets", "sources");
const zlib = require("zlib");
function readJsonGz(name) {
  return JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(SRC, name))).toString("utf8"));
}
const EN = readJsonGz("tree-1.0.0-en.json.gz").nodes;
const KR = readJsonGz("tree-1.0-kr.json.gz").nodes;

/* ---------------------------------------------------------------------------
 * Korean names. Every pair was read from a poe2db.tw/kr page or from the
 * PoE2DB Korean passive tree JSON. Nothing is transliterated or invented.
 * PoB stores supports without the word "Support"; the item name is
 * "<Name> Support" and the Korean client string ends with " 보조".
 * ------------------------------------------------------------------------- */
const GEM_KO = {
  // active skills
  "Blades of the Blackguard": "검은 근위대의 칼날",
  "Sunder": "산산조각",
  "Forge Hammer": "대장간 망치",
  "Earthshatter": "지면 분쇄",
  "Hammer of the Gods": "신들의 망치",
  "Rolling Slam": "몰려오는 강타",
  "Boneshatter": "뼈 박살",
  "Mace Strike": "철퇴 타격",
  "Armour Breaker": "방어구 파괴자",
  "Infernal Cry": "지옥불 함성",
  "Intimidate": "위협",
  "Ancestral Cry": "선대의 함성",
  "Seismic Cry": "지진 함성",
  "Leap Slam": "도약 강타",
  "Raise Shield": "방패 들기",
  "Shockwave Totem": "충격파 토템",
  "War Banner": "전쟁 깃발",
  "Herald of Ash": "재의 전령",
  "Berserk": "광폭",
  "Overwhelming Presence": "압도적인 존재감",
  "Wildwood's Gifts": "야생림의 선물",
  "Engage": "교전",
  "Sword Slash": "검 베기",
  "Parry": "흘려보내기",
  "Scavenged Plating": "주운 판금",
  "Time of Need": "긴요한 시기",
  // support gems
  "Brutality I": "포악함 I",
  "Brutality II": "포악함 II",
  "Fist of War I": "전쟁의 주먹 I",
  "Fist of War II": "전쟁의 주먹 II",
  "Fist of War III": "전쟁의 주먹 III",
  "Impact Shockwave": "충돌 충격파",
  "Execute I": "처형 I",
  "Rapid Attacks I": "빠른 공격 I",
  "Rapid Attacks II": "빠른 공격 II",
  "Rage I": "격노 I",
  "Rage III": "격노 III",
  "Armour Demolisher I": "방어구 철거자 I",
  "Armour Explosion": "방어구 폭발",
  "Prolonged Duration I": "지속시간 연장 I",
  "Prolonged Duration II": "지속시간 연장 II",
  "Stun I": "기절 I",
  "Magnified Area I": "범위 확대 I",
  "Magnified Area II": "범위 확대 II",
  "Upheaval": "격변",
  "Aftershock I": "여진 I",
  "Aftershock II": "여진 II",
  "Fire Attunement": "화염 조율",
  "Concentrated Area": "범위 집중",
  "Close Combat I": "근접 전투 I",
  "Cooldown Recovery I": "재사용 대기시간 회복 I",
  "Cooldown Recovery II": "재사용 대기시간 회복 II",
  "Heavy Swing": "묵직한 휘두르기",
  "Enraged Warcry I": "격앙된 함성 I",
  "Heft": "중량",
  "Rageforged II": "격노벼림 II",
  "Elemental Armament II": "원소 병기 II",
  "Raging Cry": "격노하는 함성",
  "Life Leech III": "생명력 흡수 III",
  "Maim": "힘줄 절단",
  "Culling Strike II": "마무리 타격 II",
  "Galvanising Blades II": "자극하는 칼날 II",
  "Tireless": "끈기",
  "Urgent Totems II": "긴급한 토템 II",
  "Font of Blood": "피의 샘",
  "Cadence": "운율",
  "Exposing Cry": "노출의 함성",
  "Delayed Gratification": "보상 유예",
  "Potent Exposure": "효력 있는 노출",
  "Uruk's Smelting": "우루크의 제련",
  "Defy II": "거역 II",
  "Punch Through": "흘려 치기",
  "Cannibalism I": "식인 I",
  "Deadly Herald": "치명적인 전령",
  "Fire Mastery": "화염 숙련",
  // 2026-12-18 추가: POB 2ec8a(3차)·2edbc(4차)에서 새로 쓰는 젬. 모두 poe2db.tw/kr 페이지 제목에서 확인.
  "Impaling Blade III": "꿰뚫는 칼날 III",
  "Heightened Charges": "고조된 충전",
  "Perpetual Charge": "영속적인 충전",
  "Close Combat II": "근접 전투 II",
  "Thundergod's Wrath": "천둥신의 진노",
  "Elemental Weakness": "원소 약화",
  "Heightened Curse": "고조된 저주",
  "Focused Curse": "집중된 저주",
  "Spell Cascade": "연속 주문",
  "Ferocious Roar": "사나운 포효",
  "Echoing Cry": "메아리치는 함성",
  "Infernal Empowerment": "지옥불의 강화",
  "Efficiency II": "효율 II",
  "Searing Flame III": "이글거리는 화염 III",
  "Pounce": "급습",
  "Mark for Death II": "죽음의 징표 II",
  "Holy Descent": "상서로운 비탈",
  "Blade Conduit": "칼날 도관",
  "Astral Projection": "우주의 영사",
  "Innervate": "자극",
  "Lightning Exposure": "번개 노출",
  "Atalui's Bloodletting": "아탈루이의 사혈",
  "Ancestral Call II": "선대의 부름 II",
  "Ancestral Advantage": "선대의 우위",
  "Charge Profusion II": "넘치는 충전 II",
  "Rend": "분리",
};

const ACTIVE = new Set([
  "Blades of the Blackguard", "Sunder", "Forge Hammer", "Earthshatter", "Hammer of the Gods",
  "Rolling Slam", "Boneshatter", "Mace Strike", "Armour Breaker", "Infernal Cry", "Intimidate",
  "Ancestral Cry", "Seismic Cry", "Leap Slam", "Raise Shield", "Shockwave Totem", "War Banner",
  "Herald of Ash", "Berserk", "Overwhelming Presence", "Wildwood's Gifts", "Engage", "Sword Slash",
  "Parry", "Scavenged Plating", "Time of Need",
  "Thundergod's Wrath", "Elemental Weakness", "Ferocious Roar", "Blade Conduit", "Pounce", "Rend",
]);

function gemKo(name) {
  const ko = GEM_KO[name];
  if (!ko) return null;
  return ACTIVE.has(name) ? ko : ko + " 보조";
}

/* Unique item names: PoE2DB kr unique pages. */
const UNIQUE_KO = {
  "The Hammer of Faith": "신념의 망치",
  "Chernobog's Pillar": "체르노보그의 기둥",
  "Abyssus": "깊은 심연",
  "Hrimnor's Hymn": "흐림노르의 찬가",
  "Tidebreaker": "물결 분쇄기",
  "The Hollow Mask": "텅 빈 가면",
  "Crest of Ardura": "아르듀라의 문양",
  // 2026-12-18 추가: POB 2ec8a·2edbc 고유 장비 (poe2db.tw/kr 고유 목록의 uniqueName/uniqueTypeLine 확인)
  "Pale Sovereign's Demand": "창백한 군주의 요구",
  "Greentusk": "초록엄니",
  "Defiance of Destiny": "운명의 저항",
  "Pragmatism": "실용주의",
  "Breath of the Mountains": "산맥의 숨결",
  "Constricting Command": "목 죄이는 명령",
  "Cradle of Blood": "피의 요람",
  "Mjolner": "묠니르",
};
const BASE_KO = {
  "Diamond": "다이아몬드",
  "Sanctuary Sword": "성역 칼날",
  "Jade Amulet": "비취 목걸이",
  "Maji Platemail": "마지 판금 갑옷",
  "Sapphire Charm": "사파이어 호신부",
  "Viper Cap": "독사 모자",
  "Anemic Flask": "빈혈 플라스크",
  "Runemastered Torment Club": "룬숙련 고통 곤봉",
  "Giant Maul": "거대 대형 망치",
  "Blacksteel Tower Shield": "검은강철 거대 방패",
  "Goliath Greathelm": "골리앗 대헬름",
  "Runemastered Oak Greathammer": "룬숙련 참나무 대망치",
  "Pointed Maul": "뾰족한 대형 망치",
  "Hewn Mask": "깎아낸 가면",
  "Jingling Crest Shield": "방울 문양 방패",
  "Massive Greathammer": "거대한 대망치",
};

/* ---------------------------------------------------------------------------
 * Tiny POB XML reader (no external dependency).
 * ------------------------------------------------------------------------- */
function unescapeXml(s) {
  return s.replace(/&apos;/g, "'").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}
function loadPob(code) {
  const xml = fs.readFileSync(path.join(SRC, "pob", code + ".xml"), "utf8");
  const build = (xml.match(/<Build[^>]*>/) || [""])[0];
  const spec = (xml.match(/<Spec[^>]*>/) || [""])[0];
  const nodes = ((spec.match(/nodes="([^"]*)"/) || [])[1] || "").split(",").filter(Boolean);
  const level = Number((build.match(/level="(\d+)"/) || [])[1]);
  const gemsets = [];
  for (const m of xml.matchAll(/<Skill enabled="([^"]*)"[^>]*>([\s\S]*?)<\/Skill>/g)) {
    const head = m[0].slice(0, m[0].indexOf(">"));
    const sets = [1, 2, 3].filter((n) => new RegExp(`set${n}="true"`).test(head));
    const gems = [...m[2].matchAll(/<Gem[^>]*?nameSpec="([^"]*)"[^>]*>/g)]
      .map((g) => ({
        name: unescapeXml(g[1]).trim(),
        level: Number((g[0].match(/level="(\d+)"/) || [])[1] || 1),
      }))
      .filter((g) => g.name);
    if (gems.length) gemsets.push({ enabled: m[1] === "true", sets, gems });
  }
  const uniques = [];
  for (const m of xml.matchAll(/<Item id="\d+"[^>]*>([\s\S]*?)<\/Item>/g)) {
    const block = m[1];
    if (!/Rarity: UNIQUE/.test(block)) continue;
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    uniques.push({ name: unescapeXml(lines[1] || ""), base: lines[2] || "" });
  }
  return { code, level, nodes, gemsets, uniques };
}

function cleanStat(s) {
  return s.replace(/\[([^|\]]+)\|([^\]]+)\]/g, "$2").replace(/\n/g, " / ");
}

/* ---------------------------------------------------------------------------
 * Stage narrative. Game terms are official Korean + English.
 * POB stages pull gems / passives / uniques from the XML below.
 * ------------------------------------------------------------------------- */
const STAGES = [
  {
    id: "act1",
    tab: "액트 1",
    level: "Lv.1–13",
    title: "철퇴 강타 스타터",
    summary: "듀얼리스트로 시작해 몰려오는 강타·뼈 박살·철퇴 타격으로 액트 1을 밀고, Lv.6에 방어구 파괴자와 지옥불 함성을 더합니다.",
    source: "근거: poe2db.tw/kr 1.0 데이터 · 이 구간 공개 POB 없음",
    goals: [
      "Lv.1 몰려오는 강타(Rolling Slam) · 뼈 박살(Boneshatter) · 철퇴 타격(Mace Strike)",
      "Lv.6 방어구 파괴자(Armour Breaker) · 지옥불 함성(Infernal Cry)",
      "액트 1 '연무 속의 왕' → 정신력(Spirit) +30, 재의 전령(Herald of Ash) 켜기",
      "1막 보스 전 냉기 저항 30~50%",
    ],
    links: [
      { title: "몰려오는 강타(Rolling Slam)", role: "맵핑 · 기절 유발", gems: ["Rolling Slam", "Brutality I", "Fist of War I"], note: "강타(Slam) 스킬이라 충돌 충격파는 붙지 않습니다. 1타로 기절 준비를 만듭니다." },
      { title: "뼈 박살(Boneshatter)", role: "기절 마무리 폭발", gems: ["Boneshatter", "Impact Shockwave", "Execute I"], note: "근접 타격이라 충돌 충격파가 정상 장착됩니다. 기절 표시가 뜨면 바로 누릅니다." },
      { title: "철퇴 타격(Mace Strike)", role: "보스 격노 수급", gems: ["Mace Strike", "Rapid Attacks I", "Rage I"], note: "철퇴를 끼면 마나 소모 없이 주는 기본 스킬입니다. 격노를 쌓아 두고 시작합니다." },
      { title: "방어구 파괴자(Armour Breaker)", role: "Lv.6+ 방어구 파괴", gems: ["Armour Breaker", "Armour Demolisher I", "Armour Explosion"] },
      { title: "지옥불 함성(Infernal Cry)", role: "Lv.6+ 화염 강화", gems: ["Infernal Cry", "Prolonged Duration I"] },
      { title: "정신력 버프 (택 1)", role: "Lv.10+ · 정신력 30", separate: true, gems: ["Herald of Ash", "Scavenged Plating"], note: "기본은 재의 전령, 보스가 아프면 주운 판금으로 바꿉니다." },
    ],
    passives: [
      { name: "박살(Smash)", effect: "근접 피해 20% 증가, 강력 기절 상태의 적에게 근접 피해 40% 증가" },
      { name: "집요(Relentless)", effect: "방어도 15% 증가, 초당 생명력 재생 0.5%, 힘 +10" },
    ],
    gear: [
      { slot: "양손 철퇴", text: "상점 갱신마다 물리 피해 증가나 추가 물리 피해가 붙은 철퇴로 교체합니다." },
      { slot: "장화", text: "이동 속도 10~15% 이상이면 액트 1 진행이 눈에 띄게 빨라집니다." },
      { slot: "반지", text: "사파이어 반지로 1막 보스전 냉기 저항을 보강합니다." },
    ],
    combat: [
      "잡몹: 몰려오는 강타 1타로 기절 준비 → 2타 대신 뼈 박살로 연쇄 폭발.",
      "보스: 방어구 파괴자 → 지옥불 함성 → 철퇴 타격으로 격노 누적 → 몰려오는 강타 2타.",
      "몰려오는 강타 1타 직후 구르기로 후딜레이를 끊고 옆으로 빠집니다.",
    ],
    checks: [
      "Lv.1 세팅: 몰려오는 강타 + 뼈 박살 + 철퇴 타격",
      "Lv.6: 방어구 파괴자 · 지옥불 함성 습득",
      "액트 1 '연무 속의 왕' → 정신력 30 확보",
      "1막 보스 전 냉기 저항 30~50%",
    ],
    tip: "액트 1의 핵심은 무기 물리 피해입니다. 마을에 들를 때마다 상점의 양손 철퇴를 확인하세요.",
  },
  {
    id: "act2",
    tab: "액트 2",
    level: "Lv.14–30",
    title: "1차 전직 · 다재다능한 대가",
    summary: "세케마의 시련에서 1차 전직해 다재다능한 대가(Manifold Master)를 찍고, Lv.22에 도약 강타를 더해 이동과 3무기 세트의 기반을 만듭니다.",
    source: "근거: poe2db.tw/kr 1.0 데이터 · 이 구간 공개 POB 없음",
    goals: [
      "세케마의 시련 1차 전직 → 다재다능한 대가(Manifold Master)",
      "Lv.22 도약 강타(Leap Slam) 이동기",
      "2등급 보조 젬 확보 (포악함 II 등)",
      "2막 보스 전 번개 저항 40~60%",
    ],
    links: [
      { title: "몰려오는 강타(Rolling Slam)", role: "맵핑 주력 · 무기 세트 I", gems: ["Rolling Slam", "Brutality II", "Fist of War I"] },
      { title: "뼈 박살(Boneshatter)", role: "기절 마무리 · 무기 세트 I", gems: ["Boneshatter", "Impact Shockwave", "Execute I"] },
      { title: "도약 강타(Leap Slam)", role: "Lv.22+ 이동기", gems: ["Leap Slam", "Stun I", "Magnified Area I"] },
      { title: "지옥불 함성 · 격노하는 함성", role: "함성 · 무기 세트 III", gems: ["Infernal Cry", "Raging Cry", "Prolonged Duration I"] },
      { title: "정신력 버프", role: "Lv.26+ · 각 30", separate: true, gems: ["Herald of Ash", "Scavenged Plating", "Time of Need", "Overwhelming Presence"] },
    ],
    passives: [
      { name: "타쇄하는 평결(Crushing Verdict)", effect: "공격 피해 50% 증가, 기절 축적 30% 증가, 공격 속도 5% 감소" },
      { name: "근력(Beef)", effect: "힘 +25 — 상위 철퇴 요구치를 맞춥니다" },
      { name: "확고한 기술(Resolute Technique)", effect: "명중률이 85% 아래일 때만 임시로 찍고, Lv.31 산산조각 전환 시 해제" },
    ],
    gear: [
      { slot: "양손 철퇴", text: "물리 DPS 80~140 이상. 다재다능한 대가는 무기 요구치를 20% 낮춰 더 일찍 착용하게 해 줍니다." },
      { slot: "갑옷", text: "방어도와 최대 생명력, 2막 보스 대비 번개 저항." },
      { slot: "장갑", text: "추가 물리 피해와 공격 속도가 붙은 장갑이 철퇴의 느린 선딜을 줄여 줍니다." },
    ],
    combat: [
      "맵핑: 도약 강타로 진입 → 몰려오는 강타 1타 → 뼈 박살 폭발.",
      "보스: 방어구 파괴자 → 지옥불 함성 → 철퇴 타격과 몰려오는 강타 반복.",
      "1차 전직 후: 맵핑 스킬은 무기 세트 I, 함성과 방어구 파괴는 무기 세트 III에 체크.",
    ],
    checks: [
      "1차 전직 완료 · 다재다능한 대가 선택",
      "무기 세트 I에 무기 세트 포인트 6점 투자",
      "Lv.22 도약 강타 습득 및 단축키 등록",
      "2막 보스 전 번개 저항 40~60%",
    ],
    tip: "다재다능한 대가는 무기 세트 하나를 더 주고, 세트마다 비용 없는 무기 숙련을 하나씩 줍니다. 무기 요구치 20% 감소로 상위 철퇴를 남보다 일찍 들 수 있습니다.",
  },
  {
    id: "act3",
    tab: "액트 3",
    level: "Lv.31–40",
    title: "산산조각 · 대장간 망치 전환",
    summary: "Lv.31에 9레벨 젬으로 주력을 산산조각(Sunder)과 대장간 망치(Forge Hammer)로 바꾸고, 혼돈의 시련에서 2차 전직합니다.",
    source: "근거: poe2db.tw/kr 1.0 데이터 · 이 구간 공개 POB 없음",
    goals: [
      "Lv.31 산산조각(Sunder) · 대장간 망치(Forge Hammer) 전환",
      "산산조각 4링크(보조 3소켓) 개방",
      "혼돈의 시련 2차 전직 → 성장기(Formative Years)",
      "임시로 찍은 확고한 기술 해제",
    ],
    links: [
      { title: "산산조각(Sunder)", role: "Lv.31+ 주력 맵핑", gems: ["Sunder", "Fist of War I", "Upheaval", "Aftershock I"], note: "전방으로 퍼지는 균열 파동입니다. 몹 코앞이 아니라 조금 떨어져 씁니다." },
      { title: "대장간 망치(Forge Hammer)", role: "Lv.31+ 보스 투척", gems: ["Forge Hammer", "Fire Attunement", "Concentrated Area", "Close Combat I"] },
      { title: "방어구 파괴자(Armour Breaker)", role: "방어구 파괴 · 무기 세트 III", gems: ["Armour Breaker", "Armour Demolisher I", "Armour Explosion"] },
      { title: "지옥불 함성(Infernal Cry)", role: "함성", gems: ["Infernal Cry", "Cooldown Recovery I"] },
      { title: "도약 강타(Leap Slam)", role: "이동기", gems: ["Leap Slam", "Stun I"] },
      { title: "정신력 버프", role: "각 30 · 별도 슬롯", separate: true, gems: ["Herald of Ash", "Scavenged Plating"] },
    ],
    passives: [
      { name: "반향하는 충격(Reverberating Impact)", effect: "파괴되는 방어구 25% 증가, 공격 효과 범위 12% 증가" },
      { name: "대지 분쇄(Split the Earth)", effect: "무기 세트 I · 직접 쓰는 철퇴 강타가 20% 초과 확률로 여진 유발" },
    ],
    gear: [
      { slot: "양손 철퇴", text: "물리 DPS 180~260 이상이거나 근접 스킬 레벨이 붙은 양손 철퇴." },
      { slot: "갑옷", text: "정신력 +30 이상이면 재의 전령과 주운 판금을 함께 켤 여유가 생깁니다." },
      { slot: "장화", text: "이동 속도 20% 이상과 생명력, 원소 저항." },
    ],
    combat: [
      "맵핑: 도약 강타로 붙어 산산조각 1~2회. 성장기에서 검은 근위대 훈련을 고르면 칼날이 자동으로 박힙니다.",
      "보스: 방어구 파괴자 → 대장간 망치 투척 → 지옥불 함성으로 균열 폭발 → 산산조각.",
    ],
    checks: [
      "Lv.31 산산조각 · 대장간 망치 장착",
      "산산조각 4링크 개방",
      "확고한 기술 환불 해제",
      "2차 전직: 성장기 → 검은 근위대 훈련",
    ],
    tip: "확고한 기술은 치명타를 없애는 대신 명중을 챙기는 초반용 노드입니다. 산산조각은 방어구 파괴와 치명타 시너지가 있어 이 시점에 빼는 편이 좋습니다.",
  },
  {
    id: "campaign",
    tab: "액트 4~6",
    level: "Lv.41–57",
    title: "보스 화력 완성 · 저항 75% 마감",
    summary: "Lv.41 지진 함성(Seismic Cry), Lv.52 신들의 망치(Hammer of the Gods)를 더해 보스 루틴을 완성하고, 아틀라스에 들어가기 전에 원소 저항 75%를 맞춥니다.",
    source: "근거: poe2db.tw/kr 1.0 데이터 · 이 구간 공개 POB 없음",
    goals: [
      "Lv.41 지진 함성(Seismic Cry)",
      "Lv.52 신들의 망치(Hammer of the Gods) · 무기 세트 II",
      "4등급 보조 젬 (묵직한 휘두르기 · 여진 II)",
      "캠페인 종료 전 화염·냉기·번개 저항 75%",
    ],
    links: [
      { title: "산산조각(Sunder)", role: "주력 맵핑 · 무기 세트 I", gems: ["Sunder", "Fist of War I", "Aftershock I", "Upheaval", "Heavy Swing"] },
      { title: "지진 함성(Seismic Cry)", role: "Lv.41+ 함성", gems: ["Seismic Cry", "Cooldown Recovery I", "Enraged Warcry I"] },
      { title: "신들의 망치(Hammer of the Gods)", role: "Lv.52+ · 무기 세트 II", gems: ["Hammer of the Gods", "Fist of War II", "Aftershock II", "Concentrated Area"] },
      { title: "대장간 망치(Forge Hammer)", role: "보스 투척", gems: ["Forge Hammer", "Fire Attunement", "Elemental Armament II"] },
      { title: "방어구 파괴자(Armour Breaker)", role: "방어구 파괴 · 무기 세트 III", gems: ["Armour Breaker", "Armour Demolisher I", "Armour Explosion"] },
      { title: "정신력 버프", role: "각 30 · 압도적인 존재감은 정신력 90부터", separate: true, gems: ["Herald of Ash", "Scavenged Plating", "Overwhelming Presence"] },
    ],
    passives: [
      { name: "거대함(Titanic)", effect: "기절 축적 30% 증가, 기절 한계치 30% 증가, 힘 5% 증가" },
      { name: "꾸짖는 자(Admonisher)", effect: "무기 세트 III · 함성 속도 25% 증가, 함성 재사용 대기시간 회복 25% 증가" },
      { name: "귀를 찢는 함성(Deafening Cries)", effect: "무기 세트 III · 함성 재사용 대기시간 회복 25% 증가" },
    ],
    gear: [
      { slot: "양손 철퇴", text: "물리 DPS 320~450 이상. 캠페인에서 아틀라스로 넘어갈 때 가장 체감이 큰 업그레이드입니다." },
      { slot: "목걸이", text: "정신력 +30 이상이거나 모든 근접 스킬 레벨 +1~2." },
      { slot: "반지 · 허리띠", text: "부족한 원소 저항을 75%로 마감합니다. 마나가 부족하면 반지나 장갑에 물리 공격 피해의 마나 흡수 1줄." },
    ],
    combat: [
      "맵핑: 도약 강타로 붙어 산산조각 반복. 희귀 몹에 지진 함성 → 산산조각.",
      "보스(Lv.52+): 방어구 파괴자 → 대장간 망치 → 지진 함성으로 폭발 → 강력 기절 → 신들의 망치.",
    ],
    checks: [
      "Lv.41 지진 함성 습득 · 무기 세트 III 배치",
      "Lv.52 신들의 망치 습득 · 무기 세트 II 배치",
      "묵직한 휘두르기 · 여진 II 확보",
      "캠페인 종료 전 3원소 저항 75% · 생명력 1,800 이상",
    ],
    tip: "신들의 망치는 강력 기절한 적에게만 떨어집니다. 영광(Glory)이 필요하니, 방어구 파괴와 함성으로 기절을 먼저 만든 뒤 내리세요.",
  },
  {
    id: "lv70",
    tab: "아틀라스 입문",
    level: "Lv.58–78",
    title: "실제 POB 2d16b · 대장간 망치 + 지면 분쇄",
    summary: "투별이 12월 12일 공개한 Lv.70 POB입니다. 산산조각으로 맵핑하고 대장간 망치로 보스를 잡으며, 전쟁 깃발과 광폭을 챙깁니다.",
    pob: "2d16b",
    pobNote: "poe.ninja POB 2d16b · Lv.70 · 2026-12-12 영상 '위기를 기회로 만든 철퇴 마앳암' 설명란",
    goals: [
      "무기 세트 I: 산산조각 · 대장간 망치 · 지면 분쇄",
      "전쟁 깃발(War Banner)과 광폭(Berserk) 운용",
      "아틀라스 경로석(T1~T10) 등반",
      "3원소 저항 75% · 카오스 저항 30%",
    ],
    passives: [],
    gear: [
      { slot: "무기", text: "희귀 양손 철퇴. 고유 무기는 아직 비쌉니다." },
      { slot: "투구 · 방어구", text: "생명력과 저항 위주. 후반에 깊은 심연(Abyssus)으로 바꿉니다." },
    ],
    combat: [
      "맵핑: 산산조각으로 이동하며 정리.",
      "보스: 방어구 파괴자 → 대장간 망치 → 지옥불 함성 → 산산조각.",
    ],
    checks: [
      "POB 2d16b 열어 장비와 패시브 확인",
      "무기 세트 I에 공격 스킬, 공용에 함성과 정신력 젬 배치",
      "카오스 저항 30% 이상",
    ],
    tip: "T6 이상부터 카오스 피해가 아픕니다. 딜 옵션 하나를 줄이더라도 반지·허리띠에서 카오스 저항을 챙기세요.",
  },
  {
    id: "lv85",
    tab: "고유 장비 전환",
    level: "Lv.79–90",
    title: "실제 POB 2d5c5 · 흐림노르의 찬가 + 거인의 피",
    summary: "투별이 12월 13일 공개한 Lv.85 POB입니다. 저렴한 고유 3종과 거인의 피(Giant's Blood)를 갖춰 양손 철퇴와 방패를 함께 들고, 무기 세트별 무기 숙련을 채웁니다.",
    pob: "2d5c5",
    pobNote: "poe.ninja POB 2d5c5 · Lv.85 · 2026-12-13 영상 '철퇴 마앳암 1차 빌드 가이드' 설명란",
    goals: [
      "거인의 피(Giant's Blood)로 양손 철퇴 + 방패 동시 착용",
      "무기 숙련: 심사숙고 · 파탄 · 정밀 조준",
      "무기 세트 3개를 모두 채워 무기 세트 패시브 운용",
      "3차 전직 성장기 · 4차 전직 방어 방식(Defensive Styles)",
    ],
    passives: [],
    gear: [
      { slot: "무기", text: "흐림노르의 찬가(Hrimnor's Hymn) — 저렴한 고유 양손 철퇴. 고유 값을 지불하지 않고 쓰기 좋은 구간입니다." },
      { slot: "방패", text: "아르듀라의 문양(Crest of Ardura) — 방울 문양 방패 고유." },
      { slot: "투구", text: "텅 빈 가면(The Hollow Mask) — 깎아낸 가면 고유. 착용하면 야생림의 선물(Wildwood's Gifts) 스킬이 켜집니다. 미가공 젬으로 만드는 스킬이 아니라 장비가 부여하는 스킬입니다." },
    ],
    combat: [
      "맵핑: 산산조각. 보스: 방어구 파괴자 → 대장간 망치 → 함성 → 산산조각.",
      "무기 세트별로 무료 무기 숙련이 하나씩 붙으니, 세트마다 스킬을 나눠 배치합니다.",
    ],
    checks: [
      "거인의 피 찍은 뒤 힘 요구치 확인",
      "무기 숙련 3종 배치 확인 (세트 I·II·III 각 1개)",
      "고유 3종 착용 또는 동급 희귀 대체",
      "4차 전직: 방어 방식 선택",
    ],
    tip: "신념의 망치와 체르노보그의 기둥은 이 POB에는 없습니다. 다음 단계 POB 2daa9에서 바뀌니, 이 구간은 저렴한 고유와 희귀 장비로 아틀라스를 도는 기준으로 보세요.",
  },
  {
    id: "lv91",
    tab: "2차 · 토템·칼날",
    level: "Lv.91",
    title: "실제 POB 2daa9 · 2차 빌드업 완전 정리 (성소 잠금 · 깊은 심연 · 토템)",
    summary: "투별이 12월 15일 대장간 망치 여진 너프 이후 공개한 2차 빌드업 영상(youtu.be/5ZNJXTZmaV0 · POB 2daa9)의 전 구간 내용입니다. 여진 확률 비중이 낮아 너프 이후에도 여전히 강력하며, 신념의 망치 성소 유지 잠금법·깊은 심연(Abyssus)·체르노보그 41% 화염 시너지·바알 유물 화염 흡수·포효하는 함성 격노 16 콤보까지 생략 없이 정리했습니다.",
    pob: "2daa9",
    pobNote: "poe.ninja POB 2daa9 · Lv.91 · 2026-12-15 영상 '2차 빌드업 가이드' (youtu.be/5ZNJXTZmaV0) — 링크 상단 '항상 한국어로 보기' 클릭 시 한글 툴팁 지원",
    goals: [
      "신념의 망치(The Hammer of Faith) + 방패 1번 세트 우클릭 잠금(Lock)으로 성소 2종(가속·거대화 등) 상시 유지",
      "체르노보그의 기둥(26%) + 무기 숙련: 심사숙고(15%) = 막기 41% → 화염 피해 41% 추가 획득",
      "방어 전직 풍요(Abundance) → 절제(Restraint) 교체 (무기 스왑 시 오버리치 초기화 문제 해결)",
      "전투의 전통 → 바알 유물(Vaal Artefacts): 대장간 망치 순수 화염 균열 피해 생명력 흡수 + 거인의 피 요구 힘 162로 절감",
      "포효하는 함성(최소 위세 10) + 격노하는 함성 → 함성 2회로 격노 16 즉시 확보해 격노벼림 II 발동",
      "인도받는 손(기절 시 선대 증폭) + 전해지는 전승(범위 +30%) + 혈마법·응혈·흡수 중 방어도 상시 유지",
    ],
    passives: [],
    gear: [
      { slot: "무기 · 성소 유지", text: "신념의 망치(The Hammer of Faith) — 10초마다 20초 지속 성소 획득(최대 2개 유지). 상위 룬으로 생명력 흡수 7% + 반대쪽 철 룬으로 물리 피해 보강(영상 318 → 350 근접 매물 추천). ★필수: 2·3번 무기 슬롯은 비워 두고 1번 세트 번호를 우클릭해 잠금(Lock)해야 스왑 시 성소가 사라지지 않습니다." },
      { slot: "투구 (포위 vs 심연)", text: "원래 목표는 목 죄이는 명령(Constricting Command, 필요 적 수 -4 → 1마리 상시 포위 + 보조 젬 거역(Defy) 명중 행운)이나 고가라 대체품으로 깊은 심연(Abyssus) 채택. 격노당 근접 추가 물리 피해(격노 최대치 +2 주얼 2개 포함 총 격노 48 → 물리 피해 대폭 증가, 방어도·모든 능력치 여유). 받는 물리 피해 증가 페널티가 있어 스펙이 부족하면 생명력·저항 높은 희귀 투구를 쓰세요." },
      { slot: "방패 · 잠금 필수", text: "체르노보그의 기둥(Chernobog's Pillar) — 막기 확률 1%당 피해 1% 화염 획득(자체 26% + 무기 숙련: 심사숙고 15% = 41% 화염 획득, 다른 옵션은 낮아도 무관). 스왑할 때마다 해제되지 않게 방패도 반드시 잠금(Lock)하세요." },
      { slot: "목걸이 · 장갑", text: "핵심은 모든 근접 스킬 레벨 +(대장간 망치·산산조각 공격 피해 % 자체가 올라 격노/무기 물리 피해가 통째로 증폭). 목걸이는 최대 생명력(%)까지 붙으면 비싸므로 근접 스킬 레벨만 보고 사도 되며, 장갑은 여유 시 공격 속도를 챙기고 나머지는 생명력·저항으로 채웁니다." },
      { slot: "나머지 부위 · 오라", text: "갑옷·반지·허리띠·장화는 생명력 + 화염/냉기/번개 저항 75% + 카오스 저항 30% 이상(부족 시 급사 주의), 장화는 이동 속도 필수. 오라는 번거로운 깃발 대신 광폭(Berserk) · 압도적인 존재감(Overwhelming Presence) · 재의 전령(Herald of Ash) 3종을 20레벨 근접으로 사용합니다." },
    ],
    combat: [
      "검은 근위대의 칼날(Blades of the Blackguard): 자극하는 칼날 II(Galvanising Blades II)로 2m 내 매장된 칼날 최대 5개 = 근접 피해 20% 증폭 상시 유지 + 마무리 타격 II · 힘줄 절단 · 생명력 흡수 III · 격노 III 유틸 집약 (POB 위쪽 링크 참고).",
      "맵핑 & 보스 용암 분출 콤보: 산산조각(Sunder)은 맵핑 겸 대장간 망치 트리거(빠른 공격 II · 격노 III · 여진 II). 보스전은 대장간 망치 투척 → 함성(균열 생성) → 충격파 토템(긴급한 토템 II · 빠른 공격 II · 격노 III) 소환 + 산산조각 연타로 용암 분출 극대화.",
      "보스전 격노벼림 II(Rageforged II) 확정 발동: 포효하는 함성(최소 위세 10) + 격노하는 함성(Raging Cry)으로 적 없이도 함성 1회당 격노 8 생성 → 지옥불 함성(Infernal Cry) + 위협(Intimidate) 2연타 = 즉시 격노 16 확보 후 격노 10 소모 피해 증폭 발동.",
      "3번 무기 세트 토템 버그 (12/15 17:00 패치 완료): 영상 촬영 당시에는 맵 이동 시 3번 세트 패시브가 풀려 1번 세트에서 임시 사용했으나, 12/15 17:00 패치로 해결되어 토템 공속·피격 시 토템 피해 선분산·방어도 증폭 노드를 3번 세트에서 정상 활용 가능합니다.",
      "전직 & 패시브 핵심 변화: 무기 세트 I=심사숙고(균열 파생 +100%·막기 +15%), 세트 II=파탄(함성 강화 +1). 카루이 유물은 생명력 소모값이 작아 포기하고 혈마법(Blood Magic) 직접 투자 → 스킬마다 생명력 소모로 응혈 + 흡수 중 방어도 증가 상시 유지. 시작 경로는 공격 속도 쪽으로 변경(포인트 절약 시 공속+막기 확률 경로로 여진·생명력 3%·범위 동시 확보 가능).",
      "12/15 고정 댓글 대체 스킬(너프 대응): 대장간 망치 대신 지면 분쇄(Earthshatter) + 화염 조율 + 중량 + 원소 병기 II(함성 폭발) + 선대의 함성(Ancestral Cry) + 지속시간 연장 II + 노출의 함성 + 보상 유예 + 효력 있는 노출 조합 사용 가능.",
    ],
    checks: [
      "1번 세트 신념의 망치 + 방패 모두 우클릭 잠금(Lock) · 2·3번 무기 슬롯 비우기",
      "방어 전직 풍요 → 절제(Restraint) 교체 · 전투의 전통 → 바알 유물(Vaal Artefacts) 확인",
      "3원소 저항 75% + 카오스 저항 30% 이상 + 격노 최대치 +2 주얼 2개(총 격노 48)",
      "검은 근위대의 칼날에 자극하는 칼날 II 장착 후 좌측 상단 5중첩(20% 증폭) 확인",
      "보스전 전 지옥불 함성 + 위협 2연타로 격노 16 수급 후 대장간 망치(격노벼림 II) 발동 확인",
      "12/15 패치 이후 3번 무기 세트에 충격파 토템 패시브 정상 적용 확인",
    ],
    tip: "깊은 심연(Abyssus)은 받는 물리 피해 증가 페널티가 있어 방어 스펙이 덜 갖춰진 구간에서는 급사할 수 있습니다. 자본이나 방어도가 부족하면 생명력·저항 희귀 투구로 안정적으로 파밍한 뒤 넘어가시고, POB 2daa9 페이지 상단에서 '항상 한국어로 보기'를 누르면 모든 아이템·젬·노드를 한글로 바로 확인하실 수 있습니다.",
  },
  {
    id: "lv92",
    tab: "최신 · 너프 대응",
    level: "Lv.92",
    title: "실제 POB 2dd09 · 지면 분쇄 + 선대의 함성",
    summary: "투별이 12월 15일 대장간 망치 너프 이후 공개한 최신 Lv.92 POB입니다. 대장간 망치 대신 지면 분쇄(Earthshatter)를 깔고 선대의 함성으로 터뜨립니다.",
    pob: "2dd09",
    pobNote: "poe.ninja POB 2dd09 · Lv.92 · 2026-12-15 영상 '대장간 망치의 너프가 걱정되면 이 스킬' 설명란",
    goals: [
      "지면 분쇄(Earthshatter) + 선대의 함성(Ancestral Cry)",
      "방어구 파괴자(Armour Breaker)로 방어구를 먼저 부순 뒤 지면 분쇄",
      "12/15 1.0.0b 패치 기준 세팅",
    ],
    passives: [],
    gear: [
      { slot: "무기", text: "POB 기준 거대한 대망치(Massive Greathammer). 지면 분쇄는 물리 피해가 핵심입니다." },
      { slot: "투구 · 방패", text: "깊은 심연(Abyssus)과 체르노보그의 기둥(Chernobog's Pillar). 스펙이 부족하면 생명력·저항 투구가 안전합니다." },
    ],
    combat: [
      "맵핑: 산산조각으로 이동하며 정리.",
      "보스: 선대의 함성으로 강화 → 방어구 파괴자 → 지면 분쇄를 깔고 함성으로 폭발.",
      "지면 분쇄 흙기둥이 겹치면 겹친 수만큼 들어갑니다. 쿨타임이 거의 없으니 이동하며 다시 깝니다.",
    ],
    checks: [
      "선대의 함성 장착 · 무기 세트 배치",
      "지면 분쇄 보조 젬 구성 확인 (화염 조율 · 중량 · 묵직한 휘두르기 · 원소 병기 II)",
      "12/15 패치 이후 POB 2dd09로 장비·패시브 대조",
    ],
    tip: "선대의 함성은 점화로 얻은 영광을 써야 합니다. 보스전을 시작할 때 점화를 먼저 묻히고 함성을 부르세요.",
  },
  {
    id: "lv93",
    tab: "3차 · 묠니르",
    level: "Lv.93",
    title: "실제 POB 2ec8a · 묠니르 한손 원소 철퇴",
    summary: "투별이 12월 17일 공개한 3차 빌드업 POB입니다. 무기를 한손 묠니르(Mjolner)로 바꾸고 거인의 피를 빼는 대신 지능 노드로 요구치를 맞춰, 천둥신의 진노를 자동 발동시키는 원소 피해 중심으로 방향을 틉니다.",
    pob: "2ec8a",
    pobNote: "poe.ninja POB 2ec8a · Lv.93 · 2026-12-17 영상 '묠니르 사용하는 마엣암 산산조각 빌드' 설명란",
    goals: [
      "한손 묠니르(Mjolner) + 체르노보그의 기둥 · 거인의 피(Giant's Blood) 해제",
      "천둥신의 진노(Thundergod's Wrath)에 원소 약화(Elemental Weakness) 저주 연결",
      "칼날 도관(Blade Conduit)으로 확정 감전 → 자극(Innervate) · 번개 노출(Lightning Exposure)",
      "방어구 파괴자 대신 교전(Engage) · 흘려보내기(Parry) 디버프 운용",
    ],
    passives: [],
    gear: [
      { slot: "무기", text: "묠니르(Mjolner) — 룬숙련 고통 곤봉 고유. 한손 철퇴를 쥐고 방패와 함께 듭니다. POB 기준 천둥신의 진노가 Lv.14라 완벽한 주얼러 오브로 6링크를 늘립니다." },
      { slot: "방패 · 갑옷", text: "체르노보그의 기둥(Chernobog's Pillar)과 실용주의(Pragmatism). 실용주의는 호신부를 쓸 수 없는 대신 호신부 슬롯이 늘고 야생 보너스를 받습니다." },
      { slot: "머리 · 목걸이 · 부적", text: "목 죄이는 명령(Constricting Command) — 포위 판정에 필요한 적 수를 4 줄입니다. 운명의 저항(Defiance of Destiny), 산맥의 숨결(Breath of the Mountains, 10초마다 권능 충전 1개)." },
      { slot: "보조 무기 세트", text: "초록엄니(Greentusk, 성역 칼날)를 세트 III에 들고 교전(Engage) → 흘려보내기(Parry)로 적이 받는 피해를 늘립니다(영상 기준 약 109%)." },
    ],
    combat: [
      "맵핑: 산산조각으로 정리하고 지면 분쇄를 깔아 두는 흐름은 이전과 같습니다.",
      "보스: 칼날 도관을 목표 지점에 깔아 감전 지대를 만들고 → 지면 분쇄 → 산산조각.",
      "칼날 도관 자체는 딜용이 아니라 자극 보조를 켜는 용도입니다. 우주의 영사(Astral Projection)로 목표 지점에 시전해 확정 감전을 만들고, 감전 지대 위의 적에게 번개 노출까지 묻힙니다.",
      "돌진(함성)은 사나운 포효 한 개만 켭니다. 동물 자세에서는 다른 함성을 끼면 사나운 포효가 그 젬으로 바뀝니다.",
    ],
    checks: [
      "POB 2ec8a 열어 무기 세트별 젬 배치 확인 (천둥신의 진노는 세트 I, 칼날 도관·교전은 세트 III)",
      "천둥신의 진노 Lv.14 · 보조 5개로 6링크 확인",
      "목 죄이는 명령의 '필요 적 수 −4' 확인 — −3이면 보스전에서 효과가 없습니다",
      "실용주의 착용 시 호신부를 못 쓰는 대신 산맥의 숨결 야생 보너스로 권능 충전을 챙기는지 확인",
      "변함없는 자세(Unwavering Stance)와 체력·지능 요구치 확인",
    ],
    tip: "묠니르는 지능 요구치가 높습니다. 투별은 거인의 피를 빼고 힘으로 갈 노드를 지능으로 돌려 요구치를 맞췄다고 설명했습니다. 급하게 따라오면 딜이 안 나오니, 장비가 준비될 때까지는 양손 철퇴 POB를 유지하는 편이 좋다고 말합니다.",
  },
  {
    id: "lv94",
    tab: "최신 · 4차",
    level: "Lv.94",
    title: "실제 POB 2edbc · 분리(Rend) + 격노 보강",
    summary: "투별이 12월 18일 공개한 4차 빌드업 POB입니다. 장비는 거의 그대로 두고, 세트 II 주력을 분리(Rend)로 바꾸고 격노(Berserk)를 더하는 등 패시브와 젬을 다듬어 원소 피해와 생존을 함께 올렸습니다.",
    pob: "2edbc",
    pobNote: "poe.ninja POB 2edbc · Lv.94 · 2026-12-18 영상 '4차 빌드업 가이드' 설명란",
    goals: [
      "세트 II 주력: 철퇴 타격(Mace Strike) → 분리(Rend) — 권능 충전을 소모해 번개 피해 50% 추가",
      "격노(Berserk) 추가, 함성은 사나운 포효(Ferocious Roar) + 지옥불 함성(Infernal Cry) 조합",
      "패시브: 연장(Protraction) · 전해지는 전승(Channelled Heritage) · 용서하지 않는(Unforgiving) 추가, 거대괴수(Behemoth) · 불협화음(Cacophony) 제거",
      "방패를 바꿔 낄 때도 저항 75% 이상 유지 (영상 설명)",
    ],
    passives: [],
    gear: [
      { slot: "무기 · 방패", text: "POB 기준 묠니르(Mjolner) + 체르노보그의 기둥(Chernobog's Pillar). 방패를 빼고 쌍수 묠니르를 써도 되지만, 그때는 방패에 있던 화염·카오스 저항을 다른 부위에서 채워야 합니다." },
      { slot: "갑옷 · 머리", text: "실용주의(Pragmatism)와 목 죄이는 명령(Constricting Command). 3차와 같습니다." },
      { slot: "목걸이 · 반지", text: "운명의 저항(Defiance of Destiny). 4차 POB에서는 희귀 목걸이 'Mind Cloak'(Condemned Talisman)이 한 벌 더 있습니다 — 장비 스왑용으로, 영상에서는 저항을 장화·장갑·반지에서 당겨오라고 설명합니다." },
      { slot: "주얼", text: "창백한 군주의 요구(Pale Sovereign's Demand, 다이아몬드). 영상에서는 생명력 태그 아이템이 7개일 때 효과가 커지는 생명력 주얼(바에트)을 나중에 챙길 계획이라고 말합니다." },
    ],
    combat: [
      "맵핑: 산산조각. 보스: 칼날 도관을 먼저 깔고 지면 분쇄 → 산산조각.",
      "세트 II는 분리(Rend)로 채워, 권능 충전을 소모한 평타에 번개 피해가 붙게 합니다. 권능 충전은 산맥의 숨결 야생 보너스에서 10초마다 받습니다.",
      "생명력·마나 흡수는 한 방 피해가 커야 잘 됩니다. 흡수가 잘 안 되면 무기를 더 올리거나 양손 철퇴 구간을 유지하는 편이 낫다고 영상에서 말합니다.",
    ],
    checks: [
      "POB 2edbc 열어 세트 II가 분리(Rend)로 바뀐 것 확인",
      "격노(Berserk) 장착 확인 — 3차 POB에는 없고 4차에 새로 들어왔습니다",
      "패시브 3개 추가 · 2개 제거 반영 여부 확인 (노드 193개)",
      "장비 스왑 후 화염·카오스 저항이 75% 아래로 내려가지 않는지 확인",
      "전직 노드 구성은 3차와 같습니다 (POB 기준 동일)",
    ],
    tip: "4차는 장비를 새로 늘리기보다 저항·생존을 다듬은 보완 성격입니다. 영상에서는 함성 강화 공격 횟수를 늘리는 사냥꾼의 부적 접두어를 언급했는데, 실용주의는 호신부를 막는 갑옷이라 부적은 POB와 함께 직접 확인하세요.",
  },
];

/* ---------------------------------------------------------------------------
 * POB-derived blocks
 * ------------------------------------------------------------------------- */
const SET_LABEL = {
  "1,2,3": "공용 (세트 I·II·III)",
  "1,2": "무기 세트 I·II",
  "1": "무기 세트 I",
  "2": "무기 세트 II",
  "3": "무기 세트 III",
};

function enrichNarrative(stage) {
  // Narrative stages store gems as plain English names; turn them into the
  // same {ko, en, verified} shape the POB stages use.
  if (stage.links) {
    stage.links = stage.links.map((link) => ({
      ...link,
      gems: link.gems.map((g) => {
        const en = typeof g === "string" ? g : g.en;
        const ko = gemKo(en);
        return { ko: ko || en + " — 공식 한글명 미확인", en, verified: Boolean(ko) };
      }),
    }));
  }
  return stage;
}

/* Skills that POB lists like gems but are granted by an item, not cut from an
 * uncut gem. Shown with a label and a note so the list is not misleading. */
const ITEM_GRANTED = {
  "Wildwood's Gifts": {
    role: "장비 부여",
    note: (lv) => `스킬 젬이 아니라 고유 투구 '텅 빈 가면(The Hollow Mask)'이 부여하는 스킬입니다. 미가공 젬으로 만들 수 없고, 투구를 착용하면 ${lv}레벨로 켜집니다. 주변에 고대 꽃(생명력·마나 플라스크·호신부 충전)을 생성하는 유지형 잔류물 버프입니다.`,
  },
};

function enrich(stage) {
  if (!stage.pob) return enrichNarrative(stage);
  const p = loadPob(stage.pob);
  stage.pobLevel = p.level;

  // Gem links grouped by weapon set. Duplicate sets appear once (e.g. Mace Strike).
  const groups = new Map();
  const seen = new Set();
  for (const gs of p.gemsets) {
    const sig = gs.sets.join(",") + "|" + gs.gems.map((g) => g.name).join("|");
    if (seen.has(sig)) continue;
    seen.add(sig);
    const label = SET_LABEL[gs.sets.join(",")] || `무기 세트 ${gs.sets.join("+")}`;
    if (!groups.has(label)) groups.set(label, []);
    const primary = gs.gems[0];
    const granted = ITEM_GRANTED[primary.name];
    groups.get(label).push({
      title: `${gemKo(primary.name) || primary.name}(${primary.name})`,
      level: primary.level,
      enabled: gs.enabled,
      ...(granted ? { role: granted.role, note: granted.note(primary.level) } : {}),
      gems: gs.gems.map((g, i) => ({
        ko: gemKo(g.name) || g.name + " — 공식 한글명 미확인",
        en: g.name,
        verified: Boolean(gemKo(g.name)),
        level: g.level,
        main: i === 0,
      })),
    });
  }
  stage.pobLinks = [...groups.entries()].map(([group, links]) => ({ group, links }));

  // Allocated passives: keystones, notables, ascendancy picks.
  const buckets = { keystone: [], notable: [], ascendancy: [] };
  for (const id of p.nodes) {
    const e = EN[id] || {};
    const k = KR[id] || {};
    if (!e.isKeystone && !e.isNotable && !e.isMultipleChoiceOption) continue;
    const item = {
      ko: k.name || "",
      en: e.name || "",
      stats: (k.stats || []).map(cleanStat),
      verified: Boolean(k.name),
    };
    if (e.isKeystone) buckets.keystone.push(item);
    else if (e.ascendancyId) buckets.ascendancy.push(item);
    else buckets.notable.push(item);
  }
  stage.pobPassives = buckets;

  stage.pobUniques = p.uniques.map((u) => ({
    ko: UNIQUE_KO[u.name] || "",
    en: u.name,
    baseKo: BASE_KO[u.base] || "",
    baseEn: u.base,
    verified: Boolean(UNIQUE_KO[u.name]),
  }));
  return stage;
}

const data = STAGES.map(enrich);

/* Fail loudly if a POB stage produced no gems or no passives. */
for (const s of data) {
  for (const link of s.links || []) {
    const missing = link.gems.filter((g) => !g.verified).map((g) => g.en);
    if (missing.length) console.warn(`  ! ${s.id} ${link.title}: unverified gems: ${missing.join(", ")}`);
  }
  if (!s.pob) continue;
  if (!s.pobLinks.length) throw new Error(`${s.id}: no gem sets parsed from ${s.pob}`);
  if (!s.pobPassives.notable.length) throw new Error(`${s.id}: no notables parsed from ${s.pob}`);
}

fs.writeFileSync(
  path.join(ROOT, "stages-data.js"),
  "// Generated by build-stages.js — edit the generator, not this file.\n" +
    "window.POE2_STAGES = " + JSON.stringify(data, null, 2) + ";\n"
);
console.log("stages:", data.length);
for (const s of data) {
  if (!s.pob) { console.log(" ", s.id, s.level, "(narrative)"); continue; }
  const links = s.pobLinks.reduce((a, g) => a + g.links.length, 0);
  console.log(" ", s.id, s.pob, `Lv.${s.pobLevel}`, "links", links,
    "keys", s.pobPassives.keystone.length, "notables", s.pobPassives.notable.length,
    "asc", s.pobPassives.ascendancy.length, "uniques", s.pobUniques.map((u) => u.en).join(", "));
}
