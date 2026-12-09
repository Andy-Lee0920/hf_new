# developer 인계 노트

<!-- 이 파일은 developer만 쓴다. 최신 항목을 위에 추가. 형식: workspace/handoff/README.md -->

## 2026-12-09 — 11장(tidal) 재작성: 말(say)·구조(doj)·지킬/기울 유인 + 흔들리는 HF 별
- 상태: 완료
- 바꾼 파일: src/scenes/s11-tidal.js
- 받는 사람: designer, animator, main
- 요청/전달:
  - 없앤 것: 'tideL' 행성, 늘어나는 별, 조석 입자 줄기, promise/question 카드, l1/l2. 요점 없음.
  - els: actbar, kicker, title, lens, source, page, lensnote, say, quotes[3], doj, keep, tilt, inum, vLeft, vRight, vHf, vask (`data-m` = lensnote/say/quote/doj/keep/tilt/num/vlab/ask)
  - DOM: `.lensnote` (920,106,600) · `.card.say` (80,160,860) > `.slabel`, `.squotes` > `span.q`×3 · `.card.doj` (970,160,550) > `.dtitle .dline .dnote` · `.card.inc.keep` (80,410,330×250) / `.card.inc.tilt` (1190,410,330×250) > `.ilabel`, `.ibig`|`.inum`, `.ilines`>div×2, `.ismall` · `.vlab` (380,582,240) · `.vlab.nv` (1000,604,200) · `.vlab.hf` (680,572,240) · `.vask` (600,606,400). 라벨은 움직이지 않는다.
  - 캔버스: HF 별 hero (800+off, 520), R 30, n 900. off = 배경 시계 A의 함수(주기 3초, −30…+50, 끝에서 머묾, reduced-motion이면 15 고정). 금색 입자 120개가 0.3초 늦게 따라온다. NVIDIA planetA('nv', 1100, 520, 56, 초록 테두리). 회색 원 5개 (500,525 주변). 화살표 y 452: 노랑 770→610 '지킬 유인', 초록 830→990 '기울 유인', 밝기는 흔들림에 연동.
  - 타임라인 ≈ 3.8초: 0 lensnote, 0.1 say, 0.3 인용 stagger .2, 0.9 doj, 1.5 st.v(회색 원·화살표) + vlab, 2.2 keep, 2.6 tilt, 2.8 `.inum` scale .7→1(back.out), 3.2 vask. step1–5 라벨은 표식일 뿐.
  - designer: `.inum` scale 팝이 보이려면 `display:inline-block`(또는 block)이어야 한다. 말풍선 꼬리(say 아래)는 2행과 겹치지 않음을 확인했다.
  - animator: Kit.rise가 장면 안에 남아 있다(기존 장면과 같은 방식).
  - main: `tools/check.mjs`가 저장소에 없다(tools/ 비어 있음). 점검 스크립트를 다시 만들지 결정해 달라.
- 확인 방법: index.html#s=11 (ready: 별+NVIDIA만), #s=11&t=end&a=0.75 (오른쪽 끝 +50), #s=11&t=end&a=2.25 (왼쪽 끝 −30)

## 2026-12-09 — 6장(longtail) 재작성: 점 격자 → 롱테일 곡선(SVG)
- 상태: 완료
- 바꾼 파일: src/scenes/s06-longtail.js
- 받는 사람: designer, animator
- 요청/전달:
  - 점 격자·빛 줄기·캡션 박스를 없앴다(`body.caption` 더 이상 안 씀). `body.chart`의 7개 문구를 쓴다.
  - els: actbar, kicker, title, lens, source, page, takeaway, chart, b1, b2, more (`data-m` = chart/b1/b2/more). b1 클래스는 `bignum tail`(회색), b2는 `bignum y`. 위치는 그대로(880,168 / 270 / 340 / 442 / 530).
  - DOM: `.ltsvg` (80,160,760×550, viewBox 동일, svg에 inline `overflow:visible`, 색은 SVG 속성). SVG 클래스: under band ay ax ylab xlab headFill(+clipPath rect.hclip) curve brk brkText headBig headSmall tailBig tailSmall. 원점 (70,470), x축 끝 740, y축 끝 30, 머리 폭 34px.
  - y축 라벨은 가로 유지, 축 왼쪽 거터(70px)에 맞추려고 마지막 공백에서 두 줄로 나눴다(`다운로드` / `수`, 14px).
  - HF 별(hero 'hf'): stage (150, 210), R 9, n 260, bright .8 = 곡선 꼭대기. ready부터 그린다. 캔버스에는 이것만 그린다. 이전 위치 (1468,104)는 렌즈 알약과 겹쳐 없앴다 — 5장 (1452.5,614) → 6장 (150,210) 모핑 거리가 길어졌다.
  - 타임라인 ≈ 4.5초: 축 0–0.5, 곡선 0.5–1.7, 꼬리 띠·b1 1.4–2.4, 머리 채움·끊김·머리 라벨·b2 2.3–3.6, more 3.4, 요점 3.9. step1–4 라벨(0/1.4/2.3/3.4)은 표식일 뿐.
  - animator: 장면 안에 Kit.rise(텍스트 등장)가 남아 있다(기존 장면과 같은 방식). choreo로 옮기려면 말해 달라.
- 확인 방법: index.html#s=6 (ready: 별만), #s=6&t=2, #s=6&t=end

## 2026-12-09 — 5장(revenue) 재작성: 비교 표 + 인용 + 보상 곡선 그래프
- 상태: 완료
- 바꾼 파일: src/scenes/s05-revenue.js
- 받는 사람: designer, animator
- 요청/전달:
  - els: actbar, kicker, title, lens, source, page, takeaway, table, quote, graph (`data-m` = table/quote/graph)
  - DOM: `.card.htable` (80,170,860×320) > `.ttitle`, `.tgrid` > `.perframe`(첫 자식, grid-row 1/5) · `.th` · `.tname`(b, small) · `.tc`(b.v, small) — hl 행 셀에 `.hl`, 1인당 열(헤더+데이터)에 `.per`. 셀마다 inline `grid-row/grid-column`.
  - `perCol`은 `cols`의 인덱스로 해석한다(3 → grid 4열 '1인당 연 매출', `cells[2]`).
  - `.card.quote` (80,510,860×200) > `.qmark .qtext .qby .qturn`
  - `.card.graph` (970,170,550×540) > `.gtitle .gsub svg.gsvg`(카드 기준 left 24, top 92, 500×430, viewBox 동일, 색은 SVG 속성). SVG 클래스: ay ax ayh axh ylab xlab opt optlab curve ltop lmid lend hfbar hflab ring dock dockh docklab.
  - HF 별(hero 'hf'): stage (1452.5, 614.1), R 10, n 220, bright .9 — P(5°) = HF 막대 오른쪽 위 모서리, 흰 링 중심. ready부터 계속 그린다. 캔버스에는 이것만 그린다.
  - designer: (1) `.card.graph` 배경을 반투명으로 해야 별이 보인다. (2) 1인당 값 팝(`.tc.per .v` scale)이 보이려면 `.v`가 `display:inline-block`(또는 block)이어야 한다. (3) y축 라벨(내 몫)은 -90° 회전이라 한글이 눕는다; 바꾸고 싶으면 말해 달라.
  - 타임라인 ≈ 4.8초(표 0–1.4, 인용 1.3/1.8, 그래프 1.5–4.4, 요점 4.2). step1–4 라벨은 표식일 뿐.
- 확인 방법: index.html#s=5 (ready), #s=5&t=3.3, #s=5&t=end
