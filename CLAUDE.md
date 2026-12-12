# CLAUDE.md — Hugging Face 15분 웹 발표

경영학 수업 Digital & Platform Business 기말 발표. 플랫폼 분석 관점으로 Hugging Face를 다룬다.
상세 목표, 청중, 스토리, 열린 질문은 `workspace/brief.md`에 있다. 결정이 바뀌면 brief를 먼저 고친다.

## 고정 제약
- 15분, 한국어(고유명사와 업계 용어는 영어)
- 논리 좌표는 **1600×900**이다. 스테이지를 `scale()`로 창에 맞추고 여백은 레터박스로 채운다. 모든 좌표와 크기는 1600×900 기준으로 쓴다.
- **로컬 서버로 실행한다**: 프로젝트 루트에서 `python -m http.server 8000` → `http://localhost:8000/`(덱 진입점 `index.html`). JSON은 `fetch`로 읽어도 된다. ES module(`type="module"`)은 쓰지 않고, 전역 네임스페이스와 순서대로 둔 `<script>` 태그로 구성한다. 인터넷 없이 동작해야 한다.
- 외부 의존성은 **GSAP(`vendor/gsap.min.js`)만** 쓴다. npm, 빌드 도구, 프레임워크, CDN은 쓰지 않는다. 폰트는 `assets/fonts/` 로컬 파일로 둔다.

## 구조
- `content/`에는 내용만 둔다: `deck.js`(window.DECK, 장 순서·문구·노트·seconds), `facts.js`(window.FACTS)
- `src/core/`: 스테이지, 내비게이션 상태 기계, 유틸
- `src/fx/`: 재사용 시각 효과(particles.js 등)
- `src/core/`: `util.js`(Util, `Scenes` 레지스트리, `Facts.get/text`), `stage.js`(1600×900 스케일, 레터박스, 커서 숨김), `deck.js`(장 생성, 상태 기계, 키·클릭, 해시), `stage.css`. 새 장은 `content/deck.js`에 항목을 추가하고, 장면 파일과 CSS를 `index.html`에 등록한다.
- `src/scenes/sNN-<id>.js`: 장면 하나에 파일 하나. `Scenes.register(id, { build(root, slide, ctx) → { tl, els } | { ctl } })`. `build`는 async여도 된다. 보통은 멈춘 GSAP 타임라인 `tl`을 돌려주고, 특수한 장(1장 = 콜드 오픈)만 직접 제어기 `ctl`(ready/done/play/skip/seek/leave)을 돌려준다. `ctx`는 `{ index, fact, text, stage }`. 내용 고유 연출만 넣는다.
- `src/motion/`: 등장·강조 모션. `Motion.choreo(id, (tl, els, ctx) => …)`로 등록하고, 엔진이 `build` 직후 `Motion.apply(id, tl, els, ctx)`를 호출해 같은 `tl`에 트윈을 추가한다(`window.Motion`이 없으면 건너뛴다).
- `tools/`: 개발용 Node 점검 스크립트(`node tools/check.mjs`). npm 의존성은 없다.
- `src/styles/`: `base.css`(토큰), `scenes/<id>.css`(장면 id로 범위 지정)
- `workspace/`: 기획·리서치용. 발표에서 로드하지 않는다.
- `src/coldopen/`: 콜드 오픈 모듈(아래 '콜드 오픈' 절). 1장 장면 `src/scenes/s01-title.js`가 이 모듈을 자기 시계로 쓴다.

## 발표 규칙(반드시 지킬 것)
1. **장 사이 전환은 모핑이다**(2026-12-08 사용자 요청: 끊김 없이 자연스럽게). 1.2초 동안:
   - 하늘의 큰 천체는 키를 가진 **액터**다. HF 별 `Cosmos.hero()`(키 'hf', 1장에서는 콜드 오픈 별 (800, 180), R 34에서 출발), 행성 `Cosmos.planetA(g, key, …)`(NVIDIA = 'nv', 11장 왼쪽 = 'tideL'). 액터는 이전 장의 자세(위치·크기·늘어남·테두리 색)에서 새 장의 자세로 이어서 움직인다. 새 장에만 있는 액터는 화면 밖에서 들어오고, 이전 장에만 있던 액터는 화면 밖으로 나간다.
   - 나머지 하늘(궤도·점·흐름)은 교차 페이드하고, 배경 별은 HF 별과 반대 방향으로 살짝 흐른다(패럴랙스).
   - 슬라이드 DOM도 교차 페이드한다. 이전 장은 흐려지며(blur) 사라지고, 새 장은 선명해지며 나타난다. 별·행성 이름표는 `Cosmos.arrive`로 도착 뒤에 나타난다.
   - 같은 천체는 모든 장에서 같은 키를 쓴다. 2~15장에는 hero가 반드시 하나씩 있어야 한다.
