/* 장 순서·문구·발표자 노트·목표 시간. 소유: planner. 형식은 workspace/brief.md 6.1 참고.
   숫자·날짜는 여기 직접 쓰지 말고 '{{fact-id}}'로 content/facts.js를 참조한다.
   scene = src/scenes/에 등록된 장면 id. 1장(title)은 콜드 오픈(7초)으로 열린다(수정 금지).
   act: 0 오프닝 · 1~4 막 · 5 결론 (상단 막 표시줄). 문구 안의 <b class="y"> 등 짧은 HTML은 강조용이다.
   seconds 합계 950 (목표 900±30). */
window.DECK = {
  title: "Hugging Face · 중립성의 역설",
  slides: [
    {
      id: "title",
      scene: "title",
      chapter: 0,
      seconds: 30 /* 콜드 오픈 7초 + 인사 */,
      heading: "Hugging Face",
      body: {
        emoji: "🤗",
        subtitle: "모든 것을 끌어당기는 별 — 오픈소스 AI의 중심",
        footer: "디지털과 플랫폼 비즈니스 · [4조 김규동 이준현] · [2026.12.12]",
      },
      notes: "",
    },

    {
      id: "thesis",
      scene: "thesis",
      act: 0,
      seconds: 40,
      kicker: "결론부터",
      heading: "중립성의 역설",
      body: {
        lines: [
          'NVIDIA가 {{deal-usd-ko}}에 산 것은 <b class="y">HF의 중립성</b>',
          "그런데 사는 순간, <b>그 중립성이 사라질 수 있다</b>",
        ],
        acts: [
          ["1막", "Hugging Face는 중립성으로 이겼다", "누구 편도 아니어서 모두가 모였다"],
          [
            "2막",
            "Hugging Face의 중립성은 돈이 되지 않았다",
            "가치는 만들고, 수익은 남이 가져갔다",
          ],
          [
            "3막",
            "Hugging Face의 중립성이 NVIDIA에게 가장 비쌌다",
            "CUDA를 떠나는 시장에서 남은 마지막 길목",
          ],
          ["4막", "대가는 Hugging Face의 중립성 그 자체", "약속은 문서에, 유인은 구조에"],
        ],
        star: "Hugging Face",
      },
      notes:
        "결론을 먼저 말합니다. 오늘의 모든 장은 이 한 문장을 설명하는 과정입니다.",
    },

    {
      id: "intro",
      scene: "intro",
      act: 0,
      seconds: 40,
      kicker: "오프닝 · 기업 소개",
      heading: "Hugging Face는 어떤 회사인가",
      body: {
        profile: [
          ["설립", "{{hf-founded-year}} · 미국 뉴욕"],
          ["창업자", "Clément Delangue (CEO) · Julien Chaumond · Thomas Wolf"],
          ["출발", "10대를 위한 AI 챗봇 앱"],
          ["지금", "오픈소스 AI 모델의 공용 저장소 — 'AI의 GitHub'"],
        ],
        timelineTitle: "걸어온 길",
        /* [연도, 한 줄, 강조?] */
        timeline: [
          ["{{hf-founded-year}}", "챗봇 앱으로 창업"],
          ["{{hf-lib-year}}", "오픈소스 라이브러리 공개 → 피벗", true],
          ["{{series-d-year}}", "시리즈 D · 기업가치 {{series-d-valuation}}"],
          ["{{deal-year}}", "NVIDIA 인수 발표 · {{deal-usd}}", true],
        ],
        productsTitle: "무엇을 하나",
        /* [이름, 설명, 보조] */
        products: [
          ["Hub", "모델 · 데이터셋을 올리고 내려받는 저장소", "공개 모델 {{hub-models}}"],
          ["오픈소스 라이브러리", "transformers · diffusers · datasets", "모델을 불러와 쓰는 사실상의 표준 도구"],
          ["Spaces", "AI 데모 앱을 올려 바로 실행하는 공간", "누구나 브라우저에서 체험"],
        ],
        money: ["돈은 어떻게 버나", "대부분 무료 · 수익은 Pro 구독 · Enterprise Hub · 컴퓨트(추론 · GPU)"],
        /* 클릭 한 번 더: Hub 카드가 빛나고 이 문구가 겹쳐 뜬다 → 다음 클릭에 4장 */
        reveal: {
          kicker: "그런데 이 Hub를 보면",
          line: '서로 경쟁하는 회사들이 <b class="y">한곳에</b> 모델을 올린다',
          names: "Meta · Google · NVIDIA · Qwen · DeepSeek · Mistral",
        },
        star: "Hugging Face",
      },
      takeaway:
        "10대용 챗봇에서 오픈소스 AI의 공용 저장소로 — 누구나 쓰는 중립적 인프라가 됐다",
      takeawayY: 744,
      source:
        "Hugging Face (회사 소개 · GitHub 저장소 이력) · Axios · Futurum Group (시리즈 D) · NVIDIA 인수 발표 (2026.9)",
      notes:
        "본론 전에 회사를 짧게 소개합니다. 2016년 뉴욕에서 프랑스 출신 창업자 세 명이 10대용 챗봇 앱으로 시작했고, 2018년 챗봇에 쓰던 기술을 오픈소스 라이브러리로 공개한 것이 전환점이 됐습니다. 지금은 모델과 데이터셋을 공유하는 Hub, 모델을 쓰는 표준 라이브러리 transformers, 데모 앱을 올리는 Spaces를 운영하는 'AI의 GitHub'입니다. 대부분 무료이고, 기업용 구독과 컴퓨트로 돈을 법니다.",
    },

    {
      id: "act1",
      scene: "divider",
      act: 1,
      seconds: 6,
      heading: "Hugging Face는 중립성으로 이겼다",
      body: { no: "1막", sub: "누구 편도 아니어서 모두가 모였다" },
      notes: "1막입니다. 먼저 HF가 어떻게 모두가 모이는 곳이 됐는지 보겠습니다.",
    },

    {
      id: "hub",
      scene: "hub",
      act: 1,
      seconds: 65,
      kicker: "1막 · Hugging Face는 중립성으로 이겼다",
      heading: "경쟁사들이 한곳에 모델을 올리는 이유",
      lens: "양면시장",
      body: {
        supply: {
          title: "공급 · 모델 제작자",
          lines: [
            "Meta · Qwen · DeepSeek",
            "Google · NVIDIA · Mistral",
            "연구자 · 개인",
          ],
          note: "서로 경쟁하는 회사들",
        },
        demand: {
          title: "수요 · 개발자 · 기업",
          lines: ["내려받아 파인튜닝", "서비스에 배포", "사내 모델 관리"],
          note: "어떤 칩 · 클라우드든",
        },
        stats: [
          ["{{hub-models}}", "공개 모델"],
          ["{{hub-users}}", "개발자 · 연구자"],
          ["{{hub-orgs}}", "사용 기업"],
        ],
        legend: [
          ["y", "모델"],
          ["o", "데이터셋"],
          ["bl", "Spaces"],
        ],
      },
      takeaway:
        "누구 편도 아니기 때문에, 경쟁자들의 모델이 한곳에 모인다 — 중립성이 곧 플랫폼의 원천",
      takeawayY: 748,
      source: "NVIDIA 인수 발표 (2026.9) 기준 수치",
      notes: "",
    },

    {
      id: "shareholders",
      scene: "shareholders",
      act: 1,
      seconds: 55,
      kicker: "1막 · Hugging Face는 중립성으로 이겼다",
      heading: "경쟁사들이 함께 산 지분",
      body: {
        planets: [
          "NVIDIA",
          "AMD",
          "Google",
          "Amazon",
          "Intel",
          "Qualcomm",
          "IBM",
          "Salesforce",
        ],
        info: [
          "{{series-d-date}} 시리즈 D",
          "{{series-d-amount}} · 기업가치 {{series-d-valuation}}",
          "칩 · 클라우드 경쟁사가 나란히 소수 주주",
        ],
        quote: "{{quote-switzerland}}",
        by: "— 클레망 들랑그 CEO, 시리즈 D 당시",
      },
      source: "Axios · Fortune · Futurum Group (시리즈 D 투자자 구성)",
      notes:
        "지분 구조 자체가 중립성의 증명. NVIDIA는 여럿 중 하나였다. 21장에서 이 그림이 다시 나온다.",
    },

    {
      id: "act2",
      scene: "divider",
      act: 2,
      seconds: 6,
      heading: "Hugging Face의 중립성은 돈이 되지 않았다",
      body: { no: "2막", sub: "가치는 만들고, 수익은 남이 가져갔다" },
      notes: "2막입니다. 그런데 그 중립성은 돈이 되지 않았습니다.",
    },

    {
      id: "revenue",
      scene: "revenue",
      act: 2,
      seconds: 65,
      kicker: "2막 · 중립성의 비용 · Q1",
      heading: "중립적 중개자는 큰돈을 벌지 못한다",
      lens: "개방 vs 통제 트레이드오프",
      body: {
        tableTitle:
          '같은 허브, 같은 천장 <span class="m">· 독립 허브의 수익 규모</span>',
        cols: ["기업", "연 매출", "사용자 수", "1인당 연 매출", "기업가치"],
        rows: [
          {
            name: "Hugging Face",
            sub: "2026",
            hl: true,
            cells: [
              ["{{cmp-hf-rev}}", "연환산 추정"],
              ["{{cmp-hf-users}}", ""],
              ["{{cmp-hf-per}}", ""],
              ["{{cmp-hf-val}}", "NVIDIA 인수가"],
            ],
          },
          {
            name: "GitHub",
            sub: "2018 · 인수 시점",
            cells: [
              ["{{cmp-gh-rev}}", "보도"],
              ["{{cmp-gh-users}}", ""],
              ["{{cmp-gh-per}}", ""],
              ["{{cmp-gh-val}}", "MS 인수가"],
            ],
          },
          {
            name: "Docker",
            sub: "2024",
            cells: [
              ["{{cmp-dk-rev}}", "ARR"],
              ["{{cmp-dk-users}}", "월간"],
              ["{{cmp-dk-per}}", ""],
              ["{{cmp-dk-val}}", "2022 투자"],
            ],
          },
        ],
        perCol: 3 /* index of the '1인당 연 매출' column (highlighted) */,
        quote: {
          text: "애플 같은 창의성이 없다면,<br>구글처럼 개방하고, 페이스북처럼 공유하라",
          by: "— Week 11 Platform Strategies",
          turn: 'HF는 구글처럼 개방했다. <b class="y">그러나 개방한 것 위에서 돈을 벌 사업이 없었다</b>',
        },
        graph: {
          title: "보상(Reward) = 산업에 더한 가치 × 내 몫",
          sub: "Shapiro &amp; Varian (1999) · Week 11 Platform Strategies",
          yAxis: "내 몫",
          xAxis: "산업에 더한 가치 →",
          top: "Proprietary · 통제",
          mid: "Optimum",
          end: "Open · 개방",
          optimum: "최적점의 보상",
          hf: "HF · 수수료 {{ip-fee}} — 가치는 크고, 몫은 작다",
          docker: "Docker · 유료 전환",
        },
      },
      takeaway:
        "HF는 ‘개방’의 끝에 섰다 — 산업에 더한 가치에 비해, 자기 몫은 매우 작다",
      takeawayY: 748,
      source:
        "NVIDIA 발표(2026.9) · Sacra 추정(HF 연환산 매출, 2026.8) · TechCrunch(2018, GitHub) · Sacra(Docker ARR 2024) · Docker(2024.7) · 1인당 수치는 매출÷사용자 수 계산",
      notes:
        "HF, GitHub, Docker는 모두 개발자가 모이는 독립 허브인데, 표의 노란 열처럼 사용자 한 명이 내는 연 매출은 셋 다 10달러 안팎, 같은 천장에 걸려 있습니다. 수업에서 배운 원칙대로 HF는 구글처럼 개방했지만, 개방한 것 위에서 돈을 벌 사업이 없었습니다. Shapiro와 Varian의 말로 보상은 산업에 더한 가치 곱하기 내 몫인데, HF는 더한 가치에 비해 자기 몫이 매우 작은 개방의 끝에 서 있고, Docker는 유료로 전환해 그 곡선을 거슬러 올라간 사례입니다.",
    },

    {
      id: "longtail",
      scene: "longtail",
      act: 2,
      seconds: 65,
      kicker: "2막 · 중립성의 비용 · Q2",
      heading: "Hugging Face가 만든 광장의 주인은 소수의 대형 모델",
      lens: "롱테일",
      body: {
        big1: [
          "{{hub-lowdl-share}}",
          "모델 절반은 다운로드 {{hub-lowdl-n}} 미만",
        ],
        big2: [
          "{{hub-top-share}}",
          "상위 {{hub-top-pct}} 모델이 차지하는 다운로드 비중",
        ],
        more: "인기 모델 다수는 미국 · 중국 대형 조직이 개발 — 파생 모델도 그 위에서 만들어진다",
        chart: {
          yAxis: "다운로드 수",
          xAxis: "모델 순위 (다운로드 많은 순) →",
          headBig: "상위 {{hub-top-pct}} = {{hub-top-n}} 모델",
          headSmall: "전체 다운로드의 {{hub-top-share}}",
          tailBig: "모델 절반",
          tailSmall: "각각 다운로드 {{hub-lowdl-n}} 미만",
          brk: "{{hub-top-pct}} 구간 확대 · 비례 아님",
        },
      },
      takeaway:
        "HF는 광장을 빌려줄 뿐, 수요를 끌어오는 건 대형 모델사 — 협상력은 HF에 없다",
      takeawayY: 730,
      source:
        "Hugging Face, State of Open Source on Hugging Face: Spring 2026 · Longpre et al., Economies of Open Intelligence",
      notes:
        "전형적인 롱테일입니다. 상위 0.01퍼센트, 200개 모델이 전체 다운로드의 절반 가까이를 가져가고, 모델 절반은 하나당 다운로드가 200번도 안 됩니다. 그래프의 머리 부분은 보이도록 크게 늘려 그린 것이라 실제 비율과는 다릅니다. 핵심은 이 수요를 끌어오는 게 HF가 아니라 그 모델을 만든 대형 모델사라는 점입니다.",
    },

    {
      id: "refusal",
      scene: "refusal",
      act: 2,
      seconds: 50,
      kicker: "2막 · 중립성의 비용",
      heading: "그래도 중립성을 지키려 한 거절",
      body: {
        when: "{{nv-offer-year}} · NVIDIA의 제안",
        amount: "{{nv-offer-amount}}",
        terms: "기업가치 {{nv-offer-valuation}} 조건 투자",
        stamp: "✕ 거절",
        why: "최대 주주가 생기면 중립성이 흔들린다 — 창업자들의 판단",
        star: "Hugging Face",
        planet: "NVIDIA",
      },
      takeaway:
        "돈이 부족해도 거리를 지켰다 — 이 시점까지 중립성은 HF가 가장 아끼는 자산이었다",
      takeawayY: 740,
      source: "Fortune (2026.9) · Galaxy Research",
      notes: "",
    },

    {
      id: "act3",
      scene: "divider",
      act: 3,
      seconds: 6,
      heading: "Hugging Face의 중립성이 NVIDIA에게 가장 비쌌다",
      body: { no: "3막", sub: "CUDA를 떠나는 시장에서 남은 마지막 길목" },
      notes: "3막입니다. 역설적으로 그 중립성이 NVIDIA에게는 가장 비싼 자산이었습니다.",
    },

    {
      id: "chain",
      scene: "chain",
      act: 3,
      seconds: 55,
      kicker: "3막 · 중립성의 가격 · ① 가치사슬",
      heading: "왜 NVIDIA는 Hugging Face를 인수하려 했나",
      lens: "가치사슬",
      body: {
        /* AI 가치사슬 5단계(왼쪽 → 오른쪽): [단계, 보조, NVIDIA의 자리(nv = GPU가 일하는 강점 | hf = HF가 쥔 빈자리), 수익(big | small | null)] */
        stages: [
          ["칩 · 클라우드", "", "nv", "big"],
          ["모델 학습", "", "nv", null],
          ["모델 유통", "HF Hub", "hf", "small"],
          ["개발 도구", "transformers", "hf", "small"],
          ["추론 · 배포", "", "nv", "big"],
        ],
        tags: { nv: "NVIDIA GPU · 강점", hf: "NVIDIA의 빈자리" },
        rev: { big: "수익 큼", small: "수익 작음" },
        weak: {
          title: "NVIDIA의 약점",
          text: "어떤 모델을 어떤 칩에서 돌릴지는 유통 · 도구 단계에서 정해진다 — NVIDIA는 이 길목을 쥐지 못했다",
        },
        assetsTitle: "HF가 가진 것",
        assetsTag: "우리 조 분석",
        /* [자산, 붙을 단계(0부터)] */
        assets: [
          ["모델 유통 채널", 2],
          ["수요 데이터", 2],
          ["표준 라이브러리", 3],
          ["개발자 접점", 3],
        ],
        star: "Hugging Face",
        planet: "NVIDIA",
      },
      takeaway: "NVIDIA가 원한 것은 기본값이 정해지는 길목 — 그 길목을 HF가 쥐고 있었다",
      takeawayY: 770,
      source: "가치사슬 · 수익 크기 · NVIDIA의 강점과 약점은 우리 조 분석",
      notes:
        "왜 NVIDIA가 HF를 원했는지 가치사슬로 보겠습니다. 칩과 클라우드, 모델 학습, 그리고 마지막 추론까지 모두 NVIDIA GPU 위에서 돌아갑니다. 사슬의 양 끝에서 가장 큰 돈을 버는 게 NVIDIA입니다. 그런데 가운데, 모델이 유통되고 개발자가 도구로 불러오는 단계는 NVIDIA가 쥐지 못했습니다. 바로 여기서 어떤 모델을 어떤 칩에서 돌릴지 기본값이 정해집니다. 그 자리를 HF가 유통 채널, 수요 데이터, 표준 라이브러리, 개발자 접점으로 쥐고 있었습니다. 다음 장에서 왜 하필 지금 이 길목이 급해졌는지 시장 현황으로 보겠습니다.",
    },

    {
      id: "positioning",
      scene: "positioning",
      act: 3,
      seconds: 60,
      kicker: "3막 · 중립성의 가격 · ② 시장 현황",
      heading: "왜 NVIDIA는 Hugging Face를 인수하려 했나",
      lens: "멀티호밍",
      body: {
        axes: {
          left: "폐쇄형",
          right: "오픈",
          top: "▲ 특정 하드웨어 종속",
          bottom: "▼ 멀티칩 · 자체 칩 · 칩 중립성",
        },
        pills: {
          openai: "OpenAI",
          anthropic: "Anthropic",
          google: "Google",
          nvidia: "NVIDIA",
          meta: "Meta",
          mistral: "Mistral",
          hf: "Hugging Face",
        },
        arrow: "인수",
        tag: "가설 · 우리 조 포지셔닝",
        cards: [
          [
            "bl",
            "① 큰 고객이 CUDA를 떠난다",
            "앤스로픽: TPU · Trainium · GPU 병행, AMD MI450 {{amd-anthropic-gw}} 계약 ({{amd-anthropic-date}}) · OpenAI–AMD 계약 ({{openai-amd-date}}) · 메타: AMD GPU {{meta-amd-gw}} 구매 발표 ({{meta-amd-date}})",
          ],
          [
            "o",
            "② 직접 만든 클라우드는 막혔다",
            "DGX Cloud {{dgx-cloud-year}}년 축소 — GPU를 사 주는 클라우드 고객과 충돌",
          ],
          [
            "y",
            "③ 남은 빈칸 = 오픈 + 칩 중립성",
            "개발자가 모델을 고르는 첫 화면. NVIDIA가 아니어서 모두가 오는 곳",
          ],
        ],
      },
      source:
        "Anthropic 발표(Constellation Research) · eWeek (2026.7) · SiliconANGLE (2026.7, Meta–AMD) · OpenAI · AMD 발표 (2025.10) · Futurum Group",
      notes: "",
    },

    {
      id: "price",
      scene: "price",
      act: 3,
      seconds: 40,
      kicker: "3막 · 중립성의 가격",
      heading: "{{deal-usd-ko}}는 무엇의 값인가",
      body: {
        amount: "{{deal-usd}}",
        sub: "{{deal-krw}} · {{deal-date}} 확정 계약 · {{deal-close}} 종결 예정",
        split: [
          ["deal-payout", "y"],
          ["deal-retention", "grey"],
        ],
        splitText:
          "주주 지급 {{deal-payout}} + 직원 리텐션 최대 {{deal-retention}}",
        /* 오른쪽 카드: 매출 대비 배수 → 무엇의 값인가(12장의 가치사슬을 다시 받는다) */
        verdict: {
          pre: "추정 매출 대비",
          big: "{{deal-rev-multiple}}",
          note: "(추정)",
          lines: ["매출로는 설명되지 않는 가격", "NVIDIA가 사는 것은 기본값이 정해지는 길목"],
        },
        star: "Hugging Face",
        planet: "NVIDIA",
      },
      source:
        "NVIDIA SEC Form 8-K (2026.9.2) · Fortune (2026.9, NVIDIA 블로그의 총액 인용) · 매출 배수는 Sacra 등 추정치 기반 · 환율 1,400원/달러 가정",
      notes: "인수 금액은 129억 3천만 달러, 약 18조 원입니다. 대부분은 주주에게, 최대 10억 달러는 인재를 붙잡는 리텐션에 쓰입니다. 추정 매출의 약 86배로, 매출로는 설명되지 않는 가격입니다. 앞에서 본 것처럼 NVIDIA가 산 것은 매출이 아니라 기본값이 정해지는 길목입니다.",
    },

    {
      id: "why",
      scene: "why",
      act: 3,
      seconds: 65,
      kicker: "3막 · 중립성의 가격 · Q3",
      heading: "제안을 거절했던 HF는 왜 먼저 찾아갔나",
      body: {
        approach: [
          "fact",
          "{{hf-approach-when}}, 들랑그 CEO가 젠슨 황에게 먼저 접근했다",
          "본인이 CNBC에 밝힌 내용",
        ],
        /* [이름, 표시, 큰 글씨, 설명, 설명의 표시?] */
        cards: [
          [
            "엑시트",
            "fact",
            "{{series-d-valuation}} → {{deal-usd}}",
            "{{series-d-year}} 기업가치의 {{exit-multiple}}",
          ],
          [
            "컴퓨트",
            "hyp",
            "무료 광장의 운영비",
            "모델 · 데모를 무료로 호스팅하는 비용을 세계 최대 GPU 공급자가 떠안는다",
          ],
          [
            "체력",
            "say",
            "{{hf-ceo-needs}}",
            "수익화 한계를 혼자 넘기 어려웠다",
            "hyp",
          ],
        ],
        tags: { fact: "사실", say: "CEO 발언", hyp: "가설" },
        star: "Hugging Face",
        planet: "NVIDIA",
      },
      takeaway: "혼자 중립성을 지키는 것보다, 파는 편이 나아졌다",
      takeawayY: 715,
      source:
        "Futurum Group · Fortune (2026.9) · Yahoo Finance(Quartz, CNBC 인터뷰 인용, 2026.9) · 우리 조 해석(가설)",
      notes: "",
    },

    {
      id: "act4",
      scene: "divider",
      act: 4,
      seconds: 6,
      heading: "대가는 Hugging Face의 중립성 그 자체",
      body: { no: "4막", sub: "약속은 문서에, 유인은 구조에" },
      notes: "4막입니다. 인수의 대가는 중립성 그 자체일 수 있습니다.",
    },

    {
      id: "tidal",
      scene: "tidal",
      act: 4,
      seconds: 65,
      kicker: "4막 · 중립성의 대가",
      heading: '약속은 말일 뿐 — <span class="y">중립성은 구조로 지켜질까</span>',
      lens: "플랫폼 흡수",
      body: {
        lensNote:
          "보완재 기업이 플랫폼을 사서, 이용을 자기 제품 쪽으로 묶는 것",
        say: {
          label: "NVIDIA의 말 · 8-K · 블로그 ({{nv-pledge-date}})",
          quotes: [
            "플랫폼 개방 유지",
            "멀티클라우드·멀티가속기 지원",
            "NVIDIA 컴퓨트 필수 아님",
          ],
        },
        doj: {
          title: "구조를 묻는 쪽 · 미 법무부 문의",
          line: "AI 유통의 핵심 지점을 장악하는지 문의 ({{doj-date}}, 로이터 보도)",
          note: "문의 단계 — 조사 발표 · 소송 아님",
        },
        keep: {
          label: "지킬 유인",
          big: "기울면 경쟁 칩사 · 모델사가 떠난다",
          small:
            "NVIDIA가 {{deal-usd-ko}}를 주고 산 중립성의 가치도 함께 사라진다",
        },
        tilt: {
          label: "기울 유인",
          num: "{{hf-rev-hours}}",
          lines: [
            "HF 1년 매출({{cmp-hf-rev}})",
            "= NVIDIA 데이터센터 매출 {{hf-rev-hours-exact}}",
          ],
          small: "분기 {{nv-dc-q}} ÷ {{q-days}} ({{nv-q-label}})",
        },
        viz: {
          left: "경쟁 칩사 · 모델사",
          right: "NVIDIA",
          hf: "Hugging Face",
          keepArrow: "지킬 유인",
          tiltArrow: "기울 유인",
          ask: "어느 쪽이 이길까?",
        },
      },
      source:
        "NVIDIA SEC Form 8-K · NVIDIA Blog (2026.9) · NVIDIA Q2 FY27 실적 발표 (2026.8) · Reuters (2026.10.28) · HF 매출: Sacra 연환산 추정 · 시간 환산은 자체 계산",
      notes:
        "NVIDIA의 개방 약속에는 기간도, 감독 장치도, 위반 시 제재도 없어서 말일 뿐이고, 그래서 미 법무부는 구조를 묻고 있습니다. 아직은 문의 단계입니다. 기울면 경쟁 칩사와 모델사가 떠나고 NVIDIA가 돈 주고 산 중립성의 가치도 사라지지만, HF의 1년 매출은 NVIDIA 데이터센터 매출 몇 시간치에 불과해 기울 유인도 큽니다. 어느 쪽이 이길지는 질문으로 남겨 두겠습니다.",
    },

    {
      id: "branches",
      scene: "branches",
      act: 4,
      seconds: 60,
      kicker: "4막 · 중립성의 대가",
      heading: "중립성이 깨지는 세 갈래",
      titleTag: "가설",
      body: {
        signal: "신호",
        rows: [
          [
            "경쟁 칩사의 이탈",
            "AMD · 구글 · 인텔이 경쟁사 자회사의 라이브러리를 계속 최적화할까",
            "{{series-d-year}}년엔 이들 모두가 HF 주주였다",
          ],
          [
            "기본값 세팅",
            "transformers 기본 경로, 추천 배포 옵션, 리더보드 정렬",
            "공식 지원은 유지돼도 기본값은 소유주 쪽으로 기울 수 있다",
          ],
          [
            "모델 공급자의 이탈",
            "대형 모델사가 다른 유통 채널을 찾을 가능성",
            "2막: HF의 수요는 소수 대형 모델에 의존",
          ],
        ],
      },
      source:
        "Futurum Group (시리즈 D) · Reuters 보도 · VentureBeat (2026.9, 보도) · 우리 조 분석",
      notes: "",
    },

    {
      id: "precedents",
      scene: "precedents",
      act: 4,
      seconds: 60,
      kicker: "4막 · 중립성의 대가",
      heading: "소유주를 따라간 오픈 플랫폼들",
      body: {
        head: ["선례", "인수", "당시 약속 · 구조", "이후"],
        rows: [
          [
            "Microsoft → GitHub",
            "{{gh-year}} · {{gh-price}}",
            "개발자 우선 · 독립 운영",
            "약 {{gh-indep}} 독립 운영 → {{gh-ceo-year}} CEO 사임, MS 조직으로 편입",
          ],
          [
            "Google → Android",
            "{{android-year}} · 비공개",
            "AOSP 오픈소스",
            "{{android-branch-year}} 개발을 내부 브랜치로 — 소스는 릴리스 후 공개",
          ],
          [
            "Oracle → MySQL",
            "{{mysql-year}} (Sun 인수)",
            "GPL 오픈소스",
            "인수 발표 후 창업자가 MariaDB로 선제 포크 ({{mariadb-year}})",
          ],
          [
            "NVIDIA → Hugging Face",
            "{{deal-year}} · {{deal-usd}}",
            "개방 유지 · 칩 중립성",
            "?",
          ],
        ],
      },
      takeaway:
        "라이선스는 열려 있어도, 개발 주도권과 조직 독립성은 결국 소유주를 따라갔다",
      takeawayY: 720,
      source:
        "Microsoft (2018.6) · GitHub Blog (2025.8) · Android Authority (2025.3) · Oracle (2010.1) · @IT (2009.5, MariaDB)",
      notes: "",
    },

    {
      id: "act5",
      scene: "divider",
      act: 5,
      seconds: 6,
      heading: "어떻게 지킬 것인가",
      body: { no: "결론", sub: "약속이 아니라, 구조로" },
      notes: "이제 결론입니다. 중립성을 어떻게 지킬 수 있을지 저희 조의 제언입니다.",
    },

    {
      id: "conditions",
      scene: "conditions",
      act: 5,
      seconds: 65,
      kicker: "결론 · 제언",
      heading: "중립성을 지키는 세 가지 구조",
      titleTag: "우리 조 제언",
      body: {
        /* [번호 · 이름, 제목, [요점(<b>=노란 강조)], 작은 글씨?] — 처음엔 제목만, 카드를 클릭하면 요점이 펼쳐진다 */
        cards: [
          [
            "01 · 강제",
            "구속력 있는 독립 감독",
            [
              "승인 조건: <b>멀티칩 · 기본값 비차별</b>",
              "<b>{{ms-atvi-term}}</b> 구속 · <b>외부 감독인</b>이 확인",
            ],
            "선례: MS–Activision, EU 조건부 승인 ({{ms-atvi-year}})",
          ],
          [
            "02 · 확인",
            "중립성 지표 공개",
            [
              "<b>분기마다</b> 기본값 변경 · 칩별 지원 공개",
              "기준선 = <b>인수 전 수치</b>",
            ],
          ],
          [
            "03 · 공동 운영",
            "경쟁사와 함께 운영하는 표준",
            [
              "transformers → <b>중립 재단</b>",
              "기본값 변경은 <b>사전 공개 · 이의 제기</b>",
            ],
            "선례: safetensors, {{safetensors-date}} PyTorch Foundation 합류",
          ],
        ],
        orbitLine: "지분은 넘어가도, 기술 주권은 함께",
        answers:
          '<b class="y">Q1</b> 중립성은 만든 가치만큼 수익이 되지 않았다 · <b class="y">Q2</b> 공급 집중은 인수로 풀리지 않는다 · <b class="y">Q3</b> HF는 이제 NVIDIA 생태계의 방어선',
        last: "중립성을 지키는 것은 약속이 아니라, 인수 종결 전에 걸어 두는 구조다",
        orbiters: [
          "NVIDIA",
          "AMD",
          "Google",
          "Amazon",
          "Intel",
          "Qualcomm",
          "IBM",
          "Salesforce",
        ] /* 6장의 궤도를 다시 부른다(수미상관) */,
      },
      source:
        "European Commission IP/23/2705 (2023.5) · PC Gamer (2023.5, 독립 감독인) · Hugging Face Blog (2026.4, safetensors) · 세 가지 구조는 우리 조 제안",
      notes:
        "수미상관: 1장의 점화가 다시 일어나고, 6장의 궤도가 돌아옵니다. 늘어났던 별이 다시 둥글게 — 구조가 중립성을 지킵니다.",
    },

    {
      id: "layersplit",
      scene: "layersplit",
      act: 5,
      seconds: 45,
      kicker: "결론 · 보완 ① 자체 전략",
      heading: "계층 분리: 유통은 중립, 실행은 NVIDIA에 개방",
      titleTag: "자체 전략",
      body: {
        /* 2026-12-18 사용자 요청: 기말 답안(보너스)의 HF 자체 대응방안 ① — 제출용이라 한 장 전체 */
        lead: "21장의 구조는 밖에서 거는 강제 — 감시 비용이 크고 기간이 끝나면 사라진다 → <b>각자의 이익만으로</b> 중립이 유지되는 구조",
        layers: [
          ["유통층 · Hub", "모델 저장 · 검색 · 랭킹 · 기본 다운로드", "칩 중립 유지", "hf",
            "칩사 · 모델사: 무료 핵심 공간이 그대로 → <b>떠날 이유가 없다</b>"],
          ["실행층 · 유료 서비스", "추론 · 학습 · 배포", "NVIDIA 최적화 · 우대 허용", "nv",
            "NVIDIA: 인수 효과를 <b>수익으로 바로 회수</b>"],
        ],
        whyTitle: "왜 NVIDIA도 받아들이나",
        why: [
          "이미 가속기 시장을 쥐고 있다 — Hub의 모델은 어차피 <b>NVIDIA GPU</b>에서 돈다",
          "Hub는 GPU 수요로 가는 <b>깔때기의 입구</b> — 입구가 넓을수록 이득",
          "기울여서 얻는 추가 이익은 작고, <b>이탈 · 반독점 위험</b>은 크다",
        ],
        lens: "개방은 가치 창출, 폐쇄는 가치 획득",
        lensNote: "유통층은 열어서 가치를 만들고, 실행층에서 가치를 가져간다",
      },
      source: "우리 조 제언(보완) · 수업: Week11 Open or Closed? (개방은 가치 창출, 폐쇄는 가치 획득) · Week12 거버넌스 도구(Architecture)",
      notes:
        "21장의 세 구조는 밖에서 거는 강제입니다. 규제 조건은 감시 비용이 크고 기간이 끝나면 사라집니다. 그래서 HF 스스로의 구조로 보완합니다. 첫째, 계층 분리입니다. 모델을 저장·검색·다운로드하는 유통층은 칩과 무관하게 두고, 유료 추론·학습 같은 실행층에서는 NVIDIA 최적화와 우대를 허용합니다. NVIDIA는 인수 효과를 바로 수익으로 거두고, 칩사와 모델사는 무료 핵심 공간이 그대로라 떠날 이유가 없습니다.",
    },

    {
      id: "subsidy",
      scene: "subsidy",
      act: 5,
      seconds: 45,
      kicker: "결론 · 보완 ② 자체 전략",
      heading: "보조금 재설계: 롱테일에게, 칩사에게는 돈 대신",
      titleTag: "자체 전략",
      body: {
        /* 2026-12-18 사용자 요청: 기말 답안(보너스)의 HF 자체 대응방안 ② */
        lead: "누구를 보조하나 — 대형 모델사 · 칩사가 아니라, 가격 · 품질에 민감한 <b>롱테일 모델 개발자 · 연구자</b>",
        head: ["누구에게", "무엇을", "왜 모두에게 이득인가"],
        rows: [
          ["롱테일 개발자 · 연구자", "무료 연산 크레딧<br><b>NVIDIA GPU</b>로 제공",
            "오픈 모델 ↑ → GPU 수요 ↑ → <b>NVIDIA 찬성</b><br><small>풀스택 전략과 충돌 없음</small>"],
          ["경쟁 칩사 (AMD · 구글 · 인텔)", "돈 대신 <b>동등 노출</b><br><small>칩별 지원 상태 표시 · 칩사 최적화 버전 노출</small>",
            "HF 비용 ≈ 0 · 칩사가 원하던 <b>'비차별 확실성'</b><br><small>Acrobat의 교차보조 논리</small>"],
        ],
        guard: "보조로 만든 모델도 <b>노출 · 랭킹은 칩과 무관</b> — ①의 구조가 보조금이 '기울이기'로 변하는 것을 막는다",
        lens: "보조는 가격 · 품질에 민감한 쪽에",
        last: "약속은 깨질 수 있다. 그래서 <b>깨는 것이 손해가 되는 구조</b>를 만든다",
      },
      source: "우리 조 제언(보완) · 수업: Week10 Launching Strategies in Two-Sided Markets · Week6 Subsidy-side 설정 · 9장 롱테일",
      notes:
        "둘째, 보조금 재설계입니다. 보조는 대형 모델사나 칩사가 아니라 롱테일 개발자에게 줍니다. 무료 연산 크레딧을 NVIDIA GPU로 주면 오픈 모델이 늘고 GPU 수요가 늘어 NVIDIA도 찬성합니다. 경쟁 칩사에는 돈 대신 칩별 지원 상태를 동등하게 보여 줍니다. HF 비용은 거의 없고, 칩사가 원하는 비차별의 확실성을 줍니다. 노출과 랭킹은 칩과 무관하니 ①이 보조금의 기울이기를 막습니다. 약속은 깨질 수 있으니, 깨는 것이 손해가 되는 구조를 만듭니다.",
    },

    {
      id: "discussion",
      scene: "discussion",
      act: 5,
      seconds: 40,
      kicker: "DISCUSSION",
      heading: "함께 생각해 볼 질문",
      body: {
        questions: [
          [
            "Q1",
            "중립성은 '약속'으로 지켜지나, '구조'로만 지켜지나?",
            [
              "약속과 평판 — GitHub는 {{gh-indep}}간 독립 운영됐다",
              "구조뿐 — MySQL은 결국 포크로 갈라졌다",
            ],
          ],
          [
            "Q2",
            "우리가 AMD · 구글이라면 HF에 계속 모델을 올릴까?",
            [
              "계속 — 개발자가 있는 곳을 떠날 수 없다",
              "축소 — 경쟁사 자회사의 최적화에 투자하지 않는다",
            ],
          ],
          [
            "Q3",
            "HF가 기울면, 개방형 대안 플랫폼이 나타날까?",
            [
              "나타난다 — MS가 Netscape를 눌렀어도 Google 같은 개방형 대안이 나왔다",
              "어렵다 — 모델 · 데이터 · 개발자가 쌓인 허브는 옮기기 어렵다",
            ],
          ],
        ],
        thanks: "Q &amp; A · 감사합니다 🤗",
      },
      source:
        "NVIDIA SEC Form 8-K (2026.9.2) · NVIDIA Blog · Fortune · Futurum Group · Axios · eWeek · Constellation Research · The Decoder(Reuters) · MLex · Hugging Face Docs · HF State of Open Source · Sacra",
      notes: "",
    },
  ],
};
