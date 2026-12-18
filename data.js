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

  passiveRoutes: [
    {
      id: "pr-1",
      tabLabel: "공용 본줄기",
      title: "POB 2d5c5 · 공용 본줄기 (1→6 순서)",
      points: "POB 2d5c5",
      image: "./assets/passive-stage-1.svg",
      caption: "POB 2d5c5(일반 노드 160개 · 전직 10개)에서 공용 노드를 PoE2DB 1.0 좌표에 그대로 표시했습니다. 번호 1→6 순서로 따라가고, 전체 배치는 아래 구간별 공략의 패시브 목록이나 POB를 보세요.",
      nodes: [
        {
          seq: "1",
          color: "lavender",
          name: "무정 · 튕겨 쏘기 · 전투의 무아지경",
          setTag: "초반 진출 (d=5~24)",
          effect: "듀얼리스트 시작점에서 출발해 전투의 무아지경(격노 최대치 +8) 방향으로 진출합니다."
        },
        {
          seq: "2",
          color: "lavender",
          name: "무거운 무기 · 굳센 피",
          setTag: "근접·흡수 (d=14~16)",
          effect: "무거운 무기(근접 피해 +15%)와 굳센 피(생명력 흡수량 +15%)로 중반 유지력과 근접 화력을 확보합니다."
        },
        {
          seq: "3",
          color: "peach",
          name: "타쇄하는 평결(Crushing Verdict)",
          setTag: "강타·기절 (d=32)",
          effect: "공격 피해 +50%, 기절 축적 +30%(공격 속도 -5%). 철퇴 강타와 기절 축적의 핵심 노드."
        },
        {
          seq: "4",
          color: "sage",
          name: "대지 분쇄 · 인도받는 손 · 갈라지는 대지",
          setTag: "여진·균열 핵심 (d=30~36)",
          effect: "대지 분쇄(철퇴 강타 여진 +20%), 인도받는 손(희귀/고유 기절 후 다음 공격 선대 증폭), 전해지는 전승(선대 증폭 범위 +30%), 갈라지는 대지(20% 초과 확률로 균열 1개 추가 생성)."
        },
        {
          seq: "5",
          color: "lavender",
          name: "응혈(생명력 +3%) & 주얼 소켓 2개",
          setTag: "생존·주얼",
          effect: "최대 생명력과 루비 주얼 소켓 2개(26725, 55190)를 확보합니다."
        },
        {
          seq: "6",
          color: "rose",
          name: "거인의 피(Giant's Blood)",
          setTag: "엔드게임 키스톤",
          effect: "양손 철퇴를 한 손에 장착합니다. 2d5c5에는 거인의 피만 있고, 혈마법(Blood Magic)은 다음 단계 POB 2daa9부터 찍습니다."
        }
      ]
    },
    {
      id: "pr-2",
      tabLabel: "무기 세트 I",
      title: "투별 실제 POB · 무기 세트 I (철퇴 강타 · 기절)",
      points: "POB 2d5c5",
      image: "./assets/passive-stage-2.svg",
      caption: "산산조각(Sunder)과 대장간 망치(Forge Hammer) 주력 공격 시 자동 전환되는 무기 세트 I입니다. 무료 숙련: 무기 숙련: 심사숙고(Consideration).",
      nodes: [
        {
          seq: "1",
          color: "peach",
          name: "초대형 무기 · 파괴",
          setTag: "무기 세트 I",
          effect: "양손 철퇴 공격 화력과 방어구 파괴/기절 시너지를 강화합니다."
        },
        {
          seq: "2",
          color: "peach",
          name: "압도 · 완고 · 눈 속의 모래",
          setTag: "무기 세트 I",
          effect: "강타 피해와 기절 축적, 근접 전투 안정성을 함께 끌어올립니다."
        },
        {
          seq: "3",
          color: "peach",
          name: "두개골 타쇄자(Skullcrusher)",
          setTag: "무기 세트 I · 핵심",
          effect: "강력 기절 상태의 적에게 철퇴로 주는 피해 20% 증폭(More)."
        },
        {
          seq: "4",
          color: "peach",
          name: "대규모 발작 · 파멸",
          setTag: "무기 세트 I",
          effect: "강타 및 균열 폭발 범위와 치명적인 마무리 화력을 보강합니다."
        }
      ]
    },
    {
      id: "pr-3",
      tabLabel: "무기 세트 II",
      title: "투별 실제 POB · 무기 세트 II (함성 전용 스왑)",
      points: "POB 2d5c5",
      image: "./assets/passive-stage-3.svg",
      caption: "지옥불 함성(Infernal Cry)과 위협 함성 시전 시 자동 전환되는 함성 전용 세트 II입니다. 무료 숙련: 무기 숙련: 파탄(Ruin).",
      nodes: [
        {
          seq: "1",
          color: "sage",
          name: "꾸짖는 자(Admonisher) · 다급한 부름",
          setTag: "무기 세트 II",
          effect: "함성 시전 속도와 함성 재사용 대기시간 회복 속도를 대폭 단축합니다."
        },
        {
          seq: "2",
          color: "sage",
          name: "증대자(Escalation) · 불협화음",
          setTag: "무기 세트 II",
          effect: "최근 4초 내 사용한 서로 다른 함성당 피해 +20% 및 함성 강화 효율 증폭."
        },
        {
          seq: "3",
          color: "sage",
          name: "포효하는 함성 · 발전하는 고함",
          setTag: "무기 세트 II",
          effect: "함성 효과 범위와 강화된 공격 피해 배율을 극대화합니다."
        },
        {
          seq: "4",
          color: "sage",
          name: "격려의 목소리 · 물려받은 힘 · 전투를 위하여 · 허세",
          setTag: "무기 세트 II",
          effect: "함성 사용 시 추가 버프와 강화 횟수·생존력을 동시에 챙깁니다."
        }
      ]
    },
    {
      id: "pr-4",
      tabLabel: "무기 세트 III",
      title: "투별 실제 POB · 무기 세트 III (화염 · 선대 · 방패)",
      points: "POB 2d5c5",
      image: "./assets/passive-stage-4.svg",
      caption: "12/15 패치로 버그가 수정되어 정상 작동하는 무기 세트 III입니다. 무료 숙련: 무기 숙련: 정밀 조준(Pinpoint).",
      nodes: [
        {
          seq: "1",
          color: "rose",
          name: "선대의 막기 · 선대의 책략",
          setTag: "무기 세트 III",
          effect: "방패 막기 및 충격파 토템/선대 연계 효율을 강화합니다."
        },
        {
          seq: "2",
          color: "rose",
          name: "나마후의 작열 · 타호아의 경작",
          setTag: "무기 세트 III",
          effect: "화염 피해 및 지면/강타 화염 시너지를 끌어올립니다."
        },
        {
          seq: "3",
          color: "rose",
          name: "키타바의 탐식 · 히네코라의 보호",
          setTag: "무기 세트 III",
          effect: "엔드게임 생명력 회복과 방어 안정성을 크게 보강합니다."
        },
        {
          seq: "4",
          color: "rose",
          name: "라마코의 지점 · 롱고쿠라이의 은총",
          setTag: "무기 세트 III",
          effect: "이동·저항·유틸리티 보너스를 챙겨 15T 보스전 쾌적도를 높입니다."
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
          badge: "혈액상실/흡수",
          recommended: false,
          desc: "스킬 부여: 투기장의 피(Blood of the Arena). 물리 타격 시 혈액상실을 유발하고 그 양에 기반해 생명력을 흡수합니다. 혈액상실 특화 변형 빌드에 활용됩니다."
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
          desc: "무예 무기 능력치 요구 조건 30% 감소, 화염 피해 기반 생명력 흡수, 출혈 가중 확률 10%. 거인의 피(Giant's Blood) 힘 요구치를 획기적으로 낮출 때 유용합니다."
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
      label: "방어 방식(Defensive Styles)",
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

  weaponMasteries: [
    {
      name: "무기 숙련: 심사숙고(Weapon Mastery: Consideration)",
      slotBadge: "무기 세트 I 추천",
      pillClass: "pill-lavender",
      recommended: true,
      effects: "막기 확률 +15% · 정신력 10% 증가 · 균열이 100%의 초과 확률로 1회 추가 파생.",
      reason: "산산조각(Sunder) 및 대장간 망치(Forge Hammer)의 균열 파생을 극대화하고, 거인의 피(Giant's Blood) 방패 막기 확률과 정신력 여유까지 챙기는 만능 1순위 숙련입니다."
    },
    {
      name: "무기 숙련: 파탄(Weapon Mastery: Ruin)",
      slotBadge: "무기 세트 II 추천",
      pillClass: "pill-peach",
      recommended: true,
      effects: "타격이 방사 피해를 줌 · 적 처치 시 영광 1 생성 · 함성이 공격 1회 추가로 강화.",
      reason: "지진 함성(Seismic Cry)의 강화 횟수를 +1 늘려 주고, 신들의 망치(Hammer of the Gods)에 필요한 영광(Glory) 수급 속도를 비약적으로 끌어올립니다."
    },
    {
      name: "무기 숙련: 정밀 조준(Weapon Mastery: Pinpoint)",
      slotBadge: "무기 세트 III 추천",
      pillClass: "pill-sage",
      recommended: true,
      effects: "재사용 대기시간 회복 속도 20% 증가 · 점화 지속시간 20% 증폭 · 이동 중 스킬 사용 시 이동 속도 페널티 20% 감폭.",
      reason: "지진 함성(Seismic Cry)·지옥불 함성(Infernal Cry)이 배정된 무기 세트 III에 두면 함성 재사용 대기시간이 20% 단축되어 보스 딜사이클이 매끄러워집니다."
    },
    {
      name: "무기 숙련: 신념(Weapon Mastery: Conviction)",
      slotBadge: "물리 극딜 대안",
      pillClass: "pill-rose",
      recommended: false,
      effects: "명중의 물리 피해에 행운(Lucky) 적용 · 최후의 일격 시 혈액상실의 20% 생명력 흡수 · 최후 타격 2연속 수행 가능.",
      reason: "철퇴처럼 최소~최대 물리 피해 편차가 큰 무기에 행운(두 번 굴려 높은 값 적용)이 들어가면 기대 DPS가 크게 상승합니다. 방패/균열 대신 순수 물리 딜을 원할 때 세트 I/II 대안으로 채택합니다."
    },
    {
      name: "무기 숙련: 적의(Weapon Mastery: Malice)",
      slotBadge: "강화 공격 특화",
      pillClass: "pill-sky",
      recommended: false,
      effects: "강화된 공격 명중이 1번 꿰뚫기(Impale) · 매복 명중 시 피해의 30% 타락한 피 유발 · 어둠 최대치 +5.",
      reason: "함성으로 강화된 공격을 자주 넣는 물리 세팅에서 꿰뚫기 추가 피해를 노릴 때 선택합니다."
    },
    {
      name: "무기 숙련: 결의(Weapon Mastery: Determination)",
      slotBadge: "근접 유틸",
      pillClass: "pill-amber",
      recommended: false,
      effects: "처치 시 접근해 있는 적 위협 · 흘려보내기 디버프 지속시간 +1초 · 6초마다 타격이 흡혈귀의 힘으로 증폭.",
      reason: "근접 위협(Intimidate) 디버프 및 6초 주기 흡혈 버프로 안정적인 근접 유지력을 보강할 때 사용합니다."
    }
  ],

  campaignBonuses: [
    {
      act: "액트 1 영구 보상",
      summary: "정신력 +30 · 냉저 +10% · 포인트 +4",
      items: [
        { tier: 1, tag: "정신력", text: "프레이쏜 '연무 속의 왕' 처치 → 정신력(Spirit) +30 (재의 전령 해금 필수!)" },
        { tier: 1, tag: "저항", text: "클리어펠 '썩은 무리의 베이라' 처치 → 냉기 저항 +10% (1막 보스 필수)" },
        { tier: 2, tag: "생명력", text: "오검 저택 '살아있는 의례 양초 덩어리' 처치 → 최대 생명력 +20" },
        { tier: 2, tag: "포인트", text: "사냥터 '까마귀종'(+2) · 오검 농지 '우나의 류트'(+2) → 패시브 포인트 +4" }
      ]
    },
    {
      act: "액트 2 영구 보상",
      summary: "번저 +10% · 유물 선택 · 포인트 +4",
      items: [
        { tier: 1, tag: "저항", text: "데샤르 첨탑 '가루칸의 자매들' 상호작용 → 번개 저항 +10% (2막 보스 필수)" },
        { tier: 2, tag: "유물", text: "거신의 계곡 성소 유물 배치 → 호신부 재충전 +30% 또는 플라스크 회복량 증가 선택" },
        { tier: 2, tag: "포인트", text: "케스 '여왕 카발라'(+2) · 데샤르 '마지막 편지'(+2) → 패시브 포인트 +4" }
      ]
    },
    {
      act: "액트 3 영구 보상",
      summary: "정신력 +30 · 화저 +10% · 영약 선택",
      items: [
        { tier: 1, tag: "정신력", text: "아자크 습지대 '이그나그두크' 처치 → 정신력(Spirit) +30 (주운 판금 동시 유지!)" },
        { tier: 1, tag: "저항", text: "지콰니의 기계실 '잔류하는 검은턱' → 화염 저항 +10%" },
        { tier: 2, tag: "영약", text: "독액 지하실 영약 선택 → 근접 철퇴 빌드는 '기절 한계치 25% 증가' 또는 '원소 상태이상 한계치 30% 증가' 추천" },
        { tier: 2, tag: "포인트", text: "밀림 유적(+2) · 아고라트 피의 희생 심장(+2) → 패시브 포인트 +4" }
      ]
    },
    {
      act: "액트 4 영구 보상",
      summary: "가르침 선택 · 마나 +5% · 문신 3개 · 포인트 +4",
      items: [
        { tier: 1, tag: "가르침", text: "와카파누 섬 '거대한 백색 괴수' 처치 → 상어 지느러미(Shark Fin)를 응가카누·킹스마치의 카이마나에게 전달 → 카옴의 가르침(Kaom's Lesson: 방어도·회피·에너지 보호막 30% 증가) 또는 라키아타의 가르침(Rakiata's Lesson: 방어도의 15%가 원소 피해에도 적용 · 회피의 12%만큼 튕겨내기 평점 · 에너지 보호막 재충전 시작 12% 가속) 중 하나 선택. 이 빌드는 방어도 중심 근접 철퇴라 방어도를 원소 피해 감소에도 쓰는 라키아타의 가르침을 고르는 편이 낫습니다." },
        { tier: 2, tag: "포인트", text: "여정의 끝 '두려움의 현신 옴니포비아'(+2) · 선조들의 심판 '백색의 야마'(+2) → 패시브 포인트 +4" },
        { tier: 2, tag: "마나", text: "히네코라의 눈 '침묵의 홀'에서 존경 예식 → 최대 마나 +5%" },
        { tier: 2, tag: "문신", text: "망자의 전당 시험 3개 → 나마후의 시험(힘 +5 또는 화염 저항 +5%) · 타살리오의 시험(지능 +5 또는 냉기 저항 +5%) · 타호아의 시험(민첩 +5 또는 번개 저항 +5%) 중 저항 부족분 선택" },
        { tier: 2, tag: "플라스크", text: "버려진 감옥 '정의의 여신' → 플라스크 생명력/마나 회복 +30% 선택(나중에 변경 가능)" }
      ]
    }
  ],

  gear: [
    {
      slot: "양손 철퇴(Two Hand Mace)",
      trade: { category: "weapon.twomace", minPdps: 500 },
      base: "주력 무기",
      category: "weapon",
      affixes: [
        { tier: 1, text: "물리 피해 증가(% Increased Physical Damage) + 플랫 물리 피해" },
        { tier: 1, text: "근접 스킬 레벨 +(Level of all Melee Skills) · 공격 속도" },
        { tier: 2, text: "가성비 고유: 흐림노르의 찬가 참나무 대망치(Hrimnor's Hymn)" },
        { tier: 3, text: "POB 2daa9 고유: 신념의 망치(The Hammer of Faith)" }
      ]
    },
    {
      slot: "방패(Shield)",
      trade: { category: "armour.shield", minAr: 500 },
      base: "대형 방패(Tower Shield)",
      category: "weapon",
      affixes: [
        { tier: 1, text: "높은 방어도(Armour) + 막기 확률(Block Chance)" },
        { tier: 1, text: "최대 생명력(Maximum Life) + 원소 저항" },
        { tier: 2, text: "POB 2daa9 고유: 체르노보그의 기둥(Chernobog's Pillar)" }
      ]
    },
    {
      slot: "갑옷(Body Armour)",
      trade: { category: "armour.chest", minAr: 800, minSpirit: 30 },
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
      trade: { category: "armour.helmet", minAr: 300 },
      base: "방어도 기반(Armour)",
      category: "armour",
      affixes: [
        { tier: 1, text: "최대 생명력(Maximum Life) + 부족한 원소 저항" },
        { tier: 2, text: "정확도 평점(Accuracy Rating) · 힘(Strength)" },
        { tier: 3, text: "POB 2daa9 고유: 깊은 심연(Abyssus)" }
      ]
    },
    {
      slot: "장갑(Gloves)",
      trade: { category: "armour.gloves", minAr: 150 },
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
      trade: { category: "armour.boots", minAr: 150 },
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
      trade: { category: "accessory.amulet", minSpirit: 30 },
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
      trade: { category: "accessory.ring" },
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
      trade: { category: "jewel" },
      base: "루비(Ruby)",
      category: "accessory",
      affixes: [
        { tier: 1, text: "강타 스킬 피해 / 철퇴 피해 / 여진(Aftershock) 확률" },
        { tier: 2, text: "명중 시 격노(Rage on Hit) · 최대 격노 + (절제 시너지)" },
        { tier: 3, text: "기절 축적(Stun Buildup) · 방어구 파괴 증가" }
      ]
    }
  ],

  craft: {
    trades: {
      gloves: {
        category: "armour.gloves",
        rarity: "magic",
        ilvlMax: 35,
        meleeLevel: 1,
        excludeLife: true
      },
      amulet: {
        category: "accessory.amulet",
        rarity: "magic",
        ilvlMax: 35,
        meleeLevel: 1,
        excludeLife: true
      }
    },
    source: {
      video: "https://youtu.be/pqXJktKLwAY",
      videoTitle: "[POE2] 이번 시즌의 국밥 밀리 장갑 만드는 방법!!",
      date: "2026-12-15",
      channel: "투별(Twobyul)",
      note: "영상 길이 11:23. 장갑 부분 0:00~7:07, 목걸이 부분 7:07~11:08."
    },
    title: "국밥 밀리 장갑 제작 (저렴하게 근접 스킬 +2 장갑 만들기)",
    lead: "마법 장갑에 '모든 근접 스킬 젬 레벨 +1'을 띄워 싸게 사고, 재련 작업대에서 등급을 한 번 올려 +2로 만드는 방법입니다. 투별이 12/15 영상에서 소개했습니다. 장갑 하나가 최종적으로 근접 스킬 레벨 +2, 생명력, 공격 속도, 원소 저항 관통을 갖추게 됩니다.",
    why: "재련 작업대에 진홍 가죽(Crimson Leather)으로 징표를 붙이면, 재련 때 그 속성의 등급이 한 칸 오르고 '분열된 속성'으로 고정됩니다. 그래서 낮은 등급의 싼 장갑을 사서 등급을 올리는 쪽이, 처음부터 높은 등급을 사는 것보다 쌉니다.",
    rules: [
      "진홍 가죽으로 붙이는 업그레이드 제련의 징표는 아이템 레벨 35 이하에서만 쓸 수 있습니다. 그래서 검색에서 아이템 레벨을 35로 제한합니다.",
      "진홍 가죽은 1~2장에서만 나옵니다. 미리 몇 개 챙겨 두세요(영상 기준 약 10개 준비).",
      "재련 작업대는 바릭(Varric)의 1장 퀘스트 '피로 벼려지다(Forged in Blood)'를 마치면 클리어펠 야영지에 생깁니다.",
      "분열된 아이템에는 진홍 가죽을 새로 붙일 수 없고, 재련은 아이템당 한 번만 됩니다. 지킬 속성은 전부 징표를 붙인 뒤에 재련하세요.",
      "재련 전에는 징표가 아직 속성을 지켜 주지 않습니다. 이 상태에서 카오스 오브를 돌리면 징표를 붙인 원래 속성이 사라질 수 있다고 투별이 경고합니다. 카오스 오브는 재련 뒤에 쓰세요."
    ],
    materials: [
      { ko: "진홍 가죽", en: "Crimson Leather", use: "방어구·허리띠의 속성 하나에 업그레이드 제련의 징표를 붙입니다. 재련하면 그 속성의 등급이 한 칸 오르고 분열됩니다.", price: "가격 오름차순 검색" },
      { ko: "진홍 은", en: "Crimson Silver", use: "목걸이·반지용. 기능은 진홍 가죽과 같습니다.", price: "가격 오름차순 검색" },
      { ko: "상위 육신의 에센스", en: "Greater Essence of the Body", use: "마법 아이템을 희귀 아이템으로 올리면서 생명력 최대치 +(100~119)를 확정으로 붙입니다. 장갑·장화·목걸이 기준이고, 허리띠·갑옷·투구·방패는 +(120~139)입니다.", price: "가격 오름차순 검색" },
      { ko: "분광 합금", en: "Prismatic Alloy", use: "희귀 아이템의 무작위 속성 하나를 지우고, 장갑에는 '피해가 (9~15)%의 원소 저항 관통' 접두어를 확정으로 붙입니다.", price: "가격 오름차순 검색" },
      { ko: "적응형 합금", en: "Adaptive Alloy", use: "무작위 속성 하나를 지우고, 장갑에는 '룬 수호가 없는 동안 공격 속도 (10~15)% 증가' 접미어를 확정으로 붙입니다.", price: "가격 오름차순 검색" }
    ],
    steps: [
      { title: "장갑 검색", body: "거래소에서 장갑 · 마법 등급 · 아이템 레벨 최대 35 · '모든 근접 스킬 젬 레벨 +1'로 찾습니다. 생명력 최대치가 붙은 장갑은 사지 마세요. 나중에 에센스로 붙일 자리입니다. 아이템 레벨은 22~35가 좋고, 플랫 물리 피해가 붙어 있으면 더 좋습니다." },
      { title: "상위 육신의 에센스 바르기", body: "상위 육신의 에센스를 바르면 마법 장갑이 희귀 장갑이 되고 생명력 최대치가 확정으로 붙습니다." },
      { title: "지킬 속성에 진홍 가죽 바르기", body: "생명력 최대치, 모든 근접 스킬 젬 레벨 +1, 에너지 보호막(있으면)에 진홍 가죽을 발라 징표를 붙입니다." },
      { title: "엑잘티드 오브로 나머지 속성 채우기", body: "엑잘티드 오브로 빈 자리를 채웁니다. 이때 공격 속도처럼 마음에 드는 속성이 나오면 그것도 진홍 가죽으로 징표를 붙입니다." },
      { title: "재련 작업대에서 재련", body: "클리어펠 야영지의 재련 작업대에서 재련하면 징표를 붙인 속성의 등급이 한 칸 오르고 분열됩니다. '모든 근접 스킬 젬 레벨 +1'이 +2가 되는 것이 이 제작의 핵심입니다." },
      { title: "남은 속성 정리", body: "재련 뒤 남은 속성이 마음에 안 들면 카오스 오브로 돌립니다. 이제는 분열된 속성이 고정되어 있어 지워지지 않습니다." },
      { title: "합금으로 접두어 확정", body: "분광 합금을 바르면 무작위 속성 하나가 지워지는 대신 '피해가 (9~15)%의 원소 저항 관통' 접두어가 확정으로 붙습니다. 공격 속도를 아직 못 챙겼다면 적응형 합금으로 '룬 수호가 없는 동안 공격 속도 (10~15)% 증가'를 붙입니다. 어느 쪽이든 무작위 한 속성이 지워지니 먼저 어느 속성을 포기할지 정하세요." },
      { title: "선택: 바알 오브", body: "바알 오브로 한 번 더 건드리면 운이 좋으면 더 강해지고, 운이 나쁘면 그대로 끝납니다. 필수 단계는 아닙니다." }
    ],
    cautions: [
      "일반 '공격 속도 % 증가'와 '룬 수호가 없는 동안 공격 속도 % 증가'는 같은 계열이라 함께 붙지 않습니다. 일반 공격 속도가 이미 있으면 적응형 합금을 써도 바뀌지 않습니다.",
      "적응형 합금은 접미어를 확정으로 붙이므로, 다른 접미어(예: 공격 시 냉기 피해, 정확도) 하나가 지워질 수 있습니다.",
      "가격과 매물 수는 시간에 따라 달라집니다. 검색 결과 수는 링크를 연 시점 기준입니다."
    ],
    amuletNote: "같은 방법을 목걸이에 쓰면 진홍 은(Crimson Silver)을 씁니다. 검색은 목걸이 · 마법 등급 · 아이템 레벨 최대 35 · '모든 근접 스킬 젬 레벨 +1'입니다. 접두어 자리가 비어 있으면 확장의 오브로 한 줄 먼저 붙인 뒤 상위 육신의 에센스를 바릅니다. 목걸이에서는 근접 스킬 레벨, 생명력, 원소 저항처럼 쓸 만한 속성이 나오면 진홍 은으로 징표를 붙이고 재련합니다."
  },

  glossary: [
    { cat: "ascendancy", catLabel: "전직 노드", ko: "마스터 앳 암즈", en: "Master at Arms", desc: "듀얼리스트(Duelist)의 전직 클래스. 3무기 세트와 다양한 무술 기술을 결합해 운용합니다." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "다재다능한 대가", en: "Manifold Master", desc: "3번째 무기 세트 해금, 패시브 6점→무기 세트 포인트 전환, 무술 무기 능력치 요구치 20% 감소." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "성장기", en: "Formative Years", desc: "전투 배경 스타일(검은 근위대 훈련 / 빈민가의 교활함 / 구덩이 투사) 중 하나를 선택." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "검은 근위대의 칼날", en: "Blades of the Blackguard", desc: "검은 근위대 훈련(Blackguard Training) 부여 스킬. 강타 범위 내 묻힌 칼날을 최대 5개 발동." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "사구의 모래", en: "Sand of the Dunes", desc: "빈민가의 교활함(Slumborn Cunning) 부여 스킬. 강력 기절 시 확장되는 모래 원반 발동." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "투기장의 피", en: "Blood of the Arena", desc: "구덩이 투사(Pit Fighter) 부여 스킬. 혈액상실 기반 생명력 흡수." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "전쟁의 교훈", en: "Lessons in War", desc: "원소 무기 투척 스킬(녹아내린 신의 용광로 등) 3종 중 하나를 선택해 습득." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "녹아내린 신의 용광로", en: "Forge of the Molten One", desc: "전쟁의 교훈 화염 선택지. 화염 무기를 던져 지면에 박고 추가 화염 연계를 유발." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "전투의 전통", en: "Traditions of Combat", desc: "카루이/바알/마라케스 유물 중 하나를 선택해 생명력·물리 피해·요구치 감소 등 획득." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "절제", en: "Restraint", desc: "격노(Rage) 수치를 활용해 명중 생명력 상실의 최대 50%를 4초에 걸쳐 분산." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "풍요", en: "Abundance", desc: "생명력 흡수가 최대 생명력을 초과해 넘칠 수 있도록 허용." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "유인과 반격", en: "Bait and Switch", desc: "최근 4초 내 튕겨내지 않았다면 명중을 튕겨내고 격분 충전을 부여." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "무기 숙련: 심사숙고", en: "Weapon Mastery: Consideration", desc: "막기 확률 +15%, 정신력 10% 증가, 균열 100% 초과 확률로 1회 추가 파생." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "무기 숙련: 파탄", en: "Weapon Mastery: Ruin", desc: "타격 방사 피해, 적 처치 시 영광 1 생성, 함성이 공격 1회 추가로 강화." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "무기 숙련: 정밀 조준", en: "Weapon Mastery: Pinpoint", desc: "재사용 대기시간 회복 속도 20% 증가, 점화 지속시간 20% 증폭, 이동 중 스킬 이속 페널티 20% 감폭." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "무기 숙련: 신념", en: "Weapon Mastery: Conviction", desc: "명중의 물리 피해에 행운(Lucky) 적용, 최후의 일격 시 혈액상실 20% 생명력 흡수." },

    { cat: "craft", catLabel: "제작 재료", ko: "진홍 가죽", en: "Crimson Leather", desc: "방어구·허리띠의 속성 하나에 업그레이드 제련의 징표를 붙입니다. 재련 작업대에서 재련하면 그 속성의 등급이 한 칸 오르고 분열됩니다. 1~2장에서만 나오고 아이템 레벨 35 이하에만 씁니다." },
    { cat: "craft", catLabel: "제작 재료", ko: "진홍 은", en: "Crimson Silver", desc: "목걸이·반지용 업그레이드 제련의 징표를 붙입니다. 기능은 진홍 가죽과 같습니다." },
    { cat: "craft", catLabel: "제작 재료", ko: "분광 합금", en: "Prismatic Alloy", desc: "희귀 아이템의 무작위 속성 하나를 지우고 장갑에는 '피해가 (9~15)%의 원소 저항 관통' 접두어를 확정으로 붙입니다." },
    { cat: "craft", catLabel: "제작 재료", ko: "적응형 합금", en: "Adaptive Alloy", desc: "희귀 아이템의 무작위 속성 하나를 지우고 장갑에는 '룬 수호가 없는 동안 공격 속도 (10~15)% 증가' 접미어를 확정으로 붙입니다." },
    { cat: "craft", catLabel: "제작 재료", ko: "상위 육신의 에센스", en: "Greater Essence of the Body", desc: "마법 아이템을 희귀 아이템으로 올리고 생명력 최대치를 확정으로 붙입니다. 장갑·장화·목걸이는 +(100~119), 허리띠·갑옷·투구·방패는 +(120~139)." },
    { cat: "craft", catLabel: "제작 재료", ko: "재련 작업대", en: "Reforging Bench", desc: "바릭의 1장 퀘스트 '피로 벼려지다(Forged in Blood)' 보상. 업그레이드 제련의 징표를 붙인 속성의 등급을 올리고 분열된 속성으로 고정합니다. 아이템당 한 번만 재련할 수 있습니다." },
    { cat: "craft", catLabel: "제작 재료", ko: "분열된 속성", en: "Fractured", desc: "고정된 속성. 카오스 오브 등 다른 제작으로 바뀌지 않습니다." },
    { cat: "craft", catLabel: "제작 재료", ko: "룬 수호", en: "Runic Ward", desc: "장비에 룬을 박아 얻는 보호막. '룬 수호가 없는 동안' 조건의 속성이 있습니다." },

    { cat: "skill", catLabel: "스킬 젬", ko: "산산조각", en: "Sunder", desc: "본 빌드의 메인 주력 철퇴 강타 스킬. 전방에 균열 파동을 일으켜 광역 충격파를 발생." },
    { cat: "skill", catLabel: "스킬 젬", ko: "대장간 망치", en: "Forge Hammer", desc: "화염 망치를 지면에 박아 넣은 뒤 함성으로 용암 균열을 폭발시키는 보스 스킬(12/15 너프 시 지면 분쇄 대체 가능)." },
    { cat: "skill", catLabel: "스킬 젬", ko: "지면 분쇄", en: "Earthshatter", desc: "Lv.22+(7레벨 젬). 지면에 가시를 솟아오르게 한 뒤 함성으로 폭발시키는 12/15 대장간 망치 대체 주력 스킬." },
    { cat: "skill", catLabel: "스킬 젬", ko: "선대의 함성", en: "Ancestral Cry", desc: "Lv.52+(13레벨 젬). 12/15 투별 대체 세팅에서 노출의 함성·지속시간 연장 II와 연계하는 화염 강화 함성." },
    { cat: "skill", catLabel: "스킬 젬", ko: "신들의 망치", en: "Hammer of the Gods", desc: "강력 기절(Heavy Stun)로 영광(Glory)을 쌓아 하늘에서 거대한 망치를 낙하시키는 극딜기." },
    { cat: "skill", catLabel: "스킬 젬", ko: "몰려오는 강타", en: "Rolling Slam", desc: "액트 1~2 초반 주력 스킬. 전진하며 2연속 강타로 적의 기절 게이지를 빠르게 누적." },
    { cat: "skill", catLabel: "스킬 젬", ko: "뼈 박살", en: "Boneshatter", desc: "기절 준비 완료(Primed for Stun) 상태의 적을 타격해 강력한 광역 충격파를 발생." },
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