2. **장 하나에 타임라인 하나, 클릭 한 번에 끝까지 연속 재생한다.** 장 안에서 단계별로 멈추지 않는다(2026-12-08 사용자 재확인). 장면 코드의 `step1`… 라벨(`Kit.stepper`)은 연출 순서를 나누는 표시일 뿐이고, 엔진은 그 자리에서 멈추지 않는다. 예외: 장면이 `stops: ['label']`을 돌려주면 그 라벨에서 클릭 단계가 하나 더 생긴다(2026-12-12 사용자 요청, 3장의 Hub 강조).
3. 상태 기계는 `ready → playing → done`이다. 입력별 동작:
   - → / Space / PageDown / Enter / **화면 오른쪽 절반 클릭**: ready에서는 재생, playing에서는 끝으로 건너뛰기, done에서는 다음 장으로 넘어가며 **그 장의 애니메이션이 자동 재생**된다(모핑 시작 0.35초 뒤)
   - ← / PageUp / **화면 왼쪽 절반 클릭**(2026-12-09 사용자 요청): ready에서는 이전 장의 done으로(모핑, 자동 재생 없음), 그 밖에서는 현재 장의 ready로 되감기
   - R 다시 재생, Home/End 처음/끝 장, **G 전체 보기**(타일 클릭 또는 ←→↑↓ + Enter, Esc/G 닫기), **N 발표자 노트**(창 하단, 스테이지 밖), F 전체 화면
4. **결정성**: 단계가 바꾸는 모든 것은 `tl.time()`의 순수 함수다. 예외로 **배경 시계 `A`**(장을 보여 준 뒤 흐른 초)는 반짝임·맥동·공전·입자 흐름 같은 상시 연출에만 쓴다(내용·배치를 바꾸지 않는다). `Math.random()`, `Date.now()`는 쓰지 않고 난수는 시드 RNG(`Cosmos.rng` = `ColdParticles.mulberry`)를 쓴다. seek·건너뛰기·되감기 어느 경로로 가도 같은 내용 프레임이 나와야 한다.
5. 해시 `#s=N`(1부터), `#s=N&p=1`(done 상태), `#s=N&t=end`, `#s=N&t=<초>`, `&a=<초>`(배경 시계 고정, 스크린샷 비교용). 해시는 이동할 때마다 갱신된다.
6. **이것은 발표 슬라이드다. 동영상 플레이어가 아니다.** 재생·건너뛰기 버튼, 시간 슬라이더, 진행 막대, 시간 표시, 안내 토스트를 두지 않는다. 상단 '막 진행 표시줄'(오프닝·1막…결론)은 목차 표시이며 허용한다. 전체 보기(G)와 노트(N)는 발표자가 켤 때만 보인다. 예외: 창 좌하단의 **전체 보기 버튼**(2026-12-12 사용자 요청)은 커서와 함께 2초 뒤 숨고, 전체 보기 타일은 `assets/thumbs/sNN.jpg` 썸네일(각 장 done 상태 캡처, 480px)을 쓴다. 장 내용을 바꾸면 썸네일도 다시 캡처한다. 커서는 2초 동안 움직임이 없으면 숨긴다. 클릭을 가로채야 하는 요소(15장 투표 등)는 `data-click` 속성을 단다.

