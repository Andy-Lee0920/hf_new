# 프로젝트 브리프 — Hugging Face 15분 웹 발표

작성 2026-12-08. 확정된 결정과 아직 열린 질문을 이곳에 기록한다. 결정이 바뀌면 이 문서부터 고친다.

## 1. 목표

- **과목**: 경영학 · Digital & Platform Business 기말 텀 프로젝트 발표
- **주제**: Hugging Face. **플랫폼 분석** 관점으로 다룬다(확정).
- **핵심 주장(초안)**: Hugging Face는 오픈소스 라이브러리로 개발자를 모으고, Hub에서 모델·데이터·앱 공급자와 사용자를 잇는 **다면 플랫폼**이다. 네트워크 효과로 'AI의 기본 집결지'가 되었고, 무료 사용 위에 기업용·컴퓨팅 매출을 얹는다. 남은 과제는 수익화와 클라우드·모델 기업과의 경쟁이다.
- **청중이 가져갈 것**: ① HF가 어떤 플랫폼인지(누가 참여하고 누가 돈을 내는지) ② 왜 이기고 있는지(네트워크 효과와 개방 전략) ③ 무엇이 위험한지(수익화, 포위 공격(envelopment) 위험)

## 2. 청중

- 경영학 수업 수강생과 교수. AI 기술 배경은 섞여 있다.
- 플랫폼 이론 용어(다면 시장, 네트워크 효과, 보완재, 포위 공격, 프리미엄)는 익숙하다. ML 용어(모델 가중치, 추론, 파인튜닝)는 그림으로 풀어서 보여 준다.

## 3. 제약

