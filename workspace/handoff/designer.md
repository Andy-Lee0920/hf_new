# designer 인계 노트

<!-- 이 파일은 designer만 쓴다. 최신 항목을 위에 추가. 형식: workspace/handoff/README.md -->

## 2026-12-09 · designer · 11장(tidal) 새 레이아웃 CSS
- 바꾼 파일: `src/styles/scenes/tidal.css`를 새로 썼다(옛 `.tcard`, `.c-g`, `.c-o`, `.l1`, `.l2` 삭제).
- 대상 DOM(developer 계약): `.lensnote`(920,106 w600), `.card.say`(80,160 w860) > `.slabel` + `.squotes` > `span.q`; 말풍선 꼬리는 ::before(초록 테두리)/::after(var(--card)) 삼각형, 왼쪽 60px·아래 방향. `.card.doj`(970,160 w550) > `.dtitle`/`.dline`/`.dnote`. `.card.inc.keep`(80,410) / `.card.inc.tilt`(1190,410), 330×250, flex column 세로 가운데 > `.ilabel`(알약) + keep `.ibig`/`.ismall`, tilt `.inum`/`.ilines`/`.ismall`. 가운데 이름표 `.vlab`(.hf/.nv), `.vask`.
- `.squotes`는 nowrap + overflow hidden: 860px 안에 한 줄로 안 들어가면 잘린다. 문구가 길면 planner에게 줄여 달라고 요청할 것.
- 최소 글자 14px. 새 토큰 없음. 모션 없음.

## 2026-12-09 · designer · 6장(longtail) SVG 롱테일 차트용 CSS
- 바꾼 파일: `src/styles/scenes/longtail.css`. `.cap` 규칙 삭제(캡션 제거됨).
- 추가: `.bignum.tail` = var(--mute)(#8E8E96). '≈ 50%' 숫자가 차트 꼬리 띠(var(--mute), 낮은 불투명도)와 같은 회색 계열. '49.6%'는 기존 `.y` 옐로 유지.
- 추가: `.ltsvg`(position absolute, overflow visible), `.ltsvg text`는 font-family inherit. 차트 색은 developer가 SVG 표현 속성으로 지정.
- 새 토큰 없음. 모션 없음.

## 2026-12-09 · designer · 5장(revenue) 새 레이아웃 CSS
- 바꾼 파일: `src/styles/scenes/revenue.css`를 새로 썼다(옛 bars/model/peruser 규칙 삭제).
- 대상 DOM(developer 계약): `.card.htable`(80,170 860×320) > `.ttitle`(+`.m`) + `.tgrid`(5열 그리드, `.th`/`.tname`/`.tc`/`.hl`/`.per`/`.perframe`), `.card.quote`(80,510 860×200) > `.qmark`/`.qtext`/`.qby`/`.qturn`(`b.y`), `.card.graph`(970,170 550×540) > `.gtitle`/`.gsub`/`svg.gsvg`(left24 top92, 500×430).
- `.graph` 배경은 rgba(22,22,28,.55) 반투명: 하늘 캔버스의 HF 별(≈1452,612)이 비친다.
- `.perframe`은 z-index 0(옐로 2px 테두리, rgba(255,210,30,.06) 배경, 약한 글로우), 셀은 z-index 1.
- 최소 글자 13px(표 보조·그래프 부제). 행 구분선은 모든 셀 하단 1px var(--line)(마지막 행 포함).
- 새 토큰 없음. 모션 없음(animator는 기존 --y, --mute 사용).
