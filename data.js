// Path of Exile 2 (POE2) 1.0 - 투별(Twobyul) 마스터 앳 암즈(Master at Arms) 철퇴 산산조각(Sunder) 단계별 공략 데이터
// 모든 게임 내 용어는 PoE2DB 공식 명칭 기준 한글명(영문명) 형식을 따릅니다.

window.POE2_BUILD_DATA = {
  pobUrl: "https://poe.ninja/poe2/pob/2d16b",

  ratings: [
    { name: "맵핑 속도", score: "4.5 / 5", pct: 90, color: "#6675D6" },
    { name: "보스 딜링", score: "4.5 / 5", pct: 90, color: "#D4724E" },
    { name: "생존력", score: "4.2 / 5", pct: 84, color: "#3F9274" },
    { name: "스타터 가성비", score: "4.6 / 5", pct: 92, color: "#4B86BD" },
    { name: "조작 편의성", score: "3.8 / 5", pct: 76, color: "#B8862D" }
  ],

  steps: [
    {
      id: "step-1",
      shortLabel: "1단계",
      levelRange: "Lv. 1 – 30 · 액트 1~2",
      title: "초반 철퇴 스타터 & 저레벨 젬 세팅",
      summary:
        "Lv.31 산산조각(Sunder) 해금 전까지, 실제 1~2등급 미가공 보조 젬만으로 구성하는 실전 액트 1~2 세팅입니다. 듀얼리스트(Duelist)로 미가공 스킬 젬을 깎을 때 좌측 무기 탭에서 '철퇴(Mace)'를 선택하세요.",
      gemSetups: [
        {
          role: "Lv.1+ · 맵핑 기절 유발 (1등급 보조 젬 · 강타)",
          gems: [
            { name: "몰려오는 강타(Rolling Slam)", type: "str", main: true },
            { name: "포악함 I(Brutality I)", type: "str" },
            { name: "전쟁의 주먹 I(Fist of War I)", type: "str" }
          ],
          note: "미가공 스킬 젬(1레벨) + 1등급 보조 젬 2개. 몰려오는 강타(Rolling Slam)는 강타(Slam) 스킬이므로 타격 전용인 충돌 충격파는 장착 불가합니다. 2등급 보조 젬 해금 시 기절 I(Stun I)이나 기세(Momentum)로 교체 가능합니다."
        },
        {
          role: "Lv.1+ · 기절 마무리 광역 폭발 (1등급 보조 젬 · 타격)",
          gems: [
            { name: "뼈 박살(Boneshatter)", type: "str", main: true },
            { name: "충돌 충격파(Impact Shockwave)", type: "str" },
            { name: "처형 I(Execute I)", type: "str" }
          ],
          note: "뼈 박살(Boneshatter)은 근접 타격(Strike) 스킬이므로 충돌 충격파(Impact Shockwave)가 정상 장착됩니다. 기절 준비(Primed for Stun) 상태의 적을 마무리해 광역 충격파를 터뜨립니다."
        },
        {
          role: "Lv.1+ · 보스 평타 & 격노 수급 (무기 기본 스킬)",
          gems: [
            { name: "철퇴 타격(Mace Strike)", type: "str", main: true },
            { name: "빠른 공격 I(Rapid Attacks I)", type: "dex" },
            { name: "격노 I(Rage I)", type: "str" }
          ],
          note: "철퇴 장착 시 기본 제공되는 마나 소모 0 평타입니다. 보스전에서 빠르게 격노(Rage)를 쌓고 마나를 절약합니다."
        },
        {
          role: "Lv.6+ · 방어구 파괴 (3레벨 스킬 젬)",
          gems: [
            { name: "방어구 파괴자(Armour Breaker)", type: "str", main: true },
            { name: "방어구 철거자 I(Armour Demolisher I)", type: "str" },
            { name: "방어구 폭발(Armour Explosion)", type: "str" }
          ],
          note: "Lv.6(미가공 스킬 젬 3레벨)에 해금. 보스 방어구를 빠르게 완전히 파괴하고, 잡몹 방어구 파괴 시 폭발 피해를 유발합니다."
        },
        {
          role: "Lv.6~22 · 단독 유틸 & 정신력 버프 (각각 별도 슬롯)",
          standalone: true,
          gems: [
            { name: "지옥불 함성(Infernal Cry) [Lv.6+]", type: "str", main: true },
            { name: "재의 전령(Herald of Ash) [Lv.10+ · 정신력 30]", type: "spirit", main: true },
            { name: "도약 강타(Leap Slam) [Lv.22+ · 7레벨 젬]", type: "str", main: true }
          ],
          note: "위 3개는 서로 연결하는 젬이 아니라 각각 별도 스킬 슬롯에 넣습니다. 액트 1 왕의 안개 퀘스트로 정신력 30과 4레벨 정신력 젬을 얻으면 재의 전령(Herald of Ash)을 켜세요."
        }
      ],
      rotation: [
        "일반 팩(Lv.1~30): 몰려오는 강타(Rolling Slam) 1타로 기절 준비 상태를 만든 뒤, 뼈 박살(Boneshatter)로 충격파 연쇄 폭발.",
        "보스전(Lv.6+): 방어구 파괴자(Armour Breaker) → 지옥불 함성(Infernal Cry) → 철퇴 타격(Mace Strike)으로 격노 수급 및 몰려오는 강타(Rolling Slam)로 강력 기절(Heavy Stun) 누적.",
        "선딜이 긴 구간에서는 몰려오는 강타(Rolling Slam) 1타 직후 회피 구르기로 후딜을 끊어 안전하게 포지셔닝."
      ],
      passiveFocus: [
        "듀얼리스트(Duelist) 시작 지점에서 좌측 힘/철퇴 영역으로 이동: 박살(Smash) → 집요(Relentless) → 타쇄하는 평결(Crushing Verdict)",
        "초반 명중률(Accuracy) 부족이 느껴지면 확고한 기술(Resolute Technique) 임시 채택 (Lv.31 산산조각 전환 시 해제)",
        "생명력(Life)과 힘(Strength) 노드를 챙겨 2막 보스전 생존력 확보"
      ],
      checklist: [
        "Lv.1: 몰려오는 강타(포악함 I·전쟁의 주먹 I) + 뼈 박살(충돌 충격파·처형 I) + 철퇴 타격(빠른 공격 I·격노 I) 세팅",
        "Lv.6~10: 지옥불 함성·방어구 파괴자 추가 및 정신력 30 확보 후 재의 전령(Herald of Ash) 활성화",
        "상점 갱신마다 물리 피해(Physical Damage)가 높은 최신 티어 양손 철퇴(Two Hand Mace) 교체",
        "액트 2 세케마의 시련(Trial of the Sekhemas) 클리어 → 마스터 앳 암즈(Master at Arms) 1차 전직(다재다능한 대가)"
      ],
      tip: "저레벨 주의사항: 묵직한 휘두르기(Heavy Swing)는 4등급 보조 젬(Lv.45+)이고 근접 전투 I(Close Combat I)는 3등급 보조 젬이라 액트 1~2에서는 깎을 수 없습니다. 1단계에서는 반드시 1등급 보조 젬(전쟁의 주먹 I, 빠른 공격 I, 포악함 I, 격노 I, 충돌 충격파, 범위 확대 I) 위주로 세팅하세요!"
    },
    {
      id: "step-2",
      shortLabel: "2단계",
      levelRange: "Lv. 31 – 55 · 액트 3~4",
      title: "산산조각(Sunder) 전환 & 2차 전직",
      summary:
        "Lv.31에 9레벨 미가공 스킬 젬으로 산산조각(Sunder)을 해금하는 시점부터 빌드의 정체성이 완성됩니다. 2~4등급 보조 젬(여진 I, 근접 전투 I, Lv.45+ 묵직한 휘두르기)을 순차 합류시킵니다.",
      gemSetups: [
        {
          role: "메인 주력기 (Lv.31+ · 무기 세트 I)",
          gems: [
            { name: "산산조각(Sunder)", type: "str", main: true },
            { name: "전쟁의 주먹 I(Fist of War I)", type: "str" },
            { name: "격변(Upheaval)", type: "str" },
            { name: "여진 I(Aftershock I)", type: "str" }
          ],
          note: "격변(Upheaval, 1등급)으로 균열 갈래를 늘리고, 여진 I(Aftershock I, 2등급)과 전쟁의 주먹 I(1등급)을 연결합니다. 4링크/Lv.45+ 도달 시 묵직한 휘두르기(Heavy Swing, 4등급)를 추가합니다."
        },
        {
          role: "방어구 파괴 스킬 (무기 세트 III)",
          gems: [
            { name: "방어구 파괴자(Armour Breaker)", type: "str", main: true },
            { name: "방어구 철거자 I(Armour Demolisher I)", type: "str" },
            { name: "방어구 폭발(Armour Explosion)", type: "str" }
          ],
          note: "보스전에서 방어구를 완전히 파괴해 산산조각(Sunder) 화력과 주운 판금(Scavenged Plating) 방어도 중첩을 동시에 발동시킵니다."
        },
        {
          role: "이동기 · 함성 (각각 별도 슬롯 · 무기 세트 III)",
          standalone: true,
          gems: [
            { name: "도약 강타(Leap Slam) + 기절 I(Stun I)", type: "str", main: true },
            { name: "지옥불 함성(Infernal Cry) + 지속시간 연장 I(Persistence I)", type: "str", main: true },
            { name: "지진 함성(Seismic Cry) [Lv.41+ · 11레벨 젬]", type: "str", main: true }
          ],
          note: "Lv.41에 11레벨 미가공 스킬 젬을 얻으면 지진 함성(Seismic Cry)을 추가해 다음 강타에 추가 여진을 부여합니다."
        },
        {
          role: "정신력(Spirit) 버프 (각각 별도 슬롯 · 총 60)",
          standalone: true,
          gems: [
            { name: "재의 전령(Herald of Ash) [정신력 30]", type: "spirit", main: true },
            { name: "주운 판금(Scavenged Plating) [정신력 30]", type: "spirit", main: true }
          ],
          note: "방어구 파괴 시 주운 판금(Scavenged Plating) 중첩이 쌓여 중첩당 방어도가 4% 증폭(최대 10중첩)됩니다."
        }
      ],
      rotation: [
        "이동 및 진입: 도약 강타(Leap Slam)로 무리 진입 → 산산조각(Sunder) 1~2회로 전방 균열 정리.",
        "희귀/보스전: 방어구 파괴자(Armour Breaker)로 방어구 완전 파괴 → 지옥불 함성(Infernal Cry) → 산산조각(Sunder) 강타.",
        "무기 세트 I(맵핑 범위/공속)와 세트 III(함성/유틸)를 스킬별 자동 스왑으로 지정해 번거로움 제거."
      ],
      passiveFocus: [
        "강타(Slam) 효과 범위(AoE), 여진(Aftershock) 확률, 방어구 파괴(Armour Break) 효율 노드 집중 투자",
        "2차 전직으로 성장기(Formative Years) → 검은 근위대 훈련(Blackguard Training) 또는 빈민가의 교활함(Slumborn Cunning) 해금",
        "원소 저항(화염/냉기/번개) 50~75% 구간 맞춤 시작"
      ],
      checklist: [
        "스킬 젬 티어 9 확보 즉시 산산조각(Sunder) 주력 전환",
        "스킬 창에서 산산조각(Sunder)은 무기 세트 I, 함성/유틸은 무기 세트 III로 자동 할당",
        "혼돈의 시련(Trial of Chaos) 2차 전직 완료 및 성장기(Formative Years) 하위 스타일 선택",
        "정신력(Spirit) 60 확보 후 재의 전령(Herald of Ash) + 주운 판금(Scavenged Plating) 동시 운용"
      ],
      tip: "강타 스킬과 가장 궁합이 좋은 2차 전직은 검은 근위대의 칼날(Blades of the Blackguard)입니다. 강타 범위 내 묻힌 칼날이 추가 발동해 맵핑 빈틈을 메워 줍니다. 기절 중심 플레이를 선호한다면 사구의 모래(Sand of the Dunes)도 훌륭합니다."
    },
    {
      id: "step-3",
      shortLabel: "3단계",
      levelRange: "Lv. 56 – 78 · 아틀라스 입문",
      title: "대장간 망치(Forge Hammer) + 지진 함성(Seismic Cry) 완성",
      summary:
        "아틀라스 지도(Waystone) 진입 구간입니다. 대장간 망치(Forge Hammer)와 지진 함성(Seismic Cry)을 결합한 보스 폭딜 루틴을 완성하고, 3차 전직으로 화력과 유틸을 크게 끌어올립니다.",
      gemSetups: [
        {
          role: "맵핑 주력 5링크 (무기 세트 I)",
          gems: [
            { name: "산산조각(Sunder)", type: "str", main: true },
            { name: "전쟁의 주먹(Fist of War)", type: "str" },
            { name: "여진(Aftershock)", type: "str" },
            { name: "격변(Upheaval)", type: "str" },
            { name: "묵직한 휘두르기(Heavy Swing)", type: "str" }
          ],
          note: "여진(Aftershock)이 합류하면 산산조각(Sunder) 1타로 2중 파동이 터지며 1~10티어 맵핑 속도가 비약적으로 상승합니다."
        },
        {
          role: "보스 주력 투척기 (무기 세트 II · 산산조각과 보조 젬 비중복)",
          gems: [
            { name: "대장간 망치(Forge Hammer)", type: "str", main: true },
            { name: "화염 조율(Fire Infusion)", type: "str" },
            { name: "범위 집중(Concentrated Area)", type: "int" },
            { name: "근접 전투 I(Close Combat I)", type: "dex" }
          ],
          note: "대장간 망치(Forge Hammer)를 지면에 박아 넣은 뒤 별도 슬롯의 지진 함성(Seismic Cry)을 외치면 용암 균열이 폭발합니다. (4개 보조 젬 모두 PoE2DB 호환 확인)"
        },
        {
          role: "보스 강화 함성 (무기 세트 III · 별도 슬롯)",
          gems: [
            { name: "지진 함성(Seismic Cry)", type: "str", main: true },
            { name: "재사용 대기시간 회복 I(Cooldown Recovery I)", type: "int" },
            { name: "격앙된 함성 I(Enraged Warcry I)", type: "str" }
          ],
          note: "지진 함성(Seismic Cry)은 대장간 망치(Forge Hammer)와 링크하는 보조 젬이 아니라 별도 함성 슬롯입니다. 재사용 대기시간 회복 I로 회전율을 높입니다."
        },
        {
          role: "정신력(Spirit) 오라 확장 (각각 별도 슬롯 · 총 90)",
          standalone: true,
          gems: [
            { name: "재의 전령(Herald of Ash) [정신력 30]", type: "spirit", main: true },
            { name: "주운 판금(Scavenged Plating) [정신력 30]", type: "spirit", main: true },
            { name: "압도적인 존재감(Overwhelming Presence) [정신력 30]", type: "spirit", main: true }
          ],
          note: "갑옷/목걸이에서 정신력(Spirit) 90 이상을 확보해 압도적인 존재감(Overwhelming Presence)을 추가하면 보스 기절 문턱값이 낮아집니다."
        }
      ],
      rotation: [
        "맵핑: 도약 강타(Leap Slam) → 산산조각(Sunder) 반복. 정예 몹에는 지옥불 함성(Infernal Cry) 추가.",
        "보스 딜사이클: 방어구 파괴자(Armour Breaker) → 대장간 망치(Forge Hammer) 투척 → 지진 함성(Seismic Cry)으로 강화 및 폭발 → 산산조각(Sunder) 연속 타격.",
        "위험 패턴 시 3무기 세트 중 방패 장착 세트가 있다면 즉시 스왑해 막기(Block)로 생존."
      ],
      passiveFocus: [
        "3차 전직: 전쟁의 교훈(Lessons in War) → 녹아내린 신의 용광로(Forge of the Molten One) 채택(화염 시너지) 또는 방어 노드 절제(Restraint) 선행",
        "함성(Warcry) 재사용 대기시간 회복 속도 및 강화된 공격 피해 노드 확보",
        "원소 저항 75% 상한 달성 및 카오스 저항(Chaos Resistance) 최소 30%+ 확보"
      ],
      checklist: [
        "3원소 저항 75% 상한 및 생명력(Life) 2,500+ 달성",
        "대장간 망치(Forge Hammer) + 지진 함성(Seismic Cry) 보스 연계 세팅 완료",
        "3차 전직 완료 및 무기 세트 II 보스 전용 패시브 트리 분기 세팅",
        "상위 철퇴(높은 물리 DPS + 공격 속도 또는 근접 스킬 레벨 +) 교체"
      ],
      tip: "아틀라스 초반에 마나 소모가 빠듯하다면 반지나 장갑에서 물리 공격 피해의 마나 흡수(Mana Leech) 1줄을 챙기거나, 엔드게임 전환 시 혈마법(Blood Magic) + 생명력 흡수 구조로 넘어갈 준비를 하세요."
    },
    {
      id: "step-4",
      shortLabel: "4단계",
      levelRange: "Lv. 79+ · 엔드게임 완성",
      title: "거인의 피(Giant's Blood) & 신들의 망치(Hammer of the Gods)",
      summary:
        "투별의 철퇴 마스터 앳 암즈(Master at Arms) 최종 완성 단계입니다. 거인의 피(Giant's Blood)로 양손 철퇴를 한 손에 들고, 신들의 망치(Hammer of the Gods)와 4차 전직 노드로 피너클 보스까지 제압합니다.",
      gemSetups: [
        {
          role: "최종 맵핑 6링크 (무기 세트 I)",
          gems: [
            { name: "산산조각(Sunder)", type: "str", main: true },
            { name: "전쟁의 주먹 I(Fist of War I)", type: "str" },
            { name: "여진 I(Aftershock I)", type: "str" },
            { name: "격변(Upheaval)", type: "str" },
            { name: "묵직한 휘두르기(Heavy Swing)", type: "str" },
            { name: "포악함 I(Brutality I)", type: "str" }
          ],
          note: "PoE2DB 호환 100% 확인된 순수 물리 6링크입니다. 화염 변환/녹아내린 신의 용광로(Forge of the Molten One) 시너지 세팅 시 포악함 I만 원소/근접 전투 보조로 교체합니다."
        },
        {
          role: "피너클 보스 일격기 (무기 세트 II · 상위 등급 분리)",
          gems: [
            { name: "신들의 망치(Hammer of the Gods)", type: "str", main: true },
            { name: "전쟁의 주먹 II(Fist of War II)", type: "str" },
            { name: "여진 II(Aftershock II)", type: "str" },
            { name: "범위 집중(Concentrated Area)", type: "int" },
            { name: "근접 전투 I(Close Combat I)", type: "dex" }
          ],
          note: "강력 기절(Heavy Stun)로 영광(Glory) 수치를 채운 뒤 지진 함성(Seismic Cry)과 함께 투하합니다. 산산조각(Sunder)과 겹치지 않도록 보조 젬 등급(I / II)을 분리하거나 비중복 보조 젬을 사용합니다."
        },
        {
          role: "최종 정신력(Spirit) 버프 (각각 별도 슬롯 · 총 120)",
          standalone: true,
          gems: [
            { name: "주운 판금(Scavenged Plating) [30]", type: "spirit", main: true },
            { name: "광폭(Berserk) [30]", type: "spirit", main: true },
            { name: "긴요한 시기(Time of Need) [30]", type: "spirit", main: true },
            { name: "압도적인 존재감(Overwhelming Presence) [30]", type: "spirit", main: true }
          ],
          note: "절제(Restraint) 전직 노드와 광폭(Berserk)을 조합하면 격노(Rage)로 피해 지연과 공격력 증폭을 동시에 얻습니다. (정신력 90 구간이면 긴요한 시기 또는 압도적인 존재감 중 택1)"
        }
      ],
      rotation: [
        "고티어 맵핑: 산산조각(Sunder) + 여진(Aftershock) + 검은 근위대의 칼날(Blades of the Blackguard) 연쇄 발동.",
        "피너클 보스: 방어구 파괴자(Armour Breaker) → 대장간 망치(Forge Hammer) → 강력 기절(Heavy Stun)로 영광 누적 → 지진 함성(Seismic Cry) → 신들의 망치(Hammer of the Gods).",
        "생존 관리: 긴요한 시기(Time of Need)로 저주/상태 이상 자동 정화 + 절제(Restraint) 격노 피해 분산."
      ],
      passiveFocus: [
        "거인의 피(Giant's Blood) 채용: 양손 철퇴 + 방패(생존) 또는 쌍수 양손 철퇴(극딜) 구성 (다재다능한 대가(Manifold Master)의 요구치 20% 감소와 시너지)",
        "선택적 혈마법(Blood Magic) + 전투의 전통(Traditions of Combat) 카루이 유물(Karui Artefacts)(생명력 소모값의 15% 추가 물리 피해) 극대화",
        "4차 전직으로 방어 노드 절제(Restraint) 또는 풍요(Abundance) 완성"
      ],
      checklist: [
        "장비 및 패시브에서 힘(Strength) 요구치 확보 후 거인의 피(Giant's Blood) 전환",
        "신들의 망치(Hammer of the Gods) 및 대장간 망치(Forge Hammer) 20레벨 젬 세팅",
        "4차 전직 완료: 전투의 전통(Traditions of Combat) 또는 절제(Restraint) / 풍요(Abundance) 확정",
        "카오스 저항 75% 근접 및 주얼(Jewel)로 여진/격노/생명력 최적화"
      ],
      tip: "거인의 피(Giant's Blood)는 무기 능력치 요구치를 3배로 늘리지만, 마스터 앳 암즈(Master at Arms)의 다재다능한 대가(Manifold Master)(-20%) 및 바알 유물(-30%)과 조합하면 다른 직업보다 훨씬 낮은 힘 요구치로 양손 철퇴 + 방패 세팅에 안착할 수 있습니다."
    }
  ],

  passiveRoutes: [
    {
      id: "pr-1",
      tabLabel: "1단계 (Lv.1–28)",
      title: "1단계: 액트 1~2 초반 패시브 노드 순서",
      points: "약 28 포인트",
      image: "./assets/passive-stage-1.svg",
      caption: "듀얼리스트(Duelist) 시작점에서 좌측 힘/철퇴 영역으로 이동하며 기절 화력과 기본 방어도를 확보합니다.",
      nodes: [
        {
          seq: "1",
          color: "lavender",
          name: "박살(Smash)",
          setTag: "공용",
          effect: "근접 피해 20% 증가, 강력 기절 상태의 적에게 주는 근접 피해 40% 증가. 1막 초반 딜 체감이 가장 큰 첫 목표 노드."
        },
        {
          seq: "2",
          color: "sage",
          name: "집요(Relentless)",
          setTag: "공용 · 생존",
          effect: "방어도 15% 증가, 1초마다 생명력 0.5% 재생, 힘 +10. 1~2막 보스전 물약 소모를 크게 줄여줍니다."
        },
        {
          seq: "3",
          color: "peach",
          name: "타쇄하는 평결(Crushing Verdict)",
          setTag: "공용 · 강타",
          effect: "공격 피해 50% 증가, 기절 축적 30% 증가(공격 속도 5% 감소). 몰려오는 강타(Rolling Slam) → 뼈 박살(Boneshatter) 기절 호흡을 완성합니다.",
          anoint: "액체 감정(성유): 선망 · 고통 · 진노"
        },
        {
          seq: "4",
          color: "lavender",
          name: "근력(Beef)",
          setTag: "공용 · 능력치",
          effect: "힘 +25. 상위 티어 양손 철퇴 장착 요구치를 맞추고 생명력을 보강합니다."
        },
        {
          seq: "5",
          color: "rose",
          name: "확고한 기술(Resolute Technique)",
          setTag: "임시 키스톤",
          effect: "정확도 평점 2배, 치명타 불가. 초반 명중률이 85% 미만으로 떨어질 때 임시 채택하고, 2단계 산산조각(Sunder) 전환 시 해제합니다."
        }
      ]
    },
    {
      id: "pr-2",
      tabLabel: "2단계 (Lv.29–55)",
      title: "2단계: 산산조각(Sunder) 전환 & 무기 세트 분기",
      points: "약 55 포인트",
      image: "./assets/passive-stage-2.svg",
      caption: "1차 전직 다재다능한 대가(Manifold Master)로 얻은 무기 세트 포인트를 맵핑(세트 I)과 함성(세트 III)으로 본격 분배합니다.",
      nodes: [
        {
          seq: "1",
          color: "lavender",
          name: "반향하는 충격(Reverberating Impact)",
          setTag: "공용 핵심",
          effect: "파괴되는 방어구 25% 증가, 공격 효과 범위 12% 증가. 방어구 파괴자(Armour Breaker) + 산산조각(Sunder) 시너지의 출발점."
        },
        {
          seq: "2",
          color: "lavender",
          name: "대지 분쇄(Split the Earth)",
          setTag: "무기 세트 I",
          effect: "직접 사용하는 철퇴 강타 스킬이 20%의 초과 확률로 여진(Aftershock) 유발. 산산조각(Sunder) 맵핑 체감을 극대화합니다.",
          anoint: "액체 감정(성유): 고립 · 집착 · 혐오"
        },
        {
          seq: "3",
          color: "lavender",
          name: "여진 효과 범위 노드(Aftershock AoE)",
          setTag: "무기 세트 I",
          effect: "직접 사용하는 강타 스킬의 여진 효과 범위 30% 증가. 격변(Upheaval) 보조와 함께 화면 전체를 덮는 범위를 만듭니다."
        },
        {
          seq: "4",
          color: "peach",
          name: "거대함(Titanic)",
          setTag: "공용 · 기절",
          effect: "기절 축적 30% 증가, 기절 한계치 30% 증가, 힘 5% 증가. 중반 보스 기절 속도와 피격 안정성을 동시에 챙깁니다."
        },
        {
          seq: "5",
          color: "sage",
          name: "꾸짖는 자(Admonisher)",
          setTag: "무기 세트 III",
          effect: "함성 속도 25% 증가, 함성 재사용 대기시간 회복 속도 25% 증가. 지옥불 함성(Infernal Cry)과 지진 함성(Seismic Cry) 시전 감각이 쾌적해집니다."
        }
      ]
    },
    {
      id: "pr-3",
      tabLabel: "3단계 (Lv.56–78)",
      title: "3단계: 아틀라스 보스 폭딜 & 함성 사이클 완성",
      points: "약 78 포인트",
      image: "./assets/passive-stage-3.svg",
      caption: "무기 세트 II(보스 대장간 망치)에 기절 극딜 노드를, 무기 세트 III(함성)에 함성 쿨감/증폭 노드를 집중 투자합니다.",
      nodes: [
        {
          seq: "1",
          color: "peach",
          name: "두개골 타쇄자(Skullcrusher)",
          setTag: "무기 세트 II",
          effect: "강력 기절 상태의 적에게 철퇴로 주는 피해 20% 증폭(More). 보스 기절 타이밍 폭딜의 핵심 배율 노드.",
          anoint: "액체 감정(성유): 진노 · 고립 · 진노"
        },
        {
          seq: "2",
          color: "peach",
          name: "격파의 일격(Shattering Blow)",
          setTag: "무기 세트 II",
          effect: "강력 기절 상태의 적에게 주는 근접 피해 50% 증가. 두개골 타쇄자(Skullcrusher)와 함께 보스 원콤 화력을 완성합니다."
        },
        {
          seq: "3",
          color: "sage",
          name: "귀를 찢는 함성(Deafening Cries)",
          setTag: "무기 세트 III",
          effect: "함성 재사용 대기시간 회복 속도 25% 증가, 최근 4초 이내 함성 사용 횟수당 피해 8% 증가."
        },
        {
          seq: "4",
          color: "sage",
          name: "증대자(Escalation)",
          setTag: "무기 세트 III",
          effect: "함성 속도 25% 증가, 최근 4초 이내 사용한 서로 다른 함성 하나당 피해 20% 증가. 지옥불 함성 + 지진 함성 2중 연계 시 즉시 +40% 피해."
        },
        {
          seq: "5",
          color: "lavender",
          name: "루비 주얼 소켓(Jewel Sockets) 2~3개",
          setTag: "공용 · 스펙업",
          effect: "명중 시 격노(Rage on Hit), 여진 확률, 강타 피해, 방어도 옵션이 붙은 힘 기반 루비 주얼 장착."
        }
      ]
    },
    {
      id: "pr-4",
      tabLabel: "4단계 (Lv.79+)",
      title: "4단계: 엔드게임 핵심 키스톤 전환 & 목걸이 성유",
      points: "95 포인트+",
      image: "./assets/passive-stage-4.svg",
      caption: "충분한 힘(Strength)과 생명력 흡수 장비가 갖춰지면 거인의 피(Giant's Blood)와 혈마법(Blood Magic)으로 최종 엔드게임에 안착합니다.",
      nodes: [
        {
          seq: "1",
          color: "rose",
          name: "거인의 피(Giant's Blood)",
          setTag: "핵심 키스톤",
          effect: "양손 철퇴를 한 손에 장착해 방패(생존) 또는 쌍수 양손 철퇴(극딜)를 운용. 다재다능한 대가(Manifold Master)(-20%)와 바알 유물(-30%)로 힘 요구치 부담을 크게 완화합니다."
        },
        {
          seq: "2",
          color: "rose",
          name: "혈마법(Blood Magic)",
          setTag: "핵심 키스톤",
          effect: "마나를 제거하고 생명력으로 스킬 소모. 전투의 전통(Traditions of Combat) 카루이 유물(생명력 소모값의 15% 추가 물리 피해)과 최고의 궁합을 발휘합니다."
        },
        {
          seq: "3",
          color: "lavender",
          name: "방패 막기 & 최대 격노 클러스터",
          setTag: "엔드게임 생존",
          effect: "거인의 피 전환 후 방패 막기 확률(Block Chance)과 최대 격노(Max Rage)를 챙겨 4차 전직 절제(Restraint)의 피해 분산 효율을 최대치(50%)에 가깝게 끌어올립니다."
        },
        {
          seq: "★",
          color: "amber",
          name: "목걸이 성유(Anoint) 추천",
          setTag: "포인트 절약",
          effect: "트리에서 거리가 먼 핵심 노드를 성유로 챙깁니다. 맵핑 우선 시 대지 분쇄(Split the Earth: 고립·집착·혐오), 보스 극딜 우선 시 두개골 타쇄자(Skullcrusher: 진노·고립·진노) 추천."
        }
      ]
    }
  ],

  ascendancyOrder: [
    {
      step: "1차 전직",
      trial: "2 포인트 · 세케마의 시련",
      name: "다재다능한 대가",
      en: "Manifold Master",
      desc: "추가(3번째) 무기 세트 획득, 패시브 6포인트 → 무기 세트 포인트 전환, 무기 세트별 무료 무기 숙련(Weapon Mastery) 1개, 무술 무기 능력치 요구치 20% 감소. 빌드의 절대 핵심."
    },
    {
      step: "2차 전직",
      trial: "4 포인트 · 혼돈의 시련",
      name: "성장기",
      en: "Formative Years",
      desc: "강타(Slam) 빌드의 맵핑·기절 화력을 보조하는 스타일 선택. 철퇴 산산조각(Sunder)은 검은 근위대 훈련(Blackguard Training) 또는 빈민가의 교활함(Slumborn Cunning) 추천."
    },
    {
      step: "3차 전직",
      trial: "6 포인트 · 3차 시련",
      name: "전쟁의 교훈 / 전투의 전통",
      en: "Lessons in War / Traditions of Combat",
      desc: "화염 시너지 무기 투척인 녹아내린 신의 용광로(Forge of the Molten One)를 쓰거나, 전투의 전통(Traditions of Combat)에서 카루이/바알 유물로 스펙을 대폭 강화."
    },
    {
      step: "4차 전직",
      trial: "8 포인트 · 최종 시련",
      name: "절제 / 풍요",
      en: "Restraint / Abundance",
      desc: "엔드게임 생존 완성. 격노(Rage) 기반 피해 지연인 절제(Restraint) 또는 최대 생명력 초과 흡수인 풍요(Abundance) 중 장비 세팅에 맞춰 선택."
    }
  ],

  ascendancyBranches: [
    {
      id: "formative",
      label: "성장기(Formative Years)",
      options: [
        {
          title: "검은 근위대 훈련(Blackguard Training)",
          badge: "강타 추천",
          recommended: true,
          desc: "스킬 부여: 검은 근위대의 칼날(Blades of the Blackguard). 강타 범위 내 일정 면적마다 묻힌 칼날이 최대 5개까지 발동해 산산조각(Sunder) 맵핑과 보스 추가타에 매우 강력합니다."
        },
        {
          title: "빈민가의 교활함(Slumborn Cunning)",
          badge: "기절 특화",
          recommended: false,
          desc: "스킬 부여: 사구의 모래(Sand of the Dunes). 적을 강력 기절(Heavy Stun)시킬 때 확장되는 모래 원반이 발동해 주변을 지속 타격합니다. 뼈 박살(Boneshatter)/기절 위주 세팅에 적합합니다."
        },
        {
          title: "구덩이 투사(Pit Fighter)",
          badge: "출혈/흡수",
          recommended: false,
          desc: "스킬 부여: 투기장의 피(Blood of the Arena). 물리 타격 시 출혈(Blood Loss)을 유발하고 출혈량 기반 생명력을 흡수합니다. 출혈 특화 변형 빌드에 활용됩니다."
        }
      ]
    },
    {
      id: "lessons",
      label: "전쟁의 교훈(Lessons in War)",
      options: [
        {
          title: "녹아내린 신의 용광로(Forge of the Molten One)",
          badge: "철퇴·화염 추천",
          recommended: true,
          desc: "화염이 깃든 무기를 지면에 투척해 대장간 망치(Forge Hammer) · 지옥불 함성(Infernal Cry) · 재의 전령(Herald of Ash)과 자연스러운 화염 연계를 구성합니다."
        },
        {
          title: "폭풍이 치는 바다의 도관(Conduit of the Stormy Seas)",
          badge: "번개 연쇄",
          recommended: false,
          desc: "번개 무기를 지면에 꽂아 주변 타격을 번개 도관으로 전환합니다. 검은 근위대의 칼날(Blades of the Blackguard)과 번개 연계를 연구할 때 채택합니다."
        },
        {
          title: "눈 덮인 봉우리의 폭풍(Tempest of the Snowy Peaks)",
          badge: "냉기/동결",
          recommended: false,
          desc: "냉기 기반 무기 투척 및 제어 스킬을 부여합니다. 마라케스 유물과 조합해 냉기·점화 하이브리드를 구성할 때 사용합니다."
        }
      ]
    },
    {
      id: "traditions",
      label: "전투의 전통(Traditions of Combat)",
      options: [
        {
          title: "카루이 유물(Karui Artefacts)",
          badge: "혈마법 추천",
          recommended: true,
          desc: "최대 생명력 +200, 공격이 생명력 소모값의 15%에 해당하는 추가 물리 피해 획득. 혈마법(Blood Magic) + 철퇴 강타 빌드와 최상의 화력·생존 시너지를 냅니다."
        },
        {
          title: "바알 유물(Vaal Artefacts)",
          badge: "거인의 피 편의",
          recommended: false,
          desc: "무예 무기 능력치 요구 조건 30% 감소, 화염 피해 기반 생명력 흡수, 출혈 악화 확률 10%. 거인의 피(Giant's Blood) 힘 요구치를 획기적으로 낮출 때 유용합니다."
        },
        {
          title: "마라케스의 유물(Maraketh Artefacts)",
          badge: "힘 스태킹",
          recommended: false,
          desc: "힘(Strength) 15% 증가 및 모래 원반/냉기 점화 연계 보너스 제공. 힘 스태킹이나 사구의 모래(Sand of the Dunes) 변형 빌드에 적합합니다."
        }
      ]
    },
    {
      id: "defense",
      label: "방어 양식(Defensive Style)",
      options: [
        {
          title: "절제(Restraint)",
          badge: "엔드게임 추천",
          recommended: true,
          desc: "격노(Rage) 하나당 명중 생명력 상실량의 0.5%(최대 50%)를 예방하고 4초에 걸쳐 분산 상실합니다. 광폭(Berserk)과 함께 쓰면 즉사 방지 능력이 탁월합니다."
        },
        {
          title: "풍요(Abundance)",
          badge: "지속 전투",
          recommended: false,
          desc: "생명력 흡수가 최대 생명력을 초과해 넘칠 수 있습니다(오버리치). 타수가 많고 물리 흡수 세팅이 잘 갖춰진 맵핑 위주 플레이에 쾌적합니다."
        },
        {
          title: "유인과 반격(Bait and Switch)",
          badge: "튕겨내기",
          recommended: false,
          desc: "최근 4초 내 튕겨내지(Deflect) 않았다면 명중을 튕겨내고 격분 충전을 얻습니다. 민첩/회피 혼합 세팅에 어울립니다."
        }
      ]
    }
  ],

  gear: [
    {
      slot: "양손 철퇴(Two Hand Mace)",
      base: "주력 무기",
      category: "weapon",
      affixes: [
        { tier: 1, text: "물리 피해 증가(% Increased Physical Damage) + 플랫 물리 피해" },
        { tier: 1, text: "근접 스킬 레벨 +(Level of all Melee Skills) · 공격 속도" },
        { tier: 2, text: "힘(Strength) 또는 능력치 요구치 감소(거인의 피 대비)" },
        { tier: 3, text: "치명타 피해 보너스(방어구 파괴 산산조각 연계 시)" }
      ]
    },
    {
      slot: "방패(Shield)",
      base: "대형 방패(Tower Shield)",
      category: "weapon",
      affixes: [
        { tier: 1, text: "높은 방어도(Armour) + 막기 확률(Block Chance)" },
        { tier: 1, text: "최대 생명력(Maximum Life) + 원소 저항" },
        { tier: 2, text: "물리 피해 감소(Additional Physical Damage Reduction)" }
      ]
    },
    {
      slot: "갑옷(Body Armour)",
      base: "방어도 기반(Armour)",
      category: "armour",
      affixes: [
        { tier: 1, text: "높은 방어도(Armour) + 최대 생명력(Maximum Life)" },
        { tier: 1, text: "정신력(Spirit) +30~50 (오라 3~4개 유지 핵심)" },
        { tier: 2, text: "원소 저항 / 카오스 저항 / 힘(Strength)" }
      ]
    },
    {
      slot: "투구(Helmet)",
      base: "방어도 기반(Armour)",
      category: "armour",
      affixes: [
        { tier: 1, text: "최대 생명력(Maximum Life) + 부족한 원소 저항" },
        { tier: 2, text: "정확도 평점(Accuracy Rating) · 힘(Strength)" },
        { tier: 3, text: "방어도(Armour) + 카오스 저항" }
      ]
    },
    {
      slot: "장갑(Gloves)",
      base: "방어도 기반(Armour)",
      category: "armour",
      affixes: [
        { tier: 1, text: "공격에 플랫 물리 피해 추가 + 공격 속도(Attack Speed)" },
        { tier: 1, text: "근접 스킬 레벨 +2 (엔드게임 핵심 딜 옵션)" },
        { tier: 2, text: "물리 공격 피해의 생명력/마나 흡수(Leech)" }
      ]
    },
    {
      slot: "장화(Boots)",
      base: "방어도 기반(Armour)",
      category: "armour",
      affixes: [
        { tier: 1, text: "이동 속도(Movement Speed) 25~35%" },
        { tier: 1, text: "최대 생명력(Maximum Life) + 이중 원소 저항" },
        { tier: 2, text: "힘(Strength) 또는 카오스 저항" }
      ]
    },
    {
      slot: "목걸이(Amulet)",
      base: "힘 · 정신력 기반",
      category: "accessory",
      affixes: [
        { tier: 1, text: "근접 스킬 레벨 +(Level of all Melee Skills) + 정신력(Spirit)" },
        { tier: 1, text: "최대 생명력 + 힘(Strength) / 모든 능력치" },
        { tier: 2, text: "성유(Anoint): 대지 분쇄(Split the Earth) 또는 두개골 타쇄자(Skullcrusher)" }
      ]
    },
    {
      slot: "반지 · 허리띠(Ring & Belt)",
      base: "무거운 허리띠 · 균열 반지",
      category: "accessory",
      affixes: [
        { tier: 1, text: "공격에 플랫 물리 피해 추가 + 원소/카오스 저항 상한 맞춤" },
        { tier: 1, text: "최대 생명력 + 힘(Strength)" },
        { tier: 2, text: "마나/생명력 흡수(Leech) 및 호신부(Charm) 슬롯" }
      ]
    },
    {
      slot: "주얼(Jewel)",
      base: "루비(Ruby)",
      category: "accessory",
      affixes: [
        { tier: 1, text: "강타 스킬 피해 / 철퇴 피해 / 여진(Aftershock) 확률" },
        { tier: 2, text: "명중 시 격노(Rage on Hit) · 최대 격노 + (절제 시너지)" },
        { tier: 3, text: "기절 축적(Stun Buildup) · 방어구 파괴 증가" }
      ]
    }
  ],

  glossary: [
    { cat: "ascendancy", catLabel: "전직 노드", ko: "마스터 앳 암즈", en: "Master at Arms", desc: "듀얼리스트(Duelist)의 전직 클래스. 3무기 세트와 다양한 무술 기술을 결합해 운용합니다." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "다재다능한 대가", en: "Manifold Master", desc: "3번째 무기 세트 해금, 패시브 6점→무기 세트 포인트 전환, 무술 무기 능력치 요구치 20% 감소." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "성장기", en: "Formative Years", desc: "전투 배경 스타일(검은 근위대 훈련 / 빈민가의 교활함 / 구덩이 투사) 중 하나를 선택." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "검은 근위대의 칼날", en: "Blades of the Blackguard", desc: "검은 근위대 훈련(Blackguard Training) 부여 스킬. 강타 범위 내 묻힌 칼날을 최대 5개 발동." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "사구의 모래", en: "Sand of the Dunes", desc: "빈민가의 교활함(Slumborn Cunning) 부여 스킬. 강력 기절 시 확장되는 모래 원반 발동." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "투기장의 피", en: "Blood of the Arena", desc: "구덩이 투사(Pit Fighter) 부여 스킬. 출혈(Blood Loss) 기반 생명력 흡수." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "전쟁의 교훈", en: "Lessons in War", desc: "원소 무기 투척 스킬(녹아내린 신의 용광로 등) 3종 중 하나를 선택해 습득." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "녹아내린 신의 용광로", en: "Forge of the Molten One", desc: "전쟁의 교훈 화염 선택지. 화염 무기를 던져 지면에 박고 추가 화염 연계를 유발." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "전투의 전통", en: "Traditions of Combat", desc: "카루이/바알/마라케스 유물 중 하나를 선택해 생명력·물리 피해·요구치 감소 등 획득." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "절제", en: "Restraint", desc: "격노(Rage) 수치를 활용해 명중 생명력 상실의 최대 50%를 4초에 걸쳐 분산." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "풍요", en: "Abundance", desc: "생명력 흡수가 최대 생명력을 초과해 넘칠 수 있도록 허용." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "유인과 반격", en: "Bait and Switch", desc: "최근 4초 내 튕겨내지 않았다면 명중을 튕겨내고 격분 충전을 부여." },

    { cat: "skill", catLabel: "스킬 젬", ko: "산산조각", en: "Sunder", desc: "본 빌드의 메인 주력 철퇴 강타 스킬. 전방에 균열 파동을 일으켜 광역 충격파를 발생." },
    { cat: "skill", catLabel: "스킬 젬", ko: "대장간 망치", en: "Forge Hammer", desc: "화염 망치를 지면에 박아 넣은 뒤 함성으로 용암 균열을 폭발시키는 보스 핵심 스킬." },
    { cat: "skill", catLabel: "스킬 젬", ko: "신들의 망치", en: "Hammer of the Gods", desc: "강력 기절(Heavy Stun)로 영광(Glory)을 쌓아 하늘에서 거대한 망치를 낙하시키는 극딜기." },
    { cat: "skill", catLabel: "스킬 젬", ko: "몰려오는 강타", en: "Rolling Slam", desc: "액트 1~2 초반 주력 스킬. 전진하며 2연속 강타로 적의 기절 게이지를 빠르게 누적." },
    { cat: "skill", catLabel: "스킬 젬", ko: "뼈 박살", en: "Boneshatter", desc: "기절 준비(Primed for Stun) 상태의 적을 타격해 강력한 광역 충격파를 발생." },
    { cat: "skill", catLabel: "스킬 젬", ko: "방어구 파괴자", en: "Armour Breaker", desc: "적의 방어구를 빠르게 완전히 파괴해 산산조각(Sunder) 및 주운 판금 시너지를 발동." },
    { cat: "skill", catLabel: "스킬 젬", ko: "지진 함성", en: "Seismic Cry", desc: "주변 적을 도발하고 다음 강타 공격을 강화해 추가 여진(Aftershock)을 발생시키는 핵심 함성." },
    { cat: "skill", catLabel: "스킬 젬", ko: "지옥불 함성", en: "Infernal Cry", desc: "다음 공격에 화염 피해를 부여하고 함성 범위 내 적 처치 시 화염 폭발을 유발." },
    { cat: "skill", catLabel: "스킬 젬", ko: "도약 강타", en: "Leap Slam", desc: "철퇴 기반 이동기 겸 기절 유발 진입 스킬." },

    { cat: "support", catLabel: "보조 젬", ko: "빠른 공격 I", en: "Rapid Attacks I", desc: "1등급 보조 젬. 보조 대상 공격 스킬의 공격 속도를 높여 초반 철퇴 선딜레이를 완화." },
    { cat: "support", catLabel: "보조 젬", ko: "격노 I", en: "Rage I", desc: "1등급 보조 젬. 근접 명중 시 격노(Rage)를 획득해 보스전 화력을 빠르게 끌어올림." },
    { cat: "support", catLabel: "보조 젬", ko: "기절 I", en: "Stun I", desc: "2등급 보조 젬. 기절 축적량을 증폭시켜 몰려오는 강타 → 뼈 박살 연계를 안정화." },
    { cat: "support", catLabel: "보조 젬", ko: "전쟁의 주먹", en: "Fist of War", desc: "일정 주기마다 강타 스킬에 선대의 힘 증폭(Ancestrally Boosted)을 부여해 피해와 범위 대폭 증가." },
    { cat: "support", catLabel: "보조 젬", ko: "여진", en: "Aftershock", desc: "직접 사용하는 강타 스킬에 추가 여진(Aftershock) 폭발 확률을 부여." },
    { cat: "support", catLabel: "보조 젬", ko: "격변", en: "Upheaval", desc: "산산조각(Sunder) 같은 균열 생성 스킬에 추가 균열 갈래를 생성해 맵핑 범위 확대." },
    { cat: "support", catLabel: "보조 젬", ko: "묵직한 휘두르기", en: "Heavy Swing", desc: "공격 속도가 소폭 감소하는 대신 근접 물리 피해를 크게 증폭." },
    { cat: "support", catLabel: "보조 젬", ko: "포악함", en: "Brutality", desc: "원소/카오스 피해를 포기하는 대신 순수 물리 피해를 강력하게 증폭." },
    { cat: "support", catLabel: "보조 젬", ko: "충돌 충격파", en: "Impact Shockwave", desc: "근접 타격으로 적을 강력 기절시킬 때 주변에 추가 여진 충격파 발생." },
    { cat: "support", catLabel: "보조 젬", ko: "범위 확대", en: "Magnified Area", desc: "보조 대상 스킬의 효과 범위(AoE)를 증가시켜 맵핑 편의성 강화." },
    { cat: "support", catLabel: "보조 젬", ko: "범위 집중", en: "Concentrated Area", desc: "효과 범위가 줄어드는 대신 보스전 단일 화력을 크게 증폭." },
    { cat: "support", catLabel: "보조 젬", ko: "근접 전투", en: "Close Combat", desc: "적과 가까운 거리에서 타격할수록 공격 피해가 증폭." },

    { cat: "spirit", catLabel: "정신력 젬", ko: "재의 전령", en: "Herald of Ash", desc: "정신력 30 점유. 과잉살상 피해로 적 처치 시 주변 적을 점화하는 화염 폭발 발생." },
    { cat: "spirit", catLabel: "정신력 젬", ko: "주운 판금", en: "Scavenged Plating", desc: "정신력 30 점유. 적의 방어구를 완전히 파괴할 때마다 방어도 증폭 및 가시 중첩 획득." },
    { cat: "spirit", catLabel: "정신력 젬", ko: "압도적인 존재감", en: "Overwhelming Presence", desc: "정신력 30 점유. 주변 적의 기절 및 상태 이상 문턱값을 낮춰 기절 유발을 용이하게 함." },
    { cat: "spirit", catLabel: "정신력 젬", ko: "광폭", en: "Berserk", desc: "정신력 30 점유. 활성화 동안 격노(Rage) 효과를 대폭 강화." },
    { cat: "spirit", catLabel: "정신력 젬", ko: "긴요한 시기", en: "Time of Need", desc: "정신력 30 점유. 주기적으로 생명력을 회복하고 저주 및 원소 상태 이상을 자동 제거." },

    { cat: "notable", catLabel: "주요 패시브", ko: "박살", en: "Smash", desc: "근접 피해 20% 증가, 강력 기절 상태의 적에게 주는 근접 피해 40% 증가." },
    { cat: "notable", catLabel: "주요 패시브", ko: "집요", en: "Relentless", desc: "방어도 15% 증가, 1초마다 생명력의 0.5% 재생, 힘 +10." },
    { cat: "notable", catLabel: "주요 패시브", ko: "타쇄하는 평결", en: "Crushing Verdict", desc: "공격 속도 5% 감소, 기절 축적 30% 증가, 공격 피해 50% 증가." },
    { cat: "notable", catLabel: "주요 패시브", ko: "반향하는 충격", en: "Reverberating Impact", desc: "파괴되는 방어구 25% 증가, 공격 효과 범위 12% 증가." },
    { cat: "notable", catLabel: "주요 패시브", ko: "대지 분쇄", en: "Split the Earth", desc: "직접 사용하는 철퇴 강타 스킬이 20%의 초과 확률로 여진 유발 (성유: 고립·집착·혐오)." },
    { cat: "notable", catLabel: "주요 패시브", ko: "두개골 타쇄자", en: "Skullcrusher", desc: "강력 기절 상태의 적에게 철퇴로 주는 피해 20% 증폭 (성유: 진노·고립·진노)." },
    { cat: "notable", catLabel: "주요 패시브", ko: "격파의 일격", en: "Shattering Blow", desc: "강력 기절 상태의 적에게 주는 근접 피해 50% 증가." },
    { cat: "notable", catLabel: "주요 패시브", ko: "거대함", en: "Titanic", desc: "기절 축적 30% 증가, 기절 한계치 30% 증가, 힘 5% 증가." },
    { cat: "notable", catLabel: "주요 패시브", ko: "꾸짖는 자", en: "Admonisher", desc: "함성 속도 25% 증가, 함성 재사용 대기시간 회복 속도 25% 증가." },
    { cat: "notable", catLabel: "주요 패시브", ko: "귀를 찢는 함성", en: "Deafening Cries", desc: "함성 재사용 대기시간 회복 속도 25% 증가, 최근 4초 내 함성 횟수당 피해 8% 증가." },
    { cat: "notable", catLabel: "주요 패시브", ko: "증대자", en: "Escalation", desc: "함성 속도 25% 증가, 최근 4초 내 서로 다른 함성 하나당 피해 20% 증가." },
    { cat: "notable", catLabel: "주요 패시브", ko: "근력", en: "Beef", desc: "힘 +25. 상위 철퇴 및 거인의 피 능력치 요구치 확보용." },

    { cat: "keystone", catLabel: "핵심 패시브", ko: "거인의 피", en: "Giant's Blood", desc: "양손 도끼/철퇴/검을 한 손에 장착 가능(무기 능력치 요구치 3배, 힘 기본 생명력 절반)." },
    { cat: "keystone", catLabel: "핵심 패시브", ko: "혈마법", en: "Blood Magic", desc: "마나를 제거하고 모든 스킬 비용을 생명력으로 소모. 카루이 유물과 강력한 시너지." },
    { cat: "keystone", catLabel: "핵심 패시브", ko: "확고한 기술", en: "Resolute Technique", desc: "정확도 평점이 2배로 증가하지만 치명타를 입히지 않음(초반 명중 보완용, 산산조각 치명타 전환 시 해제)." }
  ]
};
