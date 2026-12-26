# 2027 휴가 여행 초이스 🌏

2027년 7월 24일(토) ~ 7월 31일(토), 7박 8일 가족여행 준비 페이지입니다.
한 앱 안에서 **🇻🇳 하노이·하롱베이**, **🇹🇭 치앙마이**, **🇮🇹 이탈리아(로마·피렌체·피사·베네치아)**, **🇮🇹 이탈리아 2(상하이 1회 경유 가성비 항공 + 로마·소렌토·아말피·폼페이 남부)** 네 여행을 비교하고 골라 볼 수 있습니다.
3명(초등 아이 동반) 기준이며, GitHub Pages로 열리는 정적 페이지 한 장(`index.html`)으로 빌드 없이 배포됩니다.

주소: <https://hamting23-jpg.github.io/vietnam-family-trip/>

## 여행지 전환

- 상단 스위처 **🇻🇳 하노이 | 🇹🇭 치앙마이 | 🇮🇹 이탈리아 | 🇮🇹 이탈리아 2**와 **⚖️ 비교**로 그 자리에서 모든 탭(요약·지도·환율·예약·숙소·경비·현지 정보·명소·회화·일정·준비물·의견)이 바뀝니다. 360px 폰 폭에서는 스위처의 깃발을 숨기고 글자·여백을 줄여 한 줄에 다 들어갑니다(문서 가로 넘침 0px).
- 마지막으로 고른 여행지는 `localStorage`(`trip_choice_dest`)에 저장되고, 주소로도 바로 열 수 있습니다: `?dest=chiangmai` 또는 `#chiangmai`, `?dest=italy` 또는 `#italy`, `?dest=italy2` 또는 `#italy2`(별칭 `ita2`·`it2`·`south`).
- 네 여행의 날씨·비행시간·이동 난이도·예산·아이 코스·한 줄 추천은 **⚖️ 비교** 섹션(`#compare`)에 나란히 정리했습니다(데스크톱 다섯 열: 항목 + 네 곳).
- 회화·체크리스트·경비 계산기·의견·환율 캐시는 여행지별로 저장 키가 분리되어 서로 섞이지 않습니다.

## 페이지에 담긴 것 (네 여행 공통)

