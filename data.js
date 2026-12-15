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
      levelRange: "Lv. 1 – 13 · 액트 1 전체",
      title: "액트 1 스타터 · 1등급 보조 젬 풀세팅",
      summary:
        "Lv.1 시작부터 액트 1 최종 보스까지 생략 없이 쓰는 구간입니다. 듀얼리스트(Duelist)로 미가공 스킬 젬을 깎을 때 좌측 무기 탭에서 '철퇴(Mace)'를 선택하고, 보조 젬 창 하단 '추천 젬만 보기'를 해제하세요.",
      targets: [
        { label: "스킬·보조 젬", value: "1~4레벨 스킬 / 1등급 보조" },
        { label: "정신력(Spirit)", value: "30 (액트 1 왕의 안개)" },
        { label: "핵심 저항", value: "냉기 저항 30~50% (1막 보스)" },
        { label: "무기 교체", value: "물리 피해 높은 양손 철퇴" }
      ],
      gemSetups: [
        {
          role: "Lv.1+ · 맵핑 기절 유발 (강타 · 1등급 보조 젬)",
          gems: [
            { name: "몰려오는 강타(Rolling Slam)", type: "str", main: true },
            { name: "포악함 I(Brutality I)", type: "str" },
            { name: "전쟁의 주먹 I(Fist of War I)", type: "str" }
          ],
          note: "미가공 스킬 젬 1레벨로 습득. 강타(Slam) 스킬이므로 타격 전용인 충돌 충격파는 장착 불가입니다. 1타로 기절 게이지를 채우는 주력 시동기입니다."
        },
        {
          role: "Lv.1+ · 기절 마무리 광역 폭발 (근접 타격 · 1등급 보조 젬)",
          gems: [
            { name: "뼈 박살(Boneshatter)", type: "str", main: true },
            { name: "충돌 충격파(Impact Shockwave)", type: "str" },
            { name: "처형 I(Execute I)", type: "str" }
          ],
          note: "근접 타격(Strike) 스킬이라 충돌 충격파(Impact Shockwave)가 정상 장착됩니다. 적 머리 위 기절 준비 표시가 뜨면 즉시 눌러 무리를 한 번에 정리합니다."
        },
        {
          role: "Lv.1+ · 보스 평타 & 격노 수급 (무기 기본 스킬)",
          gems: [
            { name: "철퇴 타격(Mace Strike)", type: "str", main: true },
            { name: "빠른 공격 I(Rapid Attacks I)", type: "dex" },
            { name: "격노 I(Rage I)", type: "str" }
          ],
          note: "철퇴 장착 시 무료 제공(마나 소모 0). 보스전에서 격노(Rage)를 빠르게 쌓고 마나 물약을 아끼는 용도입니다."
        },
        {
          role: "Lv.6+ · 방어구 파괴 (3레벨 스킬 젬 · 1등급 보조 젬)",
          gems: [
            { name: "방어구 파괴자(Armour Breaker)", type: "str", main: true },
            { name: "방어구 철거자 I(Armour Demolisher I)", type: "str" },
            { name: "방어구 폭발(Armour Explosion)", type: "str" }
          ],
          note: "Lv.6에 3레벨 미가공 스킬 젬이 나오면 즉시 습득합니다. 보스 방어구를 완전히 파괴해 물리 피해를 크게 끌어올립니다."
        },
        {
          role: "Lv.6+ · 보스 화염 함성 (3레벨 스킬 젬)",
          gems: [
            { name: "지옥불 함성(Infernal Cry)", type: "str", main: true },
            { name: "지속시간 연장 I(Prolonged Duration I)", type: "str" }
          ],
          note: "보스나 희귀 몹 앞에서 먼저 외쳐 다음 강타에 화염 추가 피해와 처치 시 폭발을 부여합니다."
        },
        {
          role: "Lv.10+ · 정신력 버프 (4레벨 정신력 젬 · 정신력 30)",
          standalone: true,
          gems: [
            { name: "재의 전령(Herald of Ash) [맵핑 추천 · 30]", type: "spirit", main: true },
            { name: "주운 판금(Scavenged Plating) [생존 택1 · 30]", type: "spirit", main: true }
          ],
          note: "액트 1 왕의 안개 퀘스트로 정신력 30을 얻습니다. 기본은 재의 전령(Herald of Ash)을 켜고, 1막 보스가 아프면 방어구 파괴자와 함께 주운 판금(Scavenged Plating)으로 스왑하세요."
        }
      ],
      rotation: [
        "잡몹 팩: 몰려오는 강타(Rolling Slam) 1타로 기절 준비 상태를 만든 뒤, 2타 대신 뼈 박살(Boneshatter)로 충격파 연쇄 폭발.",
        "보스전: 방어구 파괴자(Armour Breaker)로 방어구 완전 파괴 → 지옥불 함성(Infernal Cry) → 철퇴 타격(Mace Strike)으로 격노 누적 후 몰려오는 강타(Rolling Slam) 2타까지 적중.",
        "위험 패턴 회피: 몰려오는 강타(Rolling Slam) 1타 직후 회피 구르기로 후딜레이를 끊고 옆으로 빠집니다."
      ],
      passiveFocus: [
        "듀얼리스트(Duelist) 시작점에서 좌측 힘/철퇴 구역(워리어 방향)으로 이동",
        "1순위: 박살(Smash) — 근접 피해 +20%, 강력 기절 적 대상 근접 피해 +40%",
        "2순위: 집요(Relentless) — 방어도 +15%, 초당 생명력 재생 0.5%, 힘 +10"
      ],
      stageGear: [
              {
                      "slot": "양손 철퇴(Two Hand Mace) · Lv.1–13",
                      "desc": "상점(벤더) 갱신마다 물리 피해 증가(%) 또는 플랫 물리 피해가 붙은 양손 철퇴로 교체. 거래소 검색 시 1~2엑잘 이하 초반 고DPS 철퇴 확보.",
                      "tradeLabel": "초반 양손 철퇴 검색",
                      "trade": {
                              "category": "weapon.twomace",
                              "maxLvl": 13,
                              "minPdps": 35
                      }
              },
              {
                      "slot": "장화(Boots) · 이동 속도 최우선",
                      "desc": "이동 속도 10~15% 이상 장화를 구하면 액트 1 진행 속도가 체감상 2배 빨라집니다.",
                      "tradeLabel": "Lv.13 이하 장화 검색",
                      "trade": {
                              "category": "armour.boots",
                              "maxLvl": 13
                      }
              },
              {
                      "slot": "반지(Ring) · 냉기 저항 보강",
                      "desc": "1막 최종 보스 대비 사파이어 반지(냉기 저항) 1~2개 착용 권장.",
                      "tradeLabel": "초반 반지 검색",
                      "trade": {
                              "category": "accessory.ring",
                              "maxLvl": 13
                      }
              }
      ],
      checklist: [
        "Lv.1: 몰려오는 강타(포악함 I·전쟁의 주먹 I) + 뼈 박살(충돌 충격파·처형 I) + 철퇴 타격(빠른 공격 I·격노 I) 세팅",
        "Lv.6: 방어구 파괴자 + 지옥불 함성 추가",
        "Lv.10: 액트 1 왕의 안개 클리어 → 정신력 30 확보 및 재의 전령(Herald of Ash) 활성화",
        "1막 최종 보스 진입 전 반지/방어구에서 냉기 저항 30~50% 및 최신 양손 철퇴 교체"
      ],
      tip: "액트 1에서 가장 중요한 스펙업은 '무기 물리 피해'입니다. 마을에 들를 때마다 상점(벤더)의 양손 철퇴를 확인하고, 물리 피해 증가(%)나 플랫 물리 피해가 붙은 상위 철퇴로 바로 갈아끼우세요."
    },
    {
      id: "step-2",
      shortLabel: "2단계",
      levelRange: "Lv. 14 – 30 · 액트 2 전체",
      title: "2등급 보조 젬 · 도약 강타 & 1차 전직(3무기 세트)",
      summary:
        "액트 2 구간입니다. 2등급 보조 젬 해금, Lv.22 도약 강타(Leap Slam) 이동기 추가, 그리고 세케마의 시련(Trial of the Sekhemas) 1차 전직으로 마스터 앳 암즈(Master at Arms)의 핵심인 다재다능한 대가(Manifold Master)를 개방합니다.",
      targets: [
        { label: "스킬·보조 젬", value: "5~8레벨 젬 / 2등급 보조" },
        { label: "전직 목표", value: "1차: 다재다능한 대가(Manifold Master)" },
        { label: "핵심 저항", value: "번개 저항 40~60% (2막 보스)" },
        { label: "목표 생명력", value: "생명력 650 ~ 1,100+" }
      ],
      gemSetups: [
        {
          role: "맵핑 주력 (무기 세트 I · 2등급 보조 젬 업그레이드)",
          gems: [
            { name: "몰려오는 강타(Rolling Slam)", type: "str", main: true },
            { name: "포악함 II(Brutality II)", type: "str" },
            { name: "전쟁의 주먹 I(Fist of War I)", type: "str" }
          ],
          note: "2등급 보조 젬이 드랍되면 포악함 I을 포악함 II(Brutality II)로 올립니다. 기절이 모자라면 기절 I(Stun I)이나 기세(Momentum)로 교체해 쓰세요."
        },
        {
          role: "기절 폭발 마무리 (무기 세트 I)",
          gems: [
            { name: "뼈 박살(Boneshatter)", type: "str", main: true },
            { name: "충돌 충격파(Impact Shockwave)", type: "str" },
            { name: "처형 I(Execute I)", type: "str" }
          ],
          note: "Lv.31 산산조각(Sunder) 전환 전까지 액트 2 맵핑의 핵심 광역기입니다."
        },
        {
          role: "Lv.22+ · 이동기 & 진입 기절 (7레벨 스킬 젬)",
          gems: [
            { name: "도약 강타(Leap Slam)", type: "str", main: true },
            { name: "기절 I(Stun I)", type: "str" },
            { name: "범위 확대 I(Magnified Area I)", type: "int" }
          ],
          note: "Lv.22(7레벨 스킬 젬)에 해금. 지형지물 도약 및 잡몹 무리 진입용으로 뼈 박살(Boneshatter) 연계를 훨씬 빠르게 만들어 줍니다."
        },
        {
          role: "방어구 파괴 & 함성 (무기 세트 III)",
          gems: [
            { name: "지옥불 함성(Infernal Cry)", type: "str", main: true },
            { name: "격노하는 함성(Raging Cry)", type: "str" },
            { name: "지속시간 연장 I(Prolonged Duration I)", type: "str" }
          ],
          note: "2등급 보조 젬 격노하는 함성(Raging Cry)을 달면 함성 시전만으로 격노를 수급할 수 있습니다. 방어구 파괴자(Armour Breaker)는 1단계 링크 유지."
        },
        {
          role: "Lv.26+ · 정신력 버프 선택지 (8레벨 정신력 젬)",
          standalone: true,
          gems: [
            { name: "재의 전령(Herald of Ash) [30]", type: "spirit", main: true },
            { name: "주운 판금(Scavenged Plating) [30]", type: "spirit", main: true },
            { name: "긴요한 시기(Time of Need) [Lv.26+ · 30]", type: "spirit", main: true },
            { name: "압도적인 존재감(Overwhelming Presence) [Lv.26+ · 30]", type: "spirit", main: true }
          ],
          note: "현재 보유 정신력(30 또는 장비 포함 60) 한도 내에서 선택합니다. 2막 보스전 생존이 빡빡하면 긴요한 시기(Time of Need)가 큰 도움이 됩니다."
        }
      ],
      rotation: [
        "맵핑: 도약 강타(Leap Slam)로 진입 → 몰려오는 강타(Rolling Slam) 1타 → 뼈 박살(Boneshatter) 폭발.",
        "보스전: 방어구 파괴자(Armour Breaker) → 지옥불 함성(Infernal Cry) → 철퇴 타격(Mace Strike) + 몰려오는 강타(Rolling Slam) 반복.",
        "1차 전직 이후: 스킬 창(G)에서 맵핑 스킬은 무기 세트 I, 함성·방어구 파괴는 무기 세트 III에 체크해 자동 스왑을 세팅합니다."
      ],
      passiveFocus: [
        "3순위: 타쇄하는 평결(Crushing Verdict) — 공격 피해 +50%, 기절 축적 +30%",
        "4순위: 근력(Beef) — 힘 +25 (상위 철퇴 장착 요구치 확보)",
        "5순위(선택): 명중률이 85% 미만이면 확고한 기술(Resolute Technique) 임시 채택 (Lv.31 산산조각 전환 시 해제)"
      ],
      stageGear: [
              {
                      "slot": "양손 철퇴(Two Hand Mace) · Lv.14–30",
                      "desc": "물리 DPS 80~140+ 양손 철퇴. 1차 전직 다재다능한 대가(Manifold Master)의 무기 요구치 -20% 덕분에 상위 철퇴를 일찍 들 수 있습니다.",
                      "tradeLabel": "Lv.30 이하 양손 철퇴",
                      "trade": {
                              "category": "weapon.twomace",
                              "maxLvl": 30,
                              "minPdps": 90
                      }
              },
              {
                      "slot": "갑옷(Body Armour) · 방어도 + 생명력",
                      "desc": "높은 방어도(Armour) + 최대 생명력 + 번개 저항(2막 보스 대비) 우선.",
                      "tradeLabel": "Lv.30 이하 갑옷",
                      "trade": {
                              "category": "armour.chest",
                              "maxLvl": 30,
                              "minAr": 150
                      }
              },
              {
                      "slot": "장갑(Gloves) · 플랫 물리 피해 + 공격 속도",
                      "desc": "공격에 물리 피해 추가와 공격 속도가 붙은 장갑은 철퇴 초반 선딜을 크게 줄여줍니다.",
                      "tradeLabel": "Lv.30 이하 장갑",
                      "trade": {
                              "category": "armour.gloves",
                              "maxLvl": 30
                      }
              }
      ],
      checklist: [
        "액트 2 세케마의 시련(Trial of the Sekhemas) 클리어 → 마스터 앳 암즈(Master at Arms) 1차 전직",
        "1차 전직 노드로 다재다능한 대가(Manifold Master) 선택 (무기 세트 3개 + 무기 세트 포인트 6점 + 무기 요구치 -20%)",
        "Lv.22 도달 시 도약 강타(Leap Slam) 습득 및 이동기 등록",
        "2막 최종 보스 대비 번개 저항 40~60% 확보 및 최신 양손 철퇴 교체"
      ],
      tip: "다재다능한 대가(Manifold Master)를 찍으면 무술 무기 능력치 요구치가 20% 줄어들어 상위 철퇴를 남들보다 일찍 들 수 있습니다. 무기 세트 포인트 6점은 우선 세트 I(양손/강타 피해)에 투자해 액트 2 돌파 속도를 높이세요."
    },
    {
      id: "step-3",
      shortLabel: "3단계",
      levelRange: "Lv. 31 – 40 · 액트 3 전체",
      title: "산산조각(Sunder) & 대장간 망치 전환 · 2차 전직",
      summary:
        "빌드의 진짜 시작점입니다! Lv.31에 9레벨 미가공 스킬 젬으로 산산조각(Sunder)과 대장간 망치(Forge Hammer)를 해금해 주력기를 교체하고, 혼돈의 시련(Trial of Chaos) 2차 전직을 완료합니다.",
      targets: [
        { label: "핵심 해금", value: "Lv.31 산산조각 · 대장간 망치 (9레벨 젬)" },
        { label: "보조 젬 등급", value: "3등급 보조 (근접 전투 I · 쿨감 I)" },
        { label: "전직 목표", value: "2차: 성장기 → 검은 근위대 훈련" },
        { label: "목표 스펙", value: "생명력 1,200~1,600 / 정신력 60+" }
      ],
      gemSetups: [
        {
          role: "Lv.31+ · 메인 맵핑 주력기 (무기 세트 I · 4링크 권장)",
          gems: [
            { name: "산산조각(Sunder)", type: "str", main: true },
            { name: "전쟁의 주먹 I(Fist of War I)", type: "str" },
            { name: "격변(Upheaval)", type: "str" },
            { name: "여진 I(Aftershock I)", type: "str" }
          ],
          note: "하급 쥬얼러 오브(Lesser Jeweller's Orb)를 산산조각(Sunder)에 최우선 사용해 4링크(보조 3개)를 여세요. 격변(1등급)으로 3갈래 균열을 만들고 여진 I(2등급)으로 2중 폭발을 터뜨립니다."
        },
        {
          role: "Lv.31+ · 보스 투척 화력기 (무기 세트 II · 대장간 망치 / 지면 분쇄 택1)",
          gems: [
            { name: "대장간 망치(Forge Hammer)", type: "str", main: true },
            { name: "화염 조율(Fire Attunement)", type: "str" },
            { name: "범위 집중(Concentrated Area)", type: "int" },
            { name: "근접 전투 I(Close Combat I)", type: "dex" }
          ],
          note: "12/15 대장간 망치 너프가 신경 쓰인다면 투별 12/15 대체 세팅인 지면 분쇄(Earthshatter · Lv.22+) + 화염 조율(Fire Attunement) + 원소 병기 II(Elemental Armament II)를 깔고 함성으로 터뜨리는 방식으로 그대로 대체할 수 있습니다."
        },
        {
          role: "방어구 파괴 (무기 세트 III)",
          gems: [
            { name: "방어구 파괴자(Armour Breaker)", type: "str", main: true },
            { name: "방어구 철거자 I(Armour Demolisher I)", type: "str" },
            { name: "방어구 폭발(Armour Explosion)", type: "str" }
          ],
          note: "산산조각(Sunder)은 방어구가 완전히 파괴된 적에게 확정 치명타 보너스가 적용되므로 보스전 필수 선행 스킬입니다."
        },
        {
          role: "함성 & 이동기 (각각 별도 슬롯 · 무기 세트 III)",
          standalone: true,
          gems: [
            { name: "지옥불 함성(Infernal Cry) + 재사용 대기시간 회복 I(Cooldown Recovery I)", type: "str", main: true },
            { name: "도약 강타(Leap Slam) + 기절 I(Stun I)", type: "str", main: true }
          ],
          note: "3등급 보조 젬 재사용 대기시간 회복 I(Cooldown Recovery I)을 함성에 연결해 회전율을 높입니다."
        },
        {
          role: "정신력(Spirit) 버프 (각각 별도 슬롯 · 총 60)",
          standalone: true,
          gems: [
            { name: "재의 전령(Herald of Ash) [정신력 30]", type: "spirit", main: true },
            { name: "주운 판금(Scavenged Plating) [정신력 30]", type: "spirit", main: true }
          ],
          note: "액트 3 진행 중 추가 정신력 30(총 60)을 확보하면 재의 전령과 주운 판금을 동시에 켭니다."
        }
      ],
      rotation: [
        "맵핑: 도약 강타(Leap Slam) 진입 → 산산조각(Sunder) 1~2회로 화면 정리 (검은 근위대의 칼날 자동 발동).",
        "보스전: 방어구 파괴자(Armour Breaker)로 방어구 완전 파괴 → 대장간 망치(Forge Hammer) 투척 → 지옥불 함성(Infernal Cry)으로 용암 균열 폭발 → 산산조각(Sunder) 연속 강타.",
        "주의: 확고한 기술(Resolute Technique)을 임시로 찍어뒀다면 산산조각(Sunder)의 방어구 파괴 치명타 시너지를 살리기 위해 이 시점에 해제하세요."
      ],
      passiveFocus: [
        "1순위: 반향하는 충격(Reverberating Impact) — 파괴되는 방어구 +25%, 공격 효과 범위 +12%",
        "2순위(무기 세트 I): 대지 분쇄(Split the Earth) — 철퇴 강타 20% 초과 확률로 여진 유발",
        "3순위(무기 세트 I): 여진 효과 범위 노드(여진 범위 +30%) 확보"
      ],
      stageGear: [
              {
                      "slot": "양손 철퇴(Two Hand Mace) · Lv.31–40 (산산조각 전환)",
                      "desc": "산산조각(Sunder) 전환 시점! 물리 DPS 180~260+ 또는 근접 스킬 레벨 + 붙은 양손 철퇴를 구하면 액트 3가 녹습니다.",
                      "tradeLabel": "Lv.40 이하 양손 철퇴",
                      "trade": {
                              "category": "weapon.twomace",
                              "maxLvl": 40,
                              "minPdps": 180
                      }
              },
              {
                      "slot": "갑옷(Body Armour) · 정신력(Spirit) 옵션 확보",
                      "desc": "정신력 +30 이상 붙은 갑옷을 챙기면 재의 전령 + 주운 판금 + 추가 오라까지 여유롭게 켤 수 있습니다.",
                      "tradeLabel": "정신력 갑옷 검색",
                      "trade": {
                              "category": "armour.chest",
                              "maxLvl": 45,
                              "minSpirit": 30
                      }
              },
              {
                      "slot": "장화(Boots) · 이동 속도 20%+ & 원소 저항",
                      "desc": "이동 속도 20% 이상 + 최대 생명력 + 화염/냉기/번개 저항 조합.",
                      "tradeLabel": "Lv.40 이하 장화",
                      "trade": {
                              "category": "armour.boots",
                              "maxLvl": 40
                      }
              }
      ],
      checklist: [
        "Lv.31 도달 즉시 9레벨 스킬 젬으로 산산조각(Sunder) & 대장간 망치(Forge Hammer) 전환",
        "하급 쥬얼러 오브로 산산조각(Sunder) 4링크(보조 3소켓) 개방",
        "확고한 기술(Resolute Technique) 임시 채택 상태였다면 골드로 환불 해제",
        "액트 3 혼돈의 시련(Trial of Chaos) 2차 전직 → 성장기(Formative Years) → 검은 근위대 훈련(Blackguard Training)"
      ],
      tip: "산산조각(Sunder)은 전방으로 느리게 뻗어나가는 균열 파동이므로, 적 코앞이 아니라 약간 거리를 두고 쏘면 안전하게 화면 전체를 쓸 수 있습니다. 2차 전직 검은 근위대의 칼날(Blades of the Blackguard)이 합류하면 근접 빈틈까지 깔끔하게 채워집니다."
    },
    {
      id: "step-4",
      shortLabel: "4단계",
      levelRange: "Lv. 41 – 57 · 액트 4 & 캠페인 마감",
      title: "지진 함성 · 묵직한 휘두르기 · 신들의 망치 해금",
      summary:
        "캠페인 후반~엔드게임 진입 직전 구간입니다. Lv.41 지진 함성(Seismic Cry), Lv.45+ 4등급 보조 젬(묵직한 휘두르기·격앙된 함성 I), Lv.52 신들의 망치(Hammer of the Gods)가 순차 해금되며 보스 폭딜 루틴이 완성됩니다.",
      targets: [
        { label: "핵심 해금", value: "Lv.41 지진 함성 / Lv.52 신들의 망치" },
        { label: "보조 젬 등급", value: "4등급 보조 (묵직한 휘두르기 · 여진 II)" },
        { label: "저항 목표", value: "화염·냉기·번개 3원소 저항 75% 마감" },
        { label: "목표 생명력", value: "생명력 1,800 ~ 2,300+" }
      ],
      gemSetups: [
        {
          role: "메인 맵핑 주력기 (무기 세트 I · 4~5링크)",
          gems: [
            { name: "산산조각(Sunder)", type: "str", main: true },
            { name: "전쟁의 주먹 I(Fist of War I)", type: "str" },
            { name: "격변(Upheaval)", type: "str" },
            { name: "여진 I(Aftershock I)", type: "str" },
            { name: "묵직한 휘두르기(Heavy Swing)", type: "str" }
          ],
          note: "Lv.45+(아이템 레벨 45+) 4등급 보조 젬으로 묵직한 휘두르기(Heavy Swing)가 해금됩니다. 상급 쥬얼러 오브로 5링크가 열리면 바로 5번째 젬으로 투입하세요."
        },
        {
          role: "Lv.41+ · 보스 강화 함성 (11레벨 스킬 젬 · 무기 세트 III)",
          gems: [
            { name: "지진 함성(Seismic Cry)", type: "str", main: true },
            { name: "재사용 대기시간 회복 I(Cooldown Recovery I)", type: "int" },
            { name: "격앙된 함성 I(Enraged Warcry I)", type: "str" }
          ],
          note: "Lv.41 해금. 지진 함성(Seismic Cry)을 외치면 다음 강타 공격이 강화되어 추가 여진이 터집니다. 격앙된 함성 I(4등급)은 격노를 소모해 함성 강화 피해를 더 끌어올립니다."
        },
        {
          role: "Lv.52+ · 피니시 일격기 (13레벨 스킬 젬 · 무기 세트 II)",
          gems: [
            { name: "신들의 망치(Hammer of the Gods)", type: "str", main: true },
            { name: "전쟁의 주먹 II(Fist of War II)", type: "str" },
            { name: "여진 II(Aftershock II)", type: "str" },
            { name: "범위 집중(Concentrated Area)", type: "int" }
          ],
          note: "Lv.52 해금. 강력 기절(Heavy Stun)로 영광(Glory) 수치를 채워 투하하는 초고화력 스킬입니다. 산산조각(Sunder)과 겹치지 않게 II 등급 보조 젬으로 분리합니다."
        },
        {
          role: "대장간 망치 대체(12/15 너프 대응) & 방어구 파괴",
          standalone: true,
          gems: [
            { name: "지면 분쇄(Earthshatter) + 화염 조율 + 원소 병기 II", type: "str", main: true },
            { name: "선대의 함성(Ancestral Cry) [Lv.52+] + 지속시간 연장 II + 노출의 함성 + 효력 있는 노출", type: "str", main: true },
            { name: "방어구 파괴자(Armour Breaker) + 방어구 철거자 I + 방어구 폭발", type: "str", main: true }
          ],
          note: "투별 12/15 고정 댓글 공개 대체 세팅입니다. 지면 분쇄 가시를 깔고 함성으로 폭발시키며, 5등급 보조 젬 중량(Heft)을 얻으면 지면 분쇄에 추가합니다."
        },
        {
          role: "정신력(Spirit) 버프 (각각 별도 슬롯 · 60~90)",
          standalone: true,
          gems: [
            { name: "재의 전령(Herald of Ash) [30]", type: "spirit", main: true },
            { name: "주운 판금(Scavenged Plating) [30]", type: "spirit", main: true },
            { name: "압도적인 존재감(Overwhelming Presence) [정신력 90 시 · 30]", type: "spirit", main: true }
          ],
          note: "갑옷/목걸이에서 정신력 +30 이상을 챙겨 총 90이 되면 압도적인 존재감(Overwhelming Presence)을 켜서 보스 기절 속도를 끌어올립니다."
        }
      ],
      rotation: [
        "맵핑: 도약 강타(Leap Slam) → 산산조각(Sunder) 반복. 희귀 몹에는 지진 함성(Seismic Cry) → 산산조각(Sunder).",
        "보스전(Lv.52+): 방어구 파괴자(Armour Breaker) → 대장간 망치(Forge Hammer) → 지진 함성(Seismic Cry)으로 폭발 & 강화 → 강력 기절(Heavy Stun)로 영광 누적 → 신들의 망치(Hammer of the Gods) 투하.",
        "생존 관리: 아틀라스 진입 전 반지·장화·허리띠에서 3원소 저항을 반드시 75%로 맞춥니다."
      ],
      passiveFocus: [
        "1순위(공용): 거대함(Titanic) — 기절 축적 +30%, 기절 한계치 +30%, 힘 +5%",
        "2순위(무기 세트 III): 꾸짖는 자(Admonisher) — 함성 속도 +25%, 함성 쿨감 +25%",
        "3순위(무기 세트 III): 귀를 찢는 함성(Deafening Cries) — 함성 쿨감 +25%, 최근 함성 횟수당 피해 +8%"
      ],
      stageGear: [
              {
                      "slot": "양손 철퇴(Two Hand Mace) · Lv.41–57",
                      "desc": "물리 DPS 320~450+ 양손 철퇴. 4막 보스와 아틀라스 입문 직전 가장 가성비 좋은 업그레이드 부위입니다.",
                      "tradeLabel": "Lv.57 이하 양손 철퇴",
                      "trade": {
                              "category": "weapon.twomace",
                              "maxLvl": 57,
                              "minPdps": 320
                      }
              },
              {
                      "slot": "목걸이(Amulet) · 정신력 + 근접 스킬 레벨",
                      "desc": "정신력(Spirit) +30 이상 또는 모든 근접 스킬 레벨 +1~2 목걸이. 아틀라스 진입 전 3원소 저항 75% 마감용으로 활용.",
                      "tradeLabel": "정신력 목걸이 검색",
                      "trade": {
                              "category": "accessory.amulet",
                              "maxLvl": 57,
                              "minSpirit": 30
                      }
              },
              {
                      "slot": "반지 · 허리띠 · 3원소 저항 75% & 마나 흡수",
                      "desc": "반지에서 물리 공격 피해의 마나 흡수(Mana Leech) 1줄 + 부족한 원소 저항을 마감하세요.",
                      "tradeLabel": "Lv.57 이하 반지",
                      "trade": {
                              "category": "accessory.ring",
                              "maxLvl": 57
                      }
              }
      ],
      checklist: [
        "Lv.41: 지진 함성(Seismic Cry) 습득 및 무기 세트 III 할당",
        "Lv.45+: 4등급 보조 젬 묵직한 휘두르기(Heavy Swing) · 여진 II(Aftershock II) 확보",
        "Lv.52: 신들의 망치(Hammer of the Gods) 습득 및 무기 세트 II 세팅",
        "캠페인 종료 시점 3원소 저항 75% 상한 및 생명력 1,800+ 달성"
      ],
      tip: "아틀라스에 막 진입했을 때 마나가 부족하면 반지나 장갑에서 '물리 공격 피해의 마나 흡수(Mana Leech)' 1줄만 챙겨도 마나 물약 의존도가 사라집니다."
    },
    {
      id: "step-5",
      shortLabel: "5단계",
      levelRange: "Lv. 58 – 78 · 아틀라스 T1~T10",
      title: "광폭(Berserk) 해금 · 3차 전직 & 보스 극딜 완성",
      summary:
        "아틀라스 경로석(Waystone) T1~T10 등반 구간입니다. Lv.58 광폭(Berserk) 정신력 젬 해금, 3차 전직 완료, 무기 세트 II 보스 기절 극딜 패시브와 루비 주얼 세팅으로 고티어 진입 기반을 다집니다.",
      targets: [
        { label: "핵심 해금", value: "Lv.58 광폭(Berserk · 14레벨 정신력 젬)" },
        { label: "전직 목표", value: "3차: 전쟁의 교훈 / 전투의 전통" },
        { label: "저항 목표", value: "3원소 75% + 카오스 저항 30~50%+" },
        { label: "목표 생명력", value: "생명력 2,500 ~ 3,200+" }
      ],
      gemSetups: [
        {
          role: "메인 맵핑 5링크 (무기 세트 I)",
          gems: [
            { name: "산산조각(Sunder)", type: "str", main: true },
            { name: "전쟁의 주먹 I(Fist of War I)", type: "str" },
            { name: "여진 I(Aftershock I)", type: "str" },
            { name: "격변(Upheaval)", type: "str" },
            { name: "묵직한 휘두르기(Heavy Swing)", type: "str" }
          ],
          note: "5링크 산산조각(Sunder) + 검은 근위대의 칼날(Blades of the Blackguard)로 T10까지 쾌적하게 고속 맵핑합니다."
        },
        {
          role: "보스 일격기 5링크 (무기 세트 II)",
          gems: [
            { name: "신들의 망치(Hammer of the Gods)", type: "str", main: true },
            { name: "전쟁의 주먹 II(Fist of War II)", type: "str" },
            { name: "여진 II(Aftershock II)", type: "str" },
            { name: "범위 집중(Concentrated Area)", type: "int" },
            { name: "근접 전투 I(Close Combat I)", type: "dex" }
          ],
          note: "무기 세트 II에 두개골 타쇄자(Skullcrusher) + 격파의 일격(Shattering Blow)을 배정해 보스 기절 시 폭발적인 피해를 냅니다."
        },
        {
          role: "보스 연계 투척 & 함성 (무기 세트 II / III · 별도 슬롯)",
          standalone: true,
          gems: [
            { name: "대장간 망치(Forge Hammer) + 화염 조율 + 포악함 II", type: "str", main: true },
            { name: "지진 함성(Seismic Cry) + 재사용 대기시간 회복 I + 격앙된 함성 I", type: "str", main: true },
            { name: "방어구 파괴자(Armour Breaker) + 방어구 철거자 I + 방어구 폭발", type: "str", main: true }
          ],
          note: "보스전 시작 시 방어구 파괴 → 대장간 망치 → 지진 함성 순서로 기절과 영광을 빠르게 쌓습니다."
        },
        {
          role: "Lv.58+ · 정신력(Spirit) 오라 (각각 별도 슬롯 · 총 90~120)",
          standalone: true,
          gems: [
            { name: "주운 판금(Scavenged Plating) [30]", type: "spirit", main: true },
            { name: "광폭(Berserk) [Lv.58+ · 30]", type: "spirit", main: true },
            { name: "재의 전령(Herald of Ash) [맵핑용 · 30]", type: "spirit", main: true },
            { name: "압도적인 존재감(Overwhelming Presence) [보스/120 시 · 30]", type: "spirit", main: true }
          ],
          note: "Lv.58에 14레벨 미가공 정신력 젬으로 광폭(Berserk)을 해금합니다. 격노(Rage) 수급용 루비 주얼(명중 시 격노)을 함께 세팅하세요."
        }
      ],
      rotation: [
        "T1~T10 맵핑: 도약 강타(Leap Slam) → 산산조각(Sunder) 1~2회 (재의 전령 연쇄 폭발).",
        "지도 보스: 방어구 파괴자(Armour Breaker) → 대장간 망치(Forge Hammer) → 지진 함성(Seismic Cry) → 강력 기절(Heavy Stun) 직후 신들의 망치(Hammer of the Gods).",
        "위험 구간: 방패 스왑 세트를 구성해 두면 보스 광역기 타이밍에 막기(Block)로 안전하게 버틸 수 있습니다."
      ],
      passiveFocus: [
        "1순위(무기 세트 II): 두개골 타쇄자(Skullcrusher) — 강력 기절 적 대상 철퇴 피해 20% 증폭",
        "2순위(무기 세트 II): 격파의 일격(Shattering Blow) — 강력 기절 적 대상 근접 피해 +50%",
        "3순위(무기 세트 III): 증대자(Escalation) — 함성 속도 +25%, 최근 서로 다른 함성당 피해 +20%",
        "4순위(공용): 루비 주얼 소켓 2~3개 개방 (명중 시 격노 · 여진 확률 · 강타 피해)"
      ],
      stageGear: [
              {
                      "slot": "양손 철퇴(Two Hand Mace) · Lv.58–78 (T1~T10)",
                      "desc": "물리 DPS 520+ 양손 철퇴 + 근접 스킬 레벨 +3~5. 보스 원콤 화력의 핵심입니다.",
                      "tradeLabel": "PDPS 500+ 양손 철퇴",
                      "trade": {
                              "category": "weapon.twomace",
                              "maxLvl": 78,
                              "minPdps": 500
                      }
              },
              {
                      "slot": "갑옷(Body Armour) · 고방어도 + 정신력",
                      "desc": "방어도 1,000+ · 정신력 30~50 · 최대 생명력 · 카오스 저항 확보.",
                      "tradeLabel": "고방어도·정신력 갑옷",
                      "trade": {
                              "category": "armour.chest",
                              "maxLvl": 78,
                              "minAr": 900,
                              "minSpirit": 30
                      }
              },
              {
                      "slot": "루비 주얼(Ruby Jewel) · 명중 시 격노 & 여진",
                      "desc": "광폭(Berserk)과 절제(Restraint) 대비용으로 명중 시 격노(Rage on Hit), 강타 피해, 여진 확률 루비 주얼 2~3개 구비.",
                      "tradeLabel": "주얼(Jewel) 검색",
                      "trade": {
                              "category": "jewel"
                      }
              }
      ],
      checklist: [
        "Lv.58: 14레벨 정신력 젬으로 광폭(Berserk) 해금 및 명중 시 격노(Rage on Hit) 수급원 확보",
        "3차 전직 완료: 전쟁의 교훈(녹아내린 신의 용광로) 또는 전투의 전통(카루이 유물 / 바알 유물)",
        "물리 DPS 500+ 이상 양손 철퇴 및 근접 스킬 레벨 +(무기/장갑/목걸이) 업그레이드",
        "카오스 저항 30~50%+ 확보 및 목걸이 성유(대지 분쇄 또는 두개골 타쇄자) 부여"
      ],
      tip: "T6 이상부터 카오스 피해로 급사하는 구간이 나옵니다. 딜 옵션 하나를 양보하더라도 반지·허리띠에서 카오스 저항을 최소 30% 이상 챙겨 두면 레벨업이 훨씬 수월합니다."
    },
    {
      id: "step-6",
      shortLabel: "6단계",
      levelRange: "Lv. 79+ · T11~T15 & 피너클",
      title: "6링크 · 거인의 피 & 혈마법 · 4차 전직 최종 완성",
      summary:
        "투별의 철퇴 마스터 앳 암즈(Master at Arms) 최종 엔드게임 완성 단계입니다. 거인의 피(Giant's Blood)로 양손 철퇴 + 대형 방패(또는 쌍수 양손 철퇴)를 장착하고, 혈마법(Blood Magic) + 4차 전직 절제(Restraint)로 피너클 보스까지 제압합니다.",
      targets: [
        { label: "핵심 키스톤", value: "거인의 피 + 혈마법 (힘 요구치 충족 시)" },
        { label: "전직 완성", value: "4차: 절제(Restraint) / 풍요(Abundance)" },
        { label: "저항·방어", value: "3원소 75% · 카오스 75% · 방어도 극대화" },
        { label: "목표 생명력", value: "생명력 3,500 ~ 4,500+ (방패 막기)" }
      ],
      gemSetups: [
        {
          role: "투별 실제 POB · 산산조각 6링크 (무기 세트 I)",
          gems: [
            { name: "산산조각(Sunder)", type: "str", main: true },
            { name: "전쟁의 주먹 II(Fist of War II)", type: "str" },
            { name: "중량(Heft)", type: "str" },
            { name: "여진 II(Aftershock II)", type: "str" },
            { name: "격노 III(Rage III)", type: "str" },
            { name: "빠른 공격 II(Rapid Attacks II)", type: "dex" }
          ],
          note: "투별 실제 POB(2d5c5) 그대로의 산산조각 6링크입니다. 중량(Heft)과 빠른 공격 II로 타격감과 최대 물리 피해를 극대화합니다."
        },
        {
          role: "투별 실제 POB · 대장간 망치 6링크 (너프 시 지면 분쇄 대체)",
          gems: [
            { name: "대장간 망치(Forge Hammer)", type: "str", main: true },
            { name: "전쟁의 주먹 III(Fist of War III)", type: "str" },
            { name: "화염 조율(Fire Attunement)", type: "str" },
            { name: "중량(Heft)", type: "str" },
            { name: "격노벼림 II(Rageforged II)", type: "str" },
            { name: "원소 병기 II(Elemental Armament II)", type: "str" }
          ],
          note: "12/15 대장간 망치 너프 대응 시 지면 분쇄(Earthshatter) + 화염 조율 + 중량 + 원소 병기 II로 교체합니다."
        },
        {
          role: "투별 실제 POB · 검은 근위대의 칼날 6링크 (전직 부여 스킬)",
          gems: [
            { name: "검은 근위대의 칼날(Blades of the Blackguard)", type: "str", main: true },
            { name: "격노 III(Rage III)", type: "str" },
            { name: "생명력 흡수 III(Life Leech III)", type: "str" },
            { name: "힘줄 절단(Maim)", type: "str" },
            { name: "처치 일격 II(Culling Strike II)", type: "dex" },
            { name: "전류 칼날 II(Galvanising Blades II)", type: "dex" }
          ],
          note: "전직 성장기 → 검은 근위대 훈련에서 자동 발동되는 칼날로 격노 수급·생명력 흡수·처치 일격을 동시에 해결합니다."
        },
        {
          role: "투별 실제 POB · 함성 · 토템 · 정신력 오라 (각 별도 슬롯)",
          standalone: true,
          gems: [
            { name: "지옥불 함성(Infernal Cry) + 지치지 않음 + 격노하는 함성 + 범위 확대 II + 쿨감 II", type: "str", main: true },
            { name: "충격파 토템(Shockwave Totem) + 긴급 토템 II + 피의 샘 + 격노 III + 빠른 공격 II", type: "str", main: true },
            { name: "광폭(Berserk) · 재의 전령(Herald of Ash) · 압도적인 존재감(Overwhelming Presence)", type: "spirit", main: true }
          ],
          note: "실제 POB 착용 고유 장비(자본 확보 후): 신앙의 망치(The Hammer of Faith) + 체르노보그의 기둥(Chernobog's Pillar) + 심연의 존재(Abyssus)."
        }
      ],
      rotation: [
        "T15 고티어 맵핑: 산산조각(Sunder) + 여진 + 검은 근위대의 칼날(Blades of the Blackguard) 연쇄 발동.",
        "피너클 보스: 방어구 파괴자(Armour Breaker) → 대장간 망치(Forge Hammer) → 지진 함성(Seismic Cry) → 강력 기절(Heavy Stun)로 영광 누적 → 신들의 망치(Hammer of the Gods) 투하.",
        "생존 관리: 거인의 피 대형 방패 막기(Block) + 긴요한 시기(Time of Need) 저주/상태 이상 자동 정화 + 절제(Restraint) 격노 피해 분산."
      ],
      passiveFocus: [
        "1순위: 거인의 피(Giant's Blood) — 양손 철퇴 한 손 장착 + 대형 방패(생존) 또는 쌍수 양손 철퇴(극딜)",
        "2순위: 혈마법(Blood Magic) — 전투의 전통 카루이 유물(Karui Artefacts: 생명력 소모의 15% 추가 물리 피해) 시너지 극대화",
        "3순위: 방패 막기 확률(Block Chance) & 최대 격노(Max Rage) 보강으로 4차 전직 절제(Restraint) 효율 극대화"
      ],
      stageGear: [
              {
                      "slot": "최종 양손 철퇴(Two Hand Mace) · 신앙의 망치(The Hammer of Faith)",
                      "desc": "투별 실제 POB(2d5c5) 착용 고유 무기 신앙의 망치(The Hammer of Faith) 또는 물리 DPS 700+ 희귀 양손 철퇴. 거인의 피(Giant's Blood) 전환 시 요구 힘(Strength)을 확인하세요.",
                      "tradeLabel": "PDPS 700+ 엔드 철퇴",
                      "trade": {
                              "category": "weapon.twomace",
                              "minPdps": 700
                      }
              },
              {
                      "slot": "대형 방패(Tower Shield) · 체르노보그의 기둥(Chernobog's Pillar)",
                      "desc": "투별 실제 POB(2d5c5) 착용 고유 방패 체르노보그의 기둥(Chernobog's Pillar) 또는 방어도 700+·높은 막기 확률 희귀 대형 방패.",
                      "tradeLabel": "엔드 대형 방패 검색",
                      "trade": {
                              "category": "armour.shield",
                              "minAr": 700
                      }
              },
              {
                      "slot": "투구 심연의 존재(Abyssus) & 장갑 근접 레벨 +2",
                      "desc": "투별 실제 POB(2d5c5) 고유 투구 심연의 존재(Abyssus)로 화력을 극대화하고, 장갑에서 근접 스킬 레벨 +2·플랫 물리 피해·공속·생명력을 챙깁니다.",
                      "tradeLabel": "엔드 장갑 검색",
                      "trade": {
                              "category": "armour.gloves",
                              "minAr": 200
                      }
              }
      ],
      checklist: [
        "장비·패시브 힘(Strength) 요구치 확보 후 거인의 피(Giant's Blood) + 대형 방패 전환",
        "혈마법(Blood Magic) 전환 시 충분한 생명력 흡수(Life Leech) 및 재생 확인",
        "4차 전직 완료: 절제(Restraint) 또는 풍요(Abundance) 확정",
        "산산조각(Sunder) 6링크 완성, 20레벨 젬 및 퀄리티 20% 마감, 카오스 저항 75% 근접"
      ],
      tip: "거인의 피(Giant's Blood)는 무기 능력치 요구치를 3배로 늘리지만, 마스터 앳 암즈(Master at Arms)의 다재다능한 대가(Manifold Master)(-20%) 및 바알 유물(Vaal Artefacts)(-30%)과 조합하면 다른 직업보다 훨씬 낮은 힘 요구치로 양손 철퇴 + 방패 세팅에 안착할 수 있습니다."
    }
  ],

  passiveRoutes: [
    {
      id: "pr-1",
      tabLabel: "공용 본줄기 (86pt)",
      title: "투별 실제 POB(2d5c5) · 공용 본줄기 (1→6 순서)",
      points: "실제 POB 공용 86pt",
      image: "./assets/passive-stage-1.svg",
      caption: "투별님의 실제 POB(2d5c5) 공용 노드를 PoE2DB 1.0 실제 좌표에 100% 그대로 음영 표시했습니다. 무자본 초보자는 이 공용 본줄기를 1→6 순서로 따라가세요.",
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
          name: "거인의 피(Giant's Blood) · 혈마법(Blood Magic)",
          setTag: "엔드게임 키스톤",
          effect: "전직 전투의 전통 → 바알 유물(Vaal Artefacts, 무기 요구치 -30%)과 함께 양손 철퇴 + 방패 동시 착용 및 혈마법으로 전환합니다."
        }
      ]
    },
    {
      id: "pr-2",
      tabLabel: "무기 세트 I (30pt)",
      title: "투별 실제 POB · 무기 세트 I (철퇴 강타 · 기절)",
      points: "실제 POB 세트 I 30pt",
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
      tabLabel: "무기 세트 II (30pt)",
      title: "투별 실제 POB · 무기 세트 II (함성 전용 스왑)",
      points: "실제 POB 세트 II 30pt",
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
      tabLabel: "무기 세트 III (30pt)",
      title: "투별 실제 POB · 무기 세트 III (화염 · 선대 · 방패)",
      points: "실제 POB 세트 III 30pt",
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
      effects: "강화된 공격 명중이 1번 꿰뚫음(Impale) · 매복 명중 시 피해의 30% 타락한 피 유발 · 어둠 최대치 +5.",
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
        { tier: 3, text: "투별 POB 최종 고유: 신앙의 망치(The Hammer of Faith)" }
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
        { tier: 2, text: "투별 POB 최종 고유: 체르노보그의 기둥(Chernobog's Pillar)" }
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
        { tier: 3, text: "투별 POB 최종 고유: 심연의 존재(Abyssus)" }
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
    { cat: "ascendancy", catLabel: "전직 노드", ko: "무기 숙련: 심사숙고", en: "Weapon Mastery: Consideration", desc: "막기 확률 +15%, 정신력 10% 증가, 균열 100% 초과 확률로 1회 추가 파생." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "무기 숙련: 파탄", en: "Weapon Mastery: Ruin", desc: "타격 방사 피해, 적 처치 시 영광 1 생성, 함성이 공격 1회 추가로 강화." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "무기 숙련: 정밀 조준", en: "Weapon Mastery: Pinpoint", desc: "재사용 대기시간 회복 속도 20% 증가, 점화 지속시간 20% 증폭, 이동 중 스킬 이속 페널티 20% 감폭." },
    { cat: "ascendancy", catLabel: "전직 노드", ko: "무기 숙련: 신념", en: "Weapon Mastery: Conviction", desc: "명중의 물리 피해에 행운(Lucky) 적용, 최후의 일격 시 혈액상실 20% 생명력 흡수." },

    { cat: "skill", catLabel: "스킬 젬", ko: "산산조각", en: "Sunder", desc: "본 빌드의 메인 주력 철퇴 강타 스킬. 전방에 균열 파동을 일으켜 광역 충격파를 발생." },
    { cat: "skill", catLabel: "스킬 젬", ko: "대장간 망치", en: "Forge Hammer", desc: "화염 망치를 지면에 박아 넣은 뒤 함성으로 용암 균열을 폭발시키는 보스 스킬(12/15 너프 시 지면 분쇄 대체 가능)." },
    { cat: "skill", catLabel: "스킬 젬", ko: "지면 분쇄", en: "Earthshatter", desc: "Lv.22+(7레벨 젬). 지면에 가시를 솟아오르게 한 뒤 함성으로 폭발시키는 12/15 대장간 망치 대체 주력 스킬." },
    { cat: "skill", catLabel: "스킬 젬", ko: "선대의 함성", en: "Ancestral Cry", desc: "Lv.52+(13레벨 젬). 12/15 투별 대체 세팅에서 노출의 함성·지속시간 연장 II와 연계하는 화염 강화 함성." },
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
