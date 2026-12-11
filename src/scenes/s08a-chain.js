/* Slide 12 · 3막 — 왜 NVIDIA는 HF를 인수하려 했나 ① 가치사슬 (2026-12-12 사용자 요청: 가치사슬 → 사분면 → 가격 순서).
   위: AI 가치사슬 5단계(가로). 단계마다 NVIDIA의 자리(초록 = GPU가 일하는 강점, 주황 = 쥐지 못한 빈자리)와 수익 크기.
   아래 왼쪽: NVIDIA의 약점 한 줄. 아래 가운데: HF가 가진 것 4장 — 별에서 떨어져 나와 HF의 두 단계 밑에 붙는다.
   하늘: HF 별 + 오른쪽 NVIDIA 행성(키 'nv').
   timeline ≈ 4.4 s: 사슬 → NVIDIA 자리 → HF 두 단계 점등 + 수익 → 약점 → HF 자산 카드 → 요점 */
Scenes.register('chain', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const COLW = 260, GAP = 35, X = i => 80 + i * (COLW + GAP), Y0 = 172;

    const stages = B.stages.map(([nm, sub, who]) => ({ nm, sub, who }));
    const boxes = stages.map((s, i) => box('card ch-stage' + (s.who === 'hf' ? ' hf' : ''), `<b>${T(s.nm)}</b>${s.sub ? `<small>${T(s.sub)}</small>` : ''}`, X(i), Y0, COLW, 92));
    const arrows = stages.slice(1).map((_, i) => box('ch-arr', '→', X(i + 1) - GAP, Y0 + 30, GAP));
    const tags = stages.map((s, i) => box('ch-tag ' + s.who, T(B.tags[s.who]), X(i), Y0 + 104, COLW));
    const revs = B.stages.map(([, , , r], i) => r && box('ch-rev ' + r, `<i></i>${T(B.rev[r])}`, X(i), Y0 + 146, COLW)).filter(Boolean);

    const weak = box('card ch-weak', `<div class="t">${T(B.weak.title)}</div><div class="d">${T(B.weak.text)}</div>`, 80, 420, 556, 100);
    const ahead = box('ch-ahead', `${T(B.assetsTitle)} <span class="tag hyp">${T(B.assetsTag)}</span>`, X(2), 384);
    const KH = 44, cards = B.assets.map(([nm, col], i) => {
      const same = B.assets.filter(a => a[1] === col), k = same.indexOf(B.assets[i]);
      const e = box('card ch-asset', T(nm), X(col), 420 + k * (KH + 12), COLW, KH); e._x = X(col); e._y = 420 + k * (KH + 12); return e;
    });

    const SX = 1330, SY = 560;
    const tl = gsap.timeline({ paused: true });
    Kit.rise(tl, boxes, .05, { d: .45, y: 12, stagger: .12 });
    Kit.rise(tl, arrows, .3, { d: .35, y: 0, stagger: .12 });
    Kit.rise(tl, tags.filter((_, i) => stages[i].who === 'nv'), 1.0, { d: .4, y: 6, stagger: .1 });
    const hf = boxes.filter((_, i) => stages[i].who === 'hf'), tH = 1.5;
    tl.fromTo(hf, { borderColor: '#2C2C34', boxShadow: '0 0 0 0 rgba(255,210,30,0)' }, { borderColor: '#FFD21E', boxShadow: '0 0 22px 2px rgba(255,210,30,.3)', duration: .45, stagger: .12 }, tH);
    Kit.rise(tl, tags.filter((_, i) => stages[i].who === 'hf'), tH + .1, { d: .4, y: 6, stagger: .1 });
    Kit.rise(tl, revs, tH + .4, { d: .35, y: 0, stagger: .08 });
    tl.fromTo(revs.map(r => r.firstChild), { scale: 0 }, { scale: 1, duration: .45, ease: 'back.out(2)', stagger: .08 }, tH + .4);
    Kit.rise(tl, weak, 2.4, { d: .55, x: -20, y: 0 });
    Kit.rise(tl, ahead, 2.8, { d: .4 });
    cards.forEach((c, i) => tl.fromTo(c, { autoAlpha: 0, x: SX - (c._x + COLW / 2), y: SY - (c._y + KH / 2), scale: .25 },
      { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: .95, ease: 'power3.inOut' }, 2.9 + i * .15));
    Kit.rise(tl, F.takeaway, 4.1, { d: .6 });

    return { tl, els: { ...F, boxes, tags, revs, weak, cards },
      draw(g, A) {
        Cosmos.planetA(g, 'nv', 1780, SY, 330, { lx: SX, ly: SY });
        Cosmos.text(g, T(B.planet), 1780 - 330 - 20, SY - 170, { size: 18, weight: 800, color: '#76B900', align: 'right', alpha: Cosmos.arrive });
        Cosmos.hero(g, SX, SY, 26, { n: 900 });
        Cosmos.text(g, T(B.star), SX, SY + 80, { size: 15, alpha: Cosmos.arrive });
      } };
  },
});
