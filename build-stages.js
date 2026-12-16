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
};

const ACTIVE = new Set([
  "Blades of the Blackguard", "Sunder", "Forge Hammer", "Earthshatter", "Hammer of the Gods",
  "Rolling Slam", "Boneshatter", "Mace Strike", "Armour Breaker", "Infernal Cry", "Intimidate",
  "Ancestral Cry", "Seismic Cry", "Leap Slam", "Raise Shield", "Shockwave Totem", "War Banner",
  "Herald of Ash", "Berserk", "Overwhelming Presence", "Wildwood's Gifts", "Engage", "Sword Slash",
  "Parry", "Scavenged Plating", "Time of Need",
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
};
const BASE_KO = {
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
      { slot: "투구", text: "텅 빈 가면(The Hollow Mask) — 깎아낸 가면 고유." },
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
    tab: "토템 · 칼날 전환",
    level: "Lv.91",
    title: "실제 POB 2daa9 · 검은 근위대의 칼날 + 충격파 토템",
    summary: "투별이 12월 14일 공개한 Lv.91 POB입니다. 검은 근위대의 칼날을 6링크로 완성하고 충격파 토템을 더하며, 3차 전직에서 바알 유물을 찍습니다.",
    pob: "2daa9",
    pobNote: "poe.ninja POB 2daa9 · Lv.91 · 2026-12-14 영상 '2차 빌드업 가이드' 설명란",
    goals: [
      "3차 전직 전투의 전통 → 바알 유물(Vaal Artefacts)",
      "4차 전직 방어 방식(Defensive Styles)",
      "충격파 토템(Shockwave Totem) 추가 · 검은 근위대의 칼날 6링크",
      "혈마법(Blood Magic) 채택",
    ],
    passives: [],
    gear: [
      { slot: "무기", text: "POB 기준 거대한 대망치(Massive Greathammer) 희귀. 물리 피해와 생명력 흡수, 룬으로 저항 보강." },
      { slot: "투구 · 방패", text: "깊은 심연(Abyssus)과 체르노보그의 기둥(Chernobog's Pillar)." },
    ],
    combat: [
      "맵핑: 산산조각 + 검은 근위대의 칼날 자동 발동.",
      "보스: 방어구 파괴자 → 대장간 망치 → 함성 → 충격파 토템 + 산산조각.",
    ],
    checks: [
      "3차 전직: 전투의 전통 → 바알 유물",
      "4차 전직: 방어 방식",
      "혈마법 전환 후 생명력 흡수 수단 확인",
      "충격파 토템 5링크와 검은 근위대의 칼날 6링크",
    ],
    tip: "혈마법을 찍으면 생명력 흡수가 유일한 회복 수단입니다. 바알 유물의 화염 피해 기반 회복과 응혈(Goring), 굳센 피(Fortifying Blood)를 함께 챙기세요.",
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
    groups.get(label).push({
      title: `${gemKo(primary.name) || primary.name}(${primary.name})`,
      level: primary.level,
      enabled: gs.enabled,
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
