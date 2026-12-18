# 투별 POE2 마스터 앳 암즈(Master at Arms) 철퇴 산산조각(Sunder) 공략

Path of Exile 2 1.0 리그 **Conquerors of Wraeclast** 기준, 스트리머 **투별(Twobyul)**의 마스터 앳 암즈 철퇴 빌드를 구간별로 정리한 정적 사이트입니다.

공개 주소: https://bidilx.github.io/poe2-master-at-arms-guide/

## 구성

- `index.html`, `styles.css`, `app.js` — 화면과 동작
- `data.js` — 전직·무기 숙련·캠페인 보상·장비·용어 사전
- `stages-data.js` — 구간별 공략 데이터 (**자동 생성 파일, 직접 수정하지 않음**)
- `build-stages.js` — `stages-data.js` 생성기
- `assets/` — 패시브 도식 SVG(PoE2DB 1.0 좌표), 패시브 4단계
- `assets/sources/` — 기능과 무관한 원본 근거 자료

## 자료 갱신

```sh
# 1) POB 원본을 assets/sources/pob/<코드>.xml 로 내려받는다
#    https://poe.ninja/poe2/pob/<코드> → 페이지가 부르는 /poe2/pob/raw/<코드>
# 2) build-stages.js 의 STAGES 를 수정하고 생성
node build-stages.js
# 3) 로컬에서 확인
python3 -m http.server 8000
```

`stages-data.js` 는 `build-stages.js` 가 POB XML에서 젬 세트·전직/주요 패시브·고유 장비를 읽어 만들고, 나머지 설명 문장은 `STAGES` 에 직접 적습니다. 어느 POB 구간이라도 젬 세트나 주요 패시브가 비면 생성이 실패합니다. 한글명이 확인되지 않은 젬은 `! <구간> <링크>: unverified gems: ...` 경고가 출력되며, 현재는 모두 0건입니다.

## 근거와 한계

- **POB**: 투별이 영상 설명란에 공개한 `2d16b`(Lv.70) · `2d5c5`(Lv.85) · `2daa9`(Lv.91) · `2dd09`(Lv.92) · `2ec8a`(Lv.93, 3차 묠니르) · `2edbc`(Lv.94, 4차). 설명란에만 있던 `2dd81`(포위 세팅)은 원본 XML만 보존했습니다. 세부 근거가 덜한 3·4차 구간은 원본 XML과 유튜브 자동 자막을 확인해 다듬었고, 자막이 없는 3차 영상은 한글 자막만 확인했습니다.
- **KOREAN**: 스킬·보조 젬·패시브·고유 장비의 한글명은 `poe2db.tw/kr` 각 페이지와 PoE2DB 한국어 트리 JSON(`/data/passive-skill-tree/1.0/data_kr.json`)에서 확인했습니다. 모든 이름을 `poe2db.tw/kr`에서 확인했습니다. `build-stages.js`는 확인되지 않은 이름이 하나라도 나오면 경고를 출력합니다.
- **TRADE**: 거래소 검색 링크는 공식 `pathofexile.com/trade2` 주소 규칙만 사용하며 가격 데이터는 취급하지 않습니다.
- 실제 게임에서 빌드의 성능을 측정하지 않았습니다. POB 안의 DPS는 POB 계산값이며 게임 화면 검증값이 아닙니다.
- 캠페인 영구 보상·전직 효과 등은 1.0.0 / 1.0.0b 기준입니다. 패치로 바뀔 수 있습니다.

## 라이선스

이 페이지의 설명 글(text)은 자유롭게 인용·재사용할 수 있습니다. 게임 명칭·아이콘·고유 아이템 이름 등 Path of Exile 2 관련 지식재산은 Grinding Gear Games의 것입니다. 패시브 트리 좌표·명칭 자료는 GGG의 `poe2-skilltree-export`와 PoE2DB에서 가져왔습니다.

## 변경 기록

- 2026-12-18: 3차(POB 2ec8a, Lv.93) · 4차(POB 2edbc, Lv.94) 구간 2개 추가 — 한손 묠니르 전환, 천둥신의 진노·원소 약화, 칼날 도관·자극·번개 노출, 분리(Rend)·격노(Berserk). 새로 쓰인 젬·고유·기초 장비 한글명을 PoE2DB 한국어 목록에서 확인해 추가(미확인 경고 0건). 구간 수 8 → 10. 첫 화면 최신 소식과 3무기 세트 개요를 2edbc 기준으로 갱신. 패시브 트리 도식은 2d5c5 기준임을 명시. 근거: POB XML, 유튜브 자동 자막(`twobyul-0oQLid5V5B4.ko.vtt`, `twobyul-QxUgKW1mi78.*.vtt`).
- 2026-12-16 (2): 제작 구역 추가. 투별 영상 `pqXJktKLwAY`(12/15, 국밥 밀리 장갑 제작)의 장갑·목걸이 제작 순서, 재료, 거래소 검색 링크, 주의사항, 제작 재료 용어 8개. 영상 자막 원본은 `assets/sources/twobyul-pqXJktKLwAY.*.vtt`.
- 2026-12-16: 구간별 공략 뷰 추가. 액트 1~6(서술 구간) 젬의 한글명 누락 버그 수정. 남아 있던 오역 정정(방어 방식, 혈액상실, 기절 준비 완료, 흘려보내기). 한 화면에서 젬·패시브·장비·전투를 모아 보고 필터로 나눠 볼 수 있습니다. 액트 1~3 스타터 구간을 실제 POB와 대조해 추가. 고유 장비 표기 오류 정정(신념의 망치 · 깊은 심연).