1. **D-Day 배지** — `2027-07-24` 출발 기준으로 자동 계산.
2. **📊 요약 (#summary)** — Day 1~8 일정을 장소 · 소요시간 · 이동수단 · 참고사항 표로. 아래 **요약 일정 이미지 저장** 버튼은 폰 세로 화면(1080px 폭)에 맞춘 PNG를 Canvas로 그려 내려받습니다(하노이 `하노이_7박8일_일정요약.png`, 치앙마이 `치앙마이_7박8일_일정요약.png`, 이탈리아 `이탈리아_7박8일_일정요약.png`, 이탈리아 2 `이탈리아2_남부_7박8일_일정요약.png`). KTFlow 폰트로 그립니다.
3. **🗺️ 동선 지도 (#map)** — OpenStreetMap + Leaflet. 전체 탭 + Day 1~8 탭, 방문 순서 점선, 핀/목록 연동.
4. **💱 환율 계산기 (#money)** — 하노이 `VND ↔ KRW`, 치앙마이 `THB ↔ KRW`, 이탈리아·이탈리아 2 `EUR ↔ KRW`. 자동 환율(open.er-api.com)로 양방향 계산, 기본 환율은 2026-12-26 기준(VND 1동=0.05149원, THB 1밧=39.34원, EUR 1유로=1,430.62원). 물가표·암산 팁도 여행지별.
5. **항공 & 숙소 · 예약 알림 타임라인 (#booking)** — 여행지별 준비 현황과 D-Day 타임라인. 이탈리아는 부산→인천→로마 IN / 베네치아 OUT, 이탈리아 2는 부산–상하이(FCO 왕복) 경유 항공편 비교 카드(중국동방·중화항공·중국국제항공·캐세이퍼시픽 + 인천 직항 대안), 환승 팁, ETIAS·EES 최신 상태(2026-12 기준)를 포함합니다.
6. **숙소 구역 비교 (#stay)** — 하노이 3곳(호안끼엠 / 서호·롯데몰 / 하롱베이 크루즈), 치앙마이 4곳(올드타운 / 님만해민 / 핑강·리버사이드 / 항동 가족 리조트), 이탈리아 7곳(로마 테르미니 / 몬티·에스퀼리노 / 나보나·판테온 / 피렌체 SMN역 / 피렌체 두오모 / 베네치아 산타루치아 / 베네치아 메스트레), 이탈리아 2 8곳(로마 테르미니 / 몬티·에스퀼리노 / 나보나·판테온 / 소렌토 타소 광장 / 소렌토 마리나 그란데·산탄넬로 / 살레르노 / 나폴리 첸트랄레 역(주의) / 로마 피우미치노 공항권).
7. **3인 예상 경비 계산기 (#budget)** — 여행지별 항목·프리셋, 슬라이더/입력값, 3인 합계·1인당·하루 평균·현지 통화 환산. (표준 프리셋: 하노이 585만원, 치앙마이 518만원, 이탈리아 1,114만원, 이탈리아 2 906만원 — 모두 2026년 12월 기준 추정. 이탈리아 2는 이탈리아 1보다 약 208만원 절약 메모 포함)
8. **현지 정보 (#about)** — 날씨, 공항 이동, 숙소 위치, 아이 코스, 안전·예절. 이탈리아는 6카드(솅겐 무비자·ETIAS·EES / 나소네·폭염 / 고속열차 / 소매치기·ZTL / 복장·사전예약 / 콘센트·화장실·시차 7시간). 이탈리아 2는 6카드(무비자·ETIAS·EES + 상하이 240시간 무비자 경유 / 폼페이 그늘 없음·바다 수영·아쿠아슈즈·멀미약 / 아말피 해안 페리·기차·버스 / 소매치기·ZTL·렌터카 비추천 / 남부 투어 유형 비교(한국인 버스투어 vs 자유 기차+페리) / 콘센트 C·F·L·화장실·시차 7시간).
9. **🏛️ 명소 (#spots)** — 여행지별 12곳. 실사진(`assets/spots/`, `assets/spots-cnx/`, `assets/spots-ita/`, `assets/spots-ita2/`), 입장료·어린이 기준, 아이 동반 장점, 2026년 10~12월 확인 최신 변동·주의사항, 사진 출처·라이선스. 이탈리아 2는 로마 5곳(콜로세움 / 포로 로마노·팔라티노 / 바티칸 박물관·시스티나 / 성 베드로 대성당·돔 / 판테온) + 폼페이·베수비오 + 소렌토·포지타노·아말피 + 카프리 + 나폴리.
10. **🗣️ 회화 (#phrase)** — 베트남어 20문장 / 태국어 20문장 / 이탈리아어 20문장(이탈리아 2는 페리·바다·멀미·식당 실전 문장 포함). 큰 글씨 보여주기 모달, `vi-VN`·`th-TH`·`it-IT` 음성(지원 기기).
11. **일정 (#itinerary)** — Day 1~8 카드(날짜·테마·시간별 일정)와 **일정 요약 복사** 버튼(클립보드).
12. **준비물 체크리스트 (#checklist)** — 하노이 38항목 / 치앙마이 39항목 / 이탈리아 40항목 / 이탈리아 2 42항목. 체크·직접 추가·삭제(되돌리기) + `localStorage` 저장.
13. **가족 의견 (#vote)** — 여행지별 질문 2~3개(하노이: 하롱베이·닌빈 / 치앙마이: 엘리펀트 네이처 파크·도이인타논 / 이탈리아: 피사 반나절·베네치아 곤돌라 / 이탈리아 2: Day 6 목적지(포지타노·아말피 vs 카프리)·베수비오 화산·귀국 환승 1박).
14. **⚖️ 비교 (#compare)** — 네 여행 카드 + 7줄 비교표(날씨, 비행시간·경유, 예산, 아이 흥미, 이동 난이도, 회화, 한 줄 추천) + 바로 보기 버튼.
15. **폰 바탕화면 앱(PWA)** — `manifest.json` + `sw.js`. **이전에 홈 화면에 추가해 둔 아이콘**은 지우고 다시 추가하면 새 콘텐츠로 바뀝니다.

## 폰트

- 모든 UI에 **KTFlow**(`assets/fonts/KTFlow-Medium/Bold/Black.ttf`)를 `@font-face`로 선언해 적용했습니다. 외부 웹폰트는 불러오지 않습니다.
- 요약 PNG Canvas도 KTFlow로 그립니다.

## 고치거나 채우는 방법

- **출발일**: `index.html`의 `var TRIP_START = '2027-07-24';`
- **일정·지도 핀**: `HANOI_DAYS`(하노이)·`CNX_DAYS`(치앙마이)·`ITALY_DAYS`(이탈리아)·`ITALY2_DAYS`(이탈리아 2) 배열의 `spots`에 `{ n, c, lat, lng, d, w, dur, mv }`를 넣으면 지도·목록·요약표·요약 PNG가 함께 바뀝니다. `c`는 `airport` / `stay` / `sight` / `food` / `move`.
- **여행지별 정적 섹션**(예약·숙소·현지 정보·명소·의견·히어로): `index.html` 아래쪽 `<template id="tpl-hanoi-*">`, `<template id="tpl-chiangmai-*">`, `<template id="tpl-italy-*">`, `<template id="tpl-italy2-*">`를 고칩니다.
- **여행지별 문구·환율·경비·체크리스트·회화**: 스크립트의 `TRIPS.hanoi` / `TRIPS.chiangmai` / `TRIPS.italy` / `TRIPS.italy2` 설정과 `CNX_*`·`HANOI_*`·`ITALY_*`·`ITALY2_*` 데이터 배열.
- **빌드(작업 폴더)**: `work/build/`의 `build.py`가 `old.css + new.css + body.html + app.js + hanoi-data.js + italy-data.js + italy2-data.js`와 `italy2-*.html`·`italy-*.html`, `cnx-*.html`, `hanoi-*.html` 템플릿을 합쳐 `repo/index.html`을 만듭니다.
- **캐시 버전**: 배포 후 홈 화면 앱에 바로 반영하려면 `sw.js`의 `CACHE` 값을 올립니다(현재 `tripchoice2027-v3`).
- **저장 키**: 하노이 `vn2027.checklist.v3`(v2에서 자동 이전)·`vn2027.budget.v2`·`vn2027.vote.*`·`vn2027.fx.v1` / 치앙마이 `cm2027.checklist.v1`·`cm2027.budget.v1`·`cm2027.vote.*`·`cm2027.fx.v1` / 이탈리아 `it2027.checklist.v1`·`it2027.budget.v1`·`it2027.vote.*`·`it2027.fx.v1` / 이탈리아 2 `it2_2027.checklist.v1`·`it2_2027.budget.v1`·`it2_2027.vote.*`·`it2_2027.fx.v1` / 공통 `trip_choice_dest`.
- **색·분위기**: `:root` 변수 + `body[data-dest="chiangmai"]`(초록 산림·등불·올드타운 벽돌 톤), `body[data-dest="italy"]`(로마 트라버틴·테라코타·토스카나 올리브 톤), `body[data-dest="italy2"]`(아말피 코발트 바다·레몬·베수비오 톤) 오버라이드.

## 배포

GitHub Pages: `Settings → Pages → Source: Deploy from a branch → main / (root)`.

## 사진·일러스트 출처

치앙마이 히어로 일러스트(`assets/hero-chiangmai.jpg`, `hero-chiangmai-mobile.jpg`), 이탈리아 히어로 일러스트(`assets/hero-italy.jpg`, `hero-italy-mobile.jpg`), 이탈리아 2 히어로 일러스트(`assets/hero-italy2.jpg` 1600×800, `hero-italy2-mobile.jpg` 828×1472 — 포지타노 절벽 마을·레몬·코발트 바다·전망 테라스의 가족), 앱 아이콘(`assets/icon-*.png`)은 이 페이지용으로 새로 만든 AI 생성 이미지입니다. 하노이 히어로는 기존 이미지 그대로입니다.

치앙마이 명소 사진은 모두 Wikimedia Commons에서 내려받아 `assets/spots-cnx/`에 넣었습니다.

| 파일 | 장소 | 원본 | 저자 | 라이선스 |
|---|---|---|---|---|
| doi-suthep.jpg | 왓 프라탓 도이수텝 | Wat Phra That Doi Suthep (I).jpg | Supanut Arunoprayote | CC BY 4.0 |
| doi-inthanon.jpg | 도이인타논 왕실 정원·쌍파고다 | Naphamethinidon, Naphaphonphumisiri near summit of Doi Inthanon.jpg | Lester Mathias Andersson | CC BY-SA 3.0 |
| elephant-nature-park.jpg | 엘리펀트 네이처 파크 | Elephanteaux d'Asie (Elephant nature park, Thaïlande).jpg | Christelle EL JAMALI | CC BY 4.0 |
| night-safari.jpg | 치앙마이 나이트 사파리 | Chiang Mai Night Safari Savanna Safari.JPG | KungDekZa | CC BY-SA 3.0 |
| chiang-mai-zoo.jpg | 치앙마이 동물원 수족관 | DGJ 4371 - Chiang Mai Aquarium and Zoo (3739257764).jpg | Dennis G. Jarvis | CC BY-SA 2.0 |
| wat-chedi-luang.jpg | 왓 체디루앙 (야경) | Wat Chedi Luang, Night, Chiang Mai, Thailand.jpg | Vyacheslav Argenberg | CC BY 4.0 |
| tha-phae-gate.jpg | 선데이 워킹 스트리트 | Chiang Mai Sunday Night Market 1.jpg | Christophe95 | CC BY-SA 4.0 |
| wat-phra-singh.jpg | 왓 프라싱 | Chiang Mai - Wat Phra Singh - 0001.jpg | Stefan Fussan | CC BY-SA 3.0 |
| nimman.jpg | 원님만 (One Nimman) | One Nimman.jpg | F.Borromini | CC BY-SA 4.0 |
| night-bazaar.jpg | 치앙마이 나이트 바자 | Chiang Mai Night Bazaar in 2018.jpg | Christophe95 | CC BY-SA 4.0 |
| warorot.jpg | 와로롯 시장 | Warorot market 1.jpg | Christophe95 | CC BY-SA 4.0 |
| huay-tung-tao.jpg | 후아이퉁타오 호수 | Huay Tueng Thao Hutjes P1300374a.jpg | FredTC | CC BY-SA 4.0 |

하노이 명소 사진(`assets/spots/`)은 2026-12-02 업데이트 당시의 Wikimedia Commons 사진과 출처 표기를 그대로 유지했습니다.

이탈리아 명소 사진은 모두 Wikimedia Commons에서 내려받아 `assets/spots-ita/`에 넣었습니다.

| 파일 | 장소 | 원본 | 저자 | 라이선스 |
|---|---|---|---|---|
| colosseum.jpg | 콜로세움 | Colosseum in Rome, Italy - April 2007.jpg | Diliff | CC BY-SA 2.5 |
| roman-forum.jpg | 포로 로마노 & 팔라티노 언덕 | Foro Romano Musei Capitolini Roma.jpg | Wolfgang Moroder | CC BY-SA 3.0 |
| vatican-museums.jpg | 바티칸 박물관 (나선형 계단) | Spiral staircase in the Vatican Museums from bottom 02.jpg | Wilfredo Rodríguez (Wilfredor) | CC0 |
| st-peters.jpg | 성 베드로 대성당 | Basilica di San Pietro in Vaticano September 2015-1a.jpg | Alvesgaspar | CC BY-SA 4.0 |
| pantheon.jpg | 판테온 | Pantheon Rom 1 cropped.jpg | Rabax63 | CC BY-SA 4.0 |
| trevi-fountain.jpg | 트레비 분수 | Trevi Fountain, Rome, Italy 2 - May 2007.jpg | Diliff | CC BY 3.0 |
| florence-duomo.jpg | 피렌체 두오모 | Florence Duomo from Michelangelo hill.jpg | Petar Milošević | CC BY-SA 4.0 |
| accademia-david.jpg | 아카데미아 미술관 (다비드) | Accademia David Florence 04 2024 6058 5x7.jpg | Mariordo | CC BY-SA 4.0 |
| uffizi.jpg | 우피치 미술관 | Florence - Uffizi from Arno.jpg | Ingo Mehling | CC BY-SA 4.0 |
| pisa-tower.jpg | 피사의 사탑 | The Duomo and Tower of Pisa at sunrise.jpg | MHoser | CC BY-SA 4.0 |
| st-marks-basilica.jpg | 산 마르코 대성당 | Piazza San Marco, Basilica di San Marco, Venezia-22.jpg | Raimond Spekking | CC BY-SA 4.0 |
| doges-palace.jpg | 두칼레 궁전 | (Venice) Doge's Palace facing the sea.jpg | Didier Descouens | CC BY-SA 4.0 |

이탈리아 2 명소 사진은 모두 Wikimedia Commons에서 내려받아 `assets/spots-ita2/`에 넣었습니다(이탈리아 1과 겹치는 로마 5곳은 다른 사진으로 새로 받았습니다).

| 파일 | 장소 | 원본 | 저자 | 라이선스 |
|---|---|---|---|---|
| colosseum.jpg | 콜로세움 | A daytime view of Colosseum, Rome 1.jpg | Sanjib Chaudhary | CC BY-SA 4.0 |
| roman-forum.jpg | 포로 로마노 & 팔라티노 언덕 | 0 Forum romain et Voie Sacrée vus du Tabularium.JPG | Jean-Pol GRANDMONT | CC BY 4.0 |
| vatican-sistine.jpg | 바티칸 박물관 & 시스티나 예배당 | Chapelle sixtine.jpg | Antoine Taveneaux | CC BY-SA 3.0 |
| st-peters.jpg | 성 베드로 대성당 & 돔 전망대 | St Peter's Square, Vatican City - April 2007.jpg | Diliff | CC BY-SA 3.0 |
| pantheon.jpg | 판테온 | Pantheon in Rome 44.jpg | Robinhood50 | CC BY-SA 4.0 |
| pompeii.jpg | 폼페이 유적 | Forum (Pompeii) and the Vesuvio.jpg | Commonists | CC BY-SA 4.0 |
| vesuvius.jpg | 베수비오 화산 (Gran Cono) | Parco nazionale vesuvio.jpg | The Dronaut | CC BY-SA 4.0 |
| sorrento.jpg | 소렌토 · 마리나 그란데 | View of Marina Grande from SS145 at golden hour, Sorrento, 2010.jpg | DimiTalen | CC0 |
| positano.jpg | 포지타노 | View of Positano.jpg | Alexis Lours | CC BY 4.0 |
| amalfi.jpg | 아말피 대성당 & 해안 | Duomo (Amalfi) 01.jpg | Bernard Gagnon | CC BY 4.0 |
| capri.jpg | 카프리 · 파랄리오니 | Faraglioni in Capri 15.jpg | Abxbay | CC BY-SA 4.0 |
| naples.jpg | 나폴리 · 갈레리아 움베르토 1세 | DSF1233napoli galleria.jpg | Fotograf-ralph-oliver | CC BY-SA 4.0 |

명소 사진은 1000×625(16:10)로 잘라 저장했습니다. CC BY·CC BY-SA 사진은 저자·라이선스를 카드와 이 표에 적었습니다.

## 확인 기준

- 하노이: 2026년 10~12월 확인 자료.
- 치앙마이: 2026년 11~12월 확인 자료(태국관광청·태국 국립공원청 요금표, 치앙마이 동물원·수족관, 나이트 사파리, 엘리펀트 네이처 파크 공식 예약 페이지, 치앙마이시 안내, 2026년 11~12월 현지 가이드). 환율 기본값 2026-12-26.
- 이탈리아: 2026년 10~12월 확인 자료 — Parco archeologico del Colosseo, Musei Vaticani, Basilica di San Pietro, Musei Italiani(판테온), Fontana di Trevi, Opera di Santa Maria del Fiore, Galleria dell’Accademia, Gallerie degli Uffizi, Opera della Primaziale Pisana, Procuratoria di San Marco, Fondazione Musei Civici di Venezia(두칼레), Trenitalia·Italo, 유럽연합(ETIAS·EES)·이탈리아 보건부 폭염 자료. 환율 기본값 2026-12-26(1유로=1,430.62원).
- 직항 스케줄(에어부산·이스타항공 주 6~7회)은 2026년 12월 기준이며 2027년 여름 운항 계획·운임은 미확인입니다. 이탈리아 노선(김해–인천 대한항공, 인천–로마 대한항공 KE931·아시아나 OZ561·티웨이 TW405, 인천–밀라노 대한항공·아시아나)도 2026년 12월 조회 기준이며 **2027년 여름 스케줄·운임은 미확인**입니다.
- 이탈리아 2: 2026년 10~12월 확인 자료 — Parco archeologico di Pompei(2026·2027 요금표), Parco Nazionale del Vesuvio(Gran Cono €10·온라인 전용·30일 전), Musei Vaticani·Basilica di San Pietro, Parco archeologico del Colosseo, Musei Italiani(판테온), Musei e Parchi archeologici di Capri(블루 그로토 €6+쪽배 €12), Duomo di Amalfi, EAV(서컴베수비아나 €2.60/€3.30/€4.60·캄파니아 익스프레스 운휴), SITA Sud 5070, NLG·Alilauro·Caremar 페리 요금(2026 여름), Trenitalia·Italo. 항공은 2026-12-26 조회 기준 — KE2071·MU5044·MU787·MU788·MU5043(중국동방), CI75·CI76(중화항공), 중국국제항공, 캐세이퍼시픽, KAYAK 최저가·계절 중간값. **2027년 7월 운임·운항편은 미확인(추정치)**. 중국 240시간 무비자 경유는 2026-08-20 중국 국가이민관리국 공지 기준.
- 이탈리아 2의 날씨(소렌토 29℃·로마 31℃·폼페이 35~38℃)와 숙소 요금은 2026년 여름 성수기 감각의 대략치이며, 2027년 실제 요금은 미확인입니다.
- 베네치아 접근료(Contributo di Accesso)는 2027년 7/24·25·30·31 등 적용 예정일이 발표됐지만(2026-12 기준), 2027년 요금·세부 규정은 2026-12-31까지 공지 예정입니다.

## 주의

공개 페이지입니다. 이름·연락처·생년월일 같은 개인정보는 넣지 않습니다(‘3명·초등 아이 동반’으로만 표기).
지도 타일 © OpenStreetMap contributors. 환율은 참고용이며, 비행시간·요금·운영시간·입국 규정은 시점에 따라 달라지므로 예약 전에 공식 안내를 다시 확인하세요.
