/* Slide 12 · 3막 — 왜 NVIDIA는 HF를 인수하려 했나 ① 가치사슬 (2026-12-12 사용자 요청: 가치사슬 → 사분면 → 가격 순서).
   첫 화면: 가운데 AI 가치사슬 5단계(가로)만. 단계마다 NVIDIA의 자리(초록 = GPU가 일하는 강점, 주황 = 쥐지 못한 빈자리)와 수익 크기.
   클릭 한 번 더(stops: 'more', 사용자 요청: 내용이 많아 나눠 보이기): HF 두 단계만 남기고 어두워지며,
   그 아래 패널이 겹쳐 뜬다 — 왼쪽 NVIDIA의 약점, 오른쪽 HF가 가진 것 4장(HF 두 단계 바로 밑). 그다음 요점. 다음 클릭에 13장.
   하늘: HF 별 + 오른쪽 아래 NVIDIA 행성(키 'nv').
   timeline ≈ 2.2 s | stop | ≈ 1.9 s */
Scenes.register('chain', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const COLW = 260, GAP = 35, X = i => 80 + i * (COLW + GAP), Y0 = 318;

    const stages = B.stages.map(([nm, sub, who]) => ({ nm, sub, who }));
    const isHF = i => stages[i].who === 'hf';
    const boxes = stages.map((s, i) => box('card ch-stage' + (s.who === 'hf' ? ' hf' : ''), `<b>${T(s.nm)}</b>${s.sub ? `<small>${T(s.sub)}</small>` : ''}`, X(i), Y0, COLW, 92));
    const arrows = stages.slice(1).map((_, i) => box('ch-arr', '→', X(i + 1) - GAP, Y0 + 30, GAP));
    const tags = stages.map((s, i) => box('ch-tag ' + s.who, T(B.tags[s.who]), X(i), Y0 + 104, COLW));
    const revs = B.stages.map(([, , , r], i) => r && Object.assign(box('ch-rev ' + r, `<i></i>${T(B.rev[r])}`, X(i), Y0 + 146, COLW), { _i: i })).filter(Boolean);

    /* the overlay panel (second click): weakness on the left, HF's four assets right under HF's two stages */
    const PX = 80, PY = 560, PW = X(3) + COLW - PX + 24, PH = 172;
    const panel = box('ch-panel', '', PX - 12, PY - 14, PW, PH);
    const weak = box('ch-weak', `<div class="t">${T(B.weak.title)}</div><div class="d">${T(B.weak.text)}</div>`, PX + 12, PY + 4, X(2) - PX - 60);
    const ahead = box('ch-ahead', `${T(B.assetsTitle)} <span class="tag hyp">${T(B.assetsTag)}</span>`, X(2), PY - 2);
    const KH = 44, cards = B.assets.map(([nm, col], i) => {
      const same = B.assets.filter(a => a[1] === col), k = same.indexOf(B.assets[i]);
      return box('card ch-asset', T(nm), X(col), PY + 34 + k * (KH + 10), COLW, KH);
    });
    const ties = [2, 3].map(c => box('ch-tie', '', X(c) + COLW / 2 - 1, Y0 + 182, 2, PY - (Y0 + 182) - 18));

    const SX = 1400, SY = 610;
    const tl = gsap.timeline({ paused: true });
    Kit.rise(tl, boxes, .05, { d: .45, y: 12, stagger: .12 });
    Kit.rise(tl, arrows, .3, { d: .35, y: 0, stagger: .12 });
    Kit.rise(tl, tags.filter((_, i) => !isHF(i)), .95, { d: .4, y: 6, stagger: .1 });
    const hf = boxes.filter((_, i) => isHF(i)), tH = 1.35;
    tl.fromTo(hf, { borderColor: '#2C2C34', boxShadow: '0 0 0 0 rgba(255,210,30,0)' }, { borderColor: '#FFD21E', boxShadow: '0 0 22px 2px rgba(255,210,30,.3)', duration: .45, stagger: .12 }, tH);
    Kit.rise(tl, tags.filter((_, i) => isHF(i)), tH + .1, { d: .4, y: 6, stagger: .1 });
    Kit.rise(tl, revs, tH + .35, { d: .35, y: 0, stagger: .08 });
    tl.fromTo(revs.map(r => r.firstChild), { scale: 0 }, { scale: 1, duration: .45, ease: 'back.out(2)', stagger: .08 }, tH + .35);

    /* ── stop: second click ── */
    tl.addLabel('more', tl.duration() + .05);
    const dim = [...boxes.filter((_, i) => !isHF(i)), ...arrows, ...tags.filter((_, i) => !isHF(i)), ...revs.filter(r => !isHF(r._i))];
    tl.to(dim, { opacity: .22, duration: .45, ease: 'power1.out' }, 'more');
    tl.fromTo(hf, { scale: 1 }, { scale: 1.03, duration: .45, ease: 'power2.out' }, 'more');
    tl.fromTo(panel, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .5, ease: 'power2.out' }, 'more+=.1');
    tl.fromTo(ties, { scaleY: 0, autoAlpha: 0 }, { scaleY: 1, autoAlpha: 1, duration: .35, ease: 'power2.out' }, 'more+=.25');
    Kit.rise(tl, weak, tl.labels.more + .35, { d: .5, x: -16, y: 0 });
    Kit.rise(tl, ahead, tl.labels.more + .45, { d: .4 });
    Kit.rise(tl, cards, tl.labels.more + .55, { d: .45, y: 10, stagger: .1 });
    Kit.rise(tl, F.takeaway, tl.labels.more + 1.3, { d: .6 });

    return { tl, stops: ['more'], els: { ...F, boxes, tags, revs, panel, weak, cards },
      draw(g, A) {
        Cosmos.planetA(g, 'nv', 1790, SY + 40, 290, { lx: SX, ly: SY });
        Cosmos.text(g, T(B.planet), 1790 - 290 - 18, SY + 150, { size: 18, weight: 800, color: '#76B900', align: 'right', alpha: Cosmos.arrive });
        Cosmos.hero(g, SX, SY, 22, { n: 800 });
        Cosmos.text(g, T(B.star), SX, SY + 72, { size: 15, alpha: Cosmos.arrive });
      } };
  },
});
