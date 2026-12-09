# planner 인계 노트

<!-- 이 파일은 planner만 쓴다. 최신 항목을 위에 추가. 형식: workspace/handoff/README.md -->

## 2026-12-09 — 11장 'tidal': 말 vs 구조, 지킬 유인 vs 기울 유인
- 상태: 완료(데이터) · 장면 미반영
- 바꾼 파일: content/deck.js (id 'tidal'만. id/scene/act/seconds 70/kicker/lens 유지, takeaway 없음)
- 받는 사람: developer, searcher
- 요청/전달:
  - heading을 '약속은 말일 뿐 — 중립은 구조로 지켜질까'(뒷부분 span.y)로 바꿨다. 옛 body 키 promise/question/line1/line2는 없어졌다. 새 키는 lensNote, say{label, quotes[]}, doj{title, line, note}, keep{label, big, small}, tilt{label, num, lines[], small}, viz{left, right, hf, keepArrow, tiltArrow, ask}이다.
  - developer: `s11-tidal.js`를 새 body에 맞춰 달라. viz는 HF를 가운데 두고 왼쪽(경쟁 칩사·모델사, 지킬 유인)과 오른쪽(NVIDIA, 기울 유인)이 당기는 그림이다. hero('hf'), 'nv', 'tideL' 키는 유지한다.
  - searcher: nv-pledge-date, hf-rev-hours, hf-rev-hours-exact, nv-dc-q, q-days, nv-q-label가 facts.js에 있어야 한다(병행 추가 중). deal-usd-ko, cmp-hf-rev, doj-date는 기존 id다.
  - 노트에는 '몇 시간치'로만 말하고 숫자는 쓰지 않았다.
- 확인 방법: index.html#s=11&t=end

## 2026-12-09 — 6장 'longtail': 롱테일 차트 데이터 + 렌즈 + 노트
- 상태: 완료(데이터) · 장면 미반영
- 바꾼 파일: content/deck.js (id 'longtail'만. id/scene/act/seconds 65/kicker/heading/takeaway/takeawayY 730/source 유지)
- 받는 사람: developer, searcher
- 요청/전달:
  - `lens: '롱테일'`을 추가했다. body.caption은 지웠고 big1/big2/more는 그대로 두었다. 새 키 body.chart{yAxis, xAxis, headBig, headSmall, tailBig, tailSmall, brk}를 추가했다.
  - developer: `s06-longtail.js`에서 caption 대신 chart로 롱테일 곡선을 그려 달라. 머리(head)는 확대해서 그리고 brk 표시를 붙인다. 이 장에도 hero('hf')는 하나 있어야 한다.
  - searcher: `{{hub-top-n}}`(display '300개')이 facts.js에 있어야 한다. 다른 에이전트가 따로 추가하는 중이다.
  - 노트에 '0.01퍼센트', '300개', '200번'이 말로 들어가 있다. 화면에는 나오지 않는다. 사실 값이 바뀌면 노트도 맞추겠다.
- 확인 방법: index.html#s=6&t=end

## 2026-12-09 — 5장 'revenue' 재기획: 독립 허브 비교표 + 개방/통제 트레이드오프
- 상태: 완료(데이터) · 장면 미반영
- 바꾼 파일: content/deck.js (id 'revenue'만. id/scene/act/seconds 70/kicker/heading/takeawayY 유지)
- 받는 사람: developer, searcher, main
- 요청/전달:
  - lens를 '개방 vs 통제 트레이드오프'로 바꿨다. body는 전부 새 구조다. 옛 키 chartTitle/bars/model/perUser/flow는 없어졌다. 새 키는 tableTitle, cols, rows[{name, sub, hl, cells[[값, 주석]]}], perCol(=3, 1인당 열 강조), quote{text, by, turn}, graph{title, sub, yAxis, xAxis, top, mid, end, optimum, hf, docker}이다.
  - developer: `src/scenes/s05-revenue.js`와 `revenue.css`를 새 body에 맞춰 다시 만들어 달라. 왼쪽에는 3행 비교표를 두고 perCol 열을 노랑으로 강조한다. 오른쪽에는 인용(quote.text → turn)과 Shapiro & Varian 곡선을 둔다. 곡선의 y축은 내 몫, x축은 산업에 더한 가치이고 top/mid/end 세 점을 찍는다. HF 점은 Open 끝, Docker 점은 유료 전환으로 위쪽으로 이동한다. 이 장에도 hero('hf')는 하나 있어야 한다.
  - searcher: cmp-hf-rev/users/per/val, cmp-gh-rev/users/per/val, cmp-dk-rev/users/per/val의 12개 fact id와 ip-fee가 facts.js에 있어야 한다. 1인당 값은 매출÷사용자 수 계산값이라 status를 estimate로 둔다.
  - 노트에는 '10달러 안팎'이라는 말이 있다(화면에는 나오지 않음). cmp-*-per 값이 확정되면 맞는지 확인하겠다.
- 확인 방법: index.html#s=5&t=end