| 항목 | 값 |
|---|---|
| 길이 | **15분**(콜드 오픈 7초 포함), Q&A 별도 |
| 언어 | 한국어. 고유명사와 업계 표준 용어는 영어 그대로(Hub, Spaces, Inference Endpoints 등) |
| 화면 | **논리 좌표 1600×900**. 스테이지를 창 크기에 맞춰 `transform: scale()`로 확대·축소하고 남는 여백은 검정 레터박스로 채운다 |
| 실행 | **로컬 서버**: 루트에서 `python -m http.server 8000` → `http://localhost:8000/`. 인터넷 없이 동작해야 한다. 발표 PC에 Python 3 필요(2026-12-08 결정: 콜드 오픈 JSON을 fetch하기 위해 file:// 실행을 포기) |
| 의존성 | **GSAP만** 쓴다(`vendor/gsap.min.js` 로컬 파일, 3.13). 빌드 도구, npm, 프레임워크, CDN은 쓰지 않는다. 폰트는 `assets/fonts/`에 로컬 woff2로 둔다(Pretendard, JetBrains Mono). 예외로 `tools/`의 **개발용** 점검 스크립트는 Node 내장 모듈만으로 작성하며, 발표 실행에는 필요 없다 |
| 브라우저 | 발표 PC의 Chrome 최신 버전, 전체 화면(F11) |
| 성능 | 발표 노트북에서 60fps를 목표로 한다. 파티클은 Canvas 2D로 그린다 |

## 4. 발표 규칙(진행 방식)

상세 규칙은 CLAUDE.md '발표 규칙'이 기준이다.

- 장 사이: 1.2초 모핑. HF 별·행성은 이전 장 자세에서 새 자세로 이어지고, 나머지 하늘과 내용은 교차 페이드. 앞으로 넘어가면 새 장 애니메이션이 자동 재생된다.
- **한 장의 애니메이션은 클릭 한 번에 끝까지 연속 재생**한다. 단계별로 멈추지 않는다(2026-12-08 확정, 잠시 도입했던 클릭 단계 방식은 철회).
- → / Space / 오른쪽 절반 클릭: ready → 재생, 재생 중 → 끝으로, done → 다음 장(자동 재생). ← / 왼쪽 절반 클릭: ready → 이전 장 done, 그 밖 → 현재 장 ready(2026-12-09).
- R 다시, G 전체 보기, N 노트, F 전체 화면, Home/End.
- 내용은 타임라인의 순수 함수. 상시 연출(반짝임·공전·흐름)만 배경 시계를 쓴다.
- 해시: `#s=N`, `&t=end`, `&t=<초>`, `&a=<초>`.

## 5. 폴더 구조

```
hf_new/
├─ index.html              # 진입점. <script> 태그를 순서대로 둔다(ES module은 쓰지 않는다)
├─ reference/              # 콜드 오픈 정본(A_gravity_intro_ignition.html). 수정하지 않는다
├─ CLAUDE.md               # 작업 규칙(요약)
├─ vendor/
│  └─ gsap.min.js          # 유일한 외부 라이브러리
├─ assets/
│  ├─ fonts/               # Pretendard, JetBrains Mono (woff2)
│  └─ img/                 # 로고·스크린샷(출처는 facts.js에 기록)
├─ content/                # ── 내용(코드 수정 없이 고치는 곳) ──
│  ├─ deck.js              # window.DECK: 장 순서, 문구, 발표자 노트
│  └─ facts.js             # window.FACTS: 사실·수치와 출처
├─ src/
│  ├─ core/
│  │  ├─ stage.js          # 1600×900 스테이지 스케일링, 레터박스
│  │  ├─ deck.js           # 내비게이션 상태 기계, 키 입력, 딥링크, 컷 전환
│  │  └─ util.js           # clamp/lerp/seg, 사실 참조 헬퍼(fact(id))
│  ├─ coldopen/            # 콜드 오픈 모듈(coldopen.js, particles.js, coldOpen.json, coldopen.css) — CLAUDE.md '콜드 오픈'
│  ├─ fx/                  # 재사용 시각 효과(입자는 src/coldopen/particles.js를 함께 쓴다)
│  ├─ scenes/              # ── 장면 코드: 장 하나에 파일 하나(DOM·장면 고유 연출) ──
│  │  ├─ s01-title.js      # 콜드 오픈의 마지막 프레임을 이어받는 1장
│  │  └─ …
│  ├─ motion/              # ── 등장·강조 모션 ──
│  │  ├─ presets.js        # Motion.enter.* / Motion.emph.* / Motion.default
│  │  └─ <scene-id>.js     # Motion.choreo(id, (tl, els, ctx) => …)
│  └─ styles/
│     ├─ base.css          # 토큰(색·폰트·간격), 스테이지, 공통 타이포
│     └─ scenes/*.css      # 장면별 스타일(장면 id로 범위 지정)
├─ tools/                  # 개발용 Node 점검 스크립트(check.mjs). npm 의존성 없음
├─ workspace/              # 기획·리서치(발표에 로드하지 않음)
│  ├─ brief.md             # 이 문서
│  ├─ outline.md           # 장별 스토리·시간 배분(확정 후)
│  ├─ research/            # 출처 메모, 원문 발췌
│  └─ handoff/             # 에이전트별 인계 노트(<name>.md, 규칙은 README.md)
├─ .claude/agents/         # 서브에이전트 정의(11절)
```

## 6. 데이터 형식

### 6.1 슬라이드 — `content/deck.js`

```js
window.DECK = {
  title: 'Hugging Face — AI의 플랫폼',
  slides: [
    {
      id: 'network-effects',          // 장면 id = src/scenes/의 등록 키 = CSS 범위 클래스
      scene: 'network-effects',       // 사용할 장면 코드(여러 장이 하나의 범용 장면을 공유할 수 있음)
      chapter: 2,                     // 큰 단원(진행 표시용)
      seconds: 75,                    // 목표 발표 시간 → 합계 900초 검증
      heading: '네트워크 효과',
      body: { /* 장면이 해석하는 자유 형식 문구. 숫자는 직접 쓰지 않고 fact id로 참조 */ },
      facts: ['hub-models-count'],    // 이 장에 나오는 사실 id(출처 각주가 자동 생성됨)
      notes: '발표자 노트(화면에 표시하지 않음)'
    }
  ]
};
```

- 화면에 보이는 문구는 `deck.js`에 두고 장면 코드에는 쓰지 않는다. 장면 코드는 배치와 애니메이션만 맡는다.
- 숫자와 날짜는 `deck.js`에도 직접 쓰지 않는다. `{fact:'id'}` 또는 문자열 템플릿 `'{{hub-models-count}}'`로 참조한다.

### 6.2 장면(애니메이션) 코드 — `src/scenes/sNN-<id>.js`

```js
// src/scenes/sNN-network-effects.js — developer
Scenes.register('network-effects', {
  build(root, slide, ctx) {   // root: 이 장의 DOM 컨테이너(1600×900, class="scene-network-effects")
    // DOM 생성(요소마다 data-m="<역할>") → 첫 프레임 상태로 세팅
    const tl = gsap.timeline({ paused: true });
    // 장면 고유 연출만: 차트가 그려지는 과정, 카운터, 파티클 등
    return { tl, els: { heading, nodes, emph }, destroy() {} };
  }
});

// src/motion/network-effects.js — animator
Motion.choreo('network-effects', (tl, els, ctx) => {
  // 같은 tl에 등장·강조 트윈을 추가(레이블이나 상대 위치로 정렬)
});
```

- 엔진은 `build` → `Motion.apply(id, tl, els, ctx)`(animator가 `Motion.choreo`로 등록한 안무를 실행하고, 없으면 `Motion.default`) 순서로 호출한다. 특수한 장은 `tl` 대신 제어기 `ctl`(ready/done/play/skip/seek/leave)을 돌려줄 수 있다(1장 = 콜드 오픈). 그 결과 장 하나에 타임라인이 하나 생긴다. `tl.play()`/`progress(1)`/`progress(0)`으로 제어한다.

- 장 하나에 타임라인 하나를 둔다. `tl.progress(0)`이 `ready`, `tl.progress(1)`이 `done`이다.
- 캔버스나 ticker를 쓰는 장면도 그리기는 `tl.time()`만 보고 한다. 독자적인 시계를 두지 않는다.
- 장면 사이 공유 코드는 `src/fx/`(시각 효과)와 `src/core/util.js`(계산)에 둔다.

### 6.3 사실·출처 — `content/facts.js`

```js
window.FACTS = {
  'hf-series-d-valuation': {
    claim: '2023년 Series D에서 기업가치 45억 달러',
    value: 4.5, unit: 'B USD', display: '$4.5B',
    asOf: '2023-08',
    source: { publisher: '…', title: '…', url: '…', date: '2023-08-24' },
    accessed: '2026-12-xx',
    status: 'todo'            // todo | verified | estimate(추정, 화면에 '추정' 표기)
  }
};
```

- **규칙**: 화면의 모든 수치·날짜·인용·순위는 FACTS 항목에서만 온다. 출처 없는 숫자는 화면에 올리지 않는다.
- 사실을 쓰는 장에는 하단에 짧은 출처 각주(publisher, 연도)가 자동으로 붙고, 마지막 '출처' 장은 FACTS 전체로 자동 생성한다.
- `status: 'todo'`인 사실이 화면에 나오면 개발 중에는 빨간 테두리로 표시한다. 완료 기준은 todo 0개다.
- 공식 자료(HF 블로그·문서·공시, 투자 발표)를 1순위로 하고 주요 언론을 2순위로 한다. 수치는 기준 시점(`asOf`)을 반드시 적는다. Hub의 모델 수처럼 계속 변하는 값이 특히 그렇다.
- 콜드 오픈의 파일 크기, 속도, 다운로드 합계는 **연출용 난수**이며 사실 주장이 아니다. `src/coldopen/coldOpen.json`의 `_readme`에 이를 명시하고 FACTS에는 넣지 않는다.
- 리서치 원문 발췌와 메모는 `workspace/research/`에 출처별 파일로 둔다.

## 7. 스토리 초안(플랫폼 분석, 900초)

확정 전 초안이며, 확정본은 `workspace/outline.md`로 옮긴다.

| # | 장 | 초 | 요지 |
|---|---|---|---|
| 0 | 콜드 오픈 | 7 | 터미널 → 다운로드 → 빛이 한 점에 모여 별로 점화 |
| 1 | 타이틀 | 15 | 제목, 발표자 |
| 2 | 질문 | 45 | "AI 모델은 어디서 오는가?" 모두가 HF에서 받는다 |
| 3 | HF란 | 75 | 챗봇 스타트업에서 Transformers, Hub(모델·데이터셋·Spaces)로 |
| 4 | 다면 플랫폼 구조 | 90 | 참여자: 모델 제작자, 개발자, 기업, 클라우드/하드웨어 파트너 |
| 5 | 네트워크 효과 | 90 | 교차·동일면 효과, 플라이휠, 'AI의 GitHub' |
| 6 | 개방 전략 | 75 | 오픈소스 라이브러리를 보완재로 써서 진입 장벽 대신 표준이 된다 |
| 7 | 수익 모델 | 90 | 프리미엄: Pro, Enterprise Hub, 컴퓨팅(Endpoints/Spaces), 파트너십 |
| 8 | 투자·생태계 | 60 | 전략적 투자자 구성(클라우드·칩·SaaS)이 갖는 의미 |
| 9 | 경쟁 구도 | 90 | 클라우드 모델 마켓, 폐쇄형 모델 기업, 지역 허브, 포위 공격 위험 |
| 10 | 리스크 | 75 | 무료 사용자의 수익화, 라이선스·안전, 파트너 의존 |
| 11 | 시사점·결론 | 75 | 플랫폼 경영 관점의 교훈 3가지 |
| 12 | 출처 | 10 | 자동 생성 |
|  | 합계 | 900 | 버퍼는 리허설 후 조정 |

## 8. 콜드 오픈(완료, 2026-12-08)

- 비유: 발표는 Hugging Face를 **"중력"**으로 소개한다. 콜드 오픈은 7초이고 별의 점화로 끝난다(집결 → 압축 → 점화 → 타이틀).
- **정본**: `reference/A_gravity_intro_ignition.html`. 처음에는 이전 프로젝트 코드(약 14초, 터미널 벽)를 이식했지만, 사용자 결정으로 이 정본을 그대로 재현하는 것으로 바꿨다. 이전 3절의 '14–16초' 요구는 7초로 대체됐다.
- 모듈, 인터페이스, 타이밍 표는 `CLAUDE.md`의 '콜드 오픈' 절에 있다. 덱의 1장(`src/scenes/s01-title.js`)이 콜드 오픈으로 열린다(`index.html#s=1`).
- 1장(s01-title)이 해야 할 일: 별 중심(800, 180)을 `target()`으로 주고, `sky` 레이어를 제목 아래에 두고, 🤗·제목·부제·하단 문구 진입을 `onProgress`의 `t - timing.ignite`로 탐색한다. 정본 수치는 CLAUDE.md에 있다.

## 9. 완료 기준

- [ ] 로컬 서버로 연 `index.html`이 오프라인 Chrome에서 실행되고 콘솔 오류가 없다
- [ ] 1600×900, 1920×1080, 16:10 창 모두에서 왜곡 없이 스케일되고 레터박스가 생긴다
- [ ] 모든 장이 클릭 한 번에 연출을 끝까지 재생하고, 장 사이 전환은 전부 컷이다
- [ ] 키 상태 기계(→ / ← / 건너뛰기 / 되감기 / R / Home / End)가 4장의 표대로 동작한다
- [ ] 어떤 장에서든 `#s=N&t=end`로 연 프레임과 재생 후 끝 프레임이 같다(결정성)
- [x] 콜드 오픈 모듈이 정본과 같은 프레임으로 구현되었다
- [x] 덱 1장이 콜드 오픈의 마지막 프레임을 이음매 없이 이어받는다(`index.html`, 정본과 픽셀 비교 일치)
- [ ] `deck.js`의 `seconds` 합계가 900±30이고, 리허설 실측도 15분±30초다
- [ ] 화면의 모든 수치가 FACTS를 참조하고 `status: 'todo'`가 0개다. 출처 장이 자동으로 생성된다
- [ ] 발표 노트북에서 파티클 장면을 포함해 프레임 드롭이 눈에 띄지 않는다
- [x] `legacy-coldopen/` 삭제

## 10. 열린 질문

- ~~Q1. 콜드 오픈의 새 종착점~~ → 결정: 별의 점화(8절). 발표 비유는 '중력'이다. 스토리 초안(7절)도 이 비유에 맞춰 다듬어야 한다(Q4).
- **Q2. 발표자 정보**: 이름, 팀원 수, 발표자 분담(한 명인지 여럿인지)
- **Q3. 발표자 노트 보기**: 별도 발표자 창(노트·타이머)이 필요한지, 노트를 인쇄해서 쓸지
- **Q4. 스토리 초안(7절) 확정**: 장 구성과 시간 배분
- **Q5. 비주얼 톤**: 레거시의 다크 배경 + HF 옐로(#FFD21E) 강조를 전체 덱의 기본 톤으로 이어 갈지

## 11. 제작 팀(서브에이전트)

정의는 `.claude/agents/<name>.md`에 있다. 각 정의에는 먼저 읽을 파일, 소유 파일, 산출물, 인계 방법, 금지 사항이 들어 있다.

| 에이전트 | 소유(본인만 수정) |
|---|---|
| planner | `content/deck.js`, `workspace/outline.md` |
| searcher | `content/facts.js`, `workspace/research/` |
| designer | `src/styles/`, `assets/` |
| developer | `index.html`, `src/core/`, `src/scenes/`, `src/fx/`, `src/coldopen/`, `vendor/`, `tools/` |
| animator | `src/motion/` (`src/coldopen/`은 공개 인터페이스로만 다룬다) |
| main(메인 세션) | `CLAUDE.md`, `workspace/brief.md`, `.claude/` |

- 각자 `workspace/handoff/<name>.md`에만 인계 노트를 쓴다. 다른 사람 소유 파일을 바꿔야 하면 그 노트에 요청을 남긴다. 형식은 `workspace/handoff/README.md`에 있다.
- 기본 흐름: planner → searcher → planner(사실 반영) → developer(엔진·장면) → designer(레이아웃) → animator(모션) → main(확인 후 다음 반복)