## 2장 이후 공통 구조
- `src/core/kit.js`(`Kit`): `frame()`이 막 표시줄·키커·제목(+`titleTag`)·렌즈 알약·출처·쪽번호·요점(`takeaway`, `takeawayY`)을 만든다. `box()`는 1600×900 좌표 배치, `rise()`는 등장 트윈, `counter()`는 카운트업 문자열, `stepper()`는 단계 라벨.
- `src/fx/cosmos.js`(`Cosmos`): 스테이지 맨 아래 공용 캔버스 `#sky`. 장면이 `{ tl, draw(g, A) }`를 돌려주면 엔진이 매 프레임 배경(#050507 + 별 340개 + 비네팅) 위에 `draw`를 그린다. `star()`(흰 코어 → #FFD21E → 글로우 + 입자 코로나), `planet()`(어두운 구체 + 광원 쪽 테두리 빛, 기본 초록), `moon()`, `glow()`, `text()`.
- 색 토큰은 `src/styles/base.css`: 노랑 `--y` HF·강조, 초록 `--g` NVIDIA·사실, 주황 `--o` 경고·가설, 파랑 `--b` 폐쇄형 모델사, 회색 `--mute`, 카드 `--card`/`--line`.
- 장면 `src/scenes/s02-thesis.js` … `s15-discussion.js`, 스타일 `src/styles/scenes/<scene>.css`. 차트 길이는 FACTS 항목의 `value`에서 읽는다.

## 내용과 사실
- 화면 문구는 `content/deck.js`에 쓴다. 장면 코드에 문구를 하드코딩하지 않는다.
- **화면의 모든 수치·날짜·인용·순위는 `content/facts.js` 항목에서만 가져온다**(`{{fact-id}}` 또는 `ctx.fact(id)`). 출처 없는 숫자는 올리지 않는다.
- FACTS 항목에는 `claim, display, asOf, source{publisher,title,url,date}, accessed, status(todo|verified|estimate)`를 적는다. 1순위 출처는 공식 자료, 2순위는 주요 언론이다. 변하는 값에는 기준 시점을 반드시 적는다.
- 사실을 확인하지 않았으면 `status: 'todo'`로 둔다. 추측한 값을 verified로 표시하지 않는다.
- 연출용 가짜 수치(콜드 오픈의 다운로드 크기·속도 등)는 FACTS에 넣지 않고, 해당 content 파일의 `_readme`에 '연출용'이라고 적는다.

## 작업 방식
- 확인은 로컬 서버로 `index.html`을 열어 각 장을 ready, 재생, done, 해시 경로로 본다.
- `deck.js`의 `seconds` 합계를 900±30으로 유지한다.

## 제작 팀
- 서브에이전트 정의는 `.claude/agents/`에 있다(planner, searcher, designer, developer, animator). 소유 표는 brief 11절에 있다.
- **파일마다 소유자가 하나**다. 다른 에이전트의 파일은 직접 고치지 않고 `workspace/handoff/<본인>.md`에 요청을 남긴다.
- 메인 세션은 `CLAUDE.md`, `workspace/brief.md`, `.claude/`를 관리하고, 인계 노트를 읽어 다음 에이전트를 호출한다.

## 콜드 오픈 (`src/coldopen/`)
타이틀 앞 **7초**짜리 무언 프롤로그로, '중력' 비유를 여는 장면이다. 흐름: 터미널 → 다운로드 창 13개 → 노란 입자 → 한 점으로 집결 → 압축 → **별의 점화** → 1장(🤗와 제목).
**정본은 `reference/A_gravity_intro_ignition.html`이다.** 그리기 코드는 이 파일을 그대로 옮겼고, 모든 프레임이 정본과 같아야 한다(픽셀 비교로 검증함). 연출을 바꿀 때는 정본과 비교해서 확인한다.

| 파일 | 내용 |
|---|---|
| `coldopen.js` | 본체(`window.ColdOpen`). 멈춰 둔 GSAP 타임라인 하나가 시계이고, 모든 화면은 `t`의 순수 함수다(커서 깜박임도 t 기준) |
| `particles.js` | `window.ColdParticles`: mulberry32 RNG, 난수 표, 발광 스프라이트, dot/glow |
| `coldOpen.json` | 터미널 제목·명령·로그(시각 포함), 다운로드 창 파일 이름 13개, 입자 수(3200). 퍼센트는 연출용이다 |
| `coldopen.css` | `.co-layer`, `.co-front`, `.co-sky` |

- **좌표**: 1600×900. 레이어를 mount 폭에 맞춰 scale한다. 캔버스 해상도(`ColdOpen.rs`)는 정본처럼 `화면 배율 × devicePixelRatio`를 0.5–2 범위로 제한해 정한다.
- **레이어**: `front`는 mount 안, 덱 위에 있고 점화 전까지 모든 것을 그린다(불투명 배경). `sky`는 1장 안, 제목 아래에 있고 점화부터 배경·별 가루·섬광·입자·별을 그린다. 끝난 뒤에도 마지막 프레임을 유지해 **1장의 배경**이 된다.
- **1장은 흉내 내지 않는다**: 🤗, 제목, 부제, 하단 문구는 1장 장면의 것이다. 덱이 `onProgress(t, timing)`에서 1장 타임라인을 `t - timing.ignite`로 탐색한다. 정본의 글자 위치·크기·지연은 `src/scenes/s01-title.js`에 옮겨져 있다(문구는 `content/deck.js`의 heading, body.emoji/subtitle/footer). 🤗 y470/104px, 제목 y585/96px/800, 부제 y640/28px/#FFD21E, 하단 y690/17px, 지연은 점화 후 0.25/0.4/0.6/0.75초, 각 0.5초, ease는 cubic out.
- 별 중심은 `target()`이다. 정본 값은 (800, 180)이다.

### 인터페이스
```js
ColdOpen.load(url?)                    // → Promise<content> (기본: src/coldopen/coldOpen.json)
ColdOpen.init({ content, mount, sky, target, ambient, onProgress, onFinish })
  // mount: 덱 위 요소(1600×900) · sky: 1장 안, 제목 아래 요소(생략 시 mount)
  // target(): 1장 별의 중심 {x,y} · ambient(): 배경 시계(초), 대기 커서용 · onProgress(t, timing) · onFinish()
ColdOpen.enter('start' | 'end')        // 0초에서 대기(터미널 + 깜박이는 커서) / 마지막 프레임(재생하지 않음)
ColdOpen.play() · advance() · restart() · frame(t) · finish() · exit()
  // advance(): 대기·탐색 상태면 재생, 재생 중이면 끝으로 건너뜀, 이미 끝이면 false(덱이 다음 장으로)
  // exit(): front를 숨긴다. sky는 마지막 프레임을 유지한다
ColdOpen.active · mode('idle'|'playing'|'frame'|'end') · time · duration · timing · rs · reducedMotion
```
- **덱에서의 연결(`s01-title.js`)**: 1장의 ready는 `enter('start')`(빈 터미널에서 커서가 깜박이는 대기 화면), 재생은 `play()`(7초), done은 `enter('end')`(제목 화면)이다. 재생 중 →를 누르면 `finish()`, 다른 장으로 이동할 때는 `exit()`가 호출된다. 2장에서 ←를 누르면 1장 done, 즉 콜드 오픈 마지막 프레임이 나오고 재생하지 않는다. `prefers-reduced-motion`이면 1장을 done 상태로 시작한다.
- 정본과 다르게 한 점: 정본은 재생 중 Space를 누르면 처음부터 다시 재생하고, 끝나면 화면이 비었다. 모듈은 요구사항대로 재생 중에는 끝으로 건너뛰고, 끝 프레임을 유지한다.
- **대기 화면**(2026-12-10 사용자 요청: 검은 화면이면 발표가 시작됐는지 알 수 없음): 정본의 0초는 검은 화면이지만, 1장 ready에서는 터미널을 미리 띄우고 커서를 배경 시계로 1.1초마다 깜박인다. 여기서 재생하면 0.25초까지 터미널을 그대로 유지하고(페이드인 생략) 그 뒤는 정본과 같다. `frame(t)`(해시 `&t=`)는 모든 시각에서 정본 프레임을 그린다.

### 타이밍(초)
| 구간 | 시각 |
|---|---|
| 터미널 페이드인, `pip install transformers` 타이핑 | 0.02 – 1.20 |
| 로그 3줄 | 1.30 / 1.42 / 1.55 |
| 다운로드 창 13개 등장(0.14초 간격) → 진행 바 → 노란색 → 입자로 부서짐 | 1.45 – 약 3.6 |
| 터미널 페이드아웃 | 3.70 – 4.30 |
| **① 집결**: 입자가 별 위치로 빨려 듦(입자마다 시작 3.85–4.45), 중심 발광 | 3.85 – 5.15 |
| **② 압축**: 축소, 떨림, 밝아짐 | 5.20 – 5.60 |
| **③ 점화**: 섬광, 충격파 링, 별 가루, 별 점등(0.25초). 입자 62%는 별 주위를 돌고 38%는 바깥으로 흩어짐 | 5.60 – 6.70 |
| **④ 타이틀**(1장, onProgress): 🤗 → 제목 → 부제 → 하단 문구 | 5.85 – 6.85 |
| 마지막 프레임 = 1장 | 7.00 |
