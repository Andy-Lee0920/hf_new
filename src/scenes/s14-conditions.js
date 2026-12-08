/* Slide 14 · 결론 — HF가 중립을 지키는 세 가지 조건. 11장처럼 늘어난 별이 고리·카드가 생길 때마다 원형으로 돌아온다.
   steps: ①②③ 고리 하나 + 카드 하나(③에서 완전한 원형 + 밝아짐) ④ Q1~Q3 답과 마지막 줄 */
Scenes.register('conditions', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const cards = B.cards.map(([n, t, d], i) => box('card ccard', `<div class="n">${T(n)}</div><div class="t">${T(t)}</div><div class="d">${T(d)}</div>`, 145 + i * 445, 424, 420, 168));
    const ans = box('ans', T(B.answers), 0, 636, 1600), last = box('lastline', T(B.last), 0, 690, 1600);
    const SX = 800, SY = 236, st = { sx: 2.3, sy: .76, b: .85, r0: 0, r1: 0, r2: 0 };
    const SHAPE = [[1.75, .84], [1.32, .93], [1, 1]];

    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    cards.forEach((c, i) => {
      const t = step();
      tl.to(st, { ['r' + i]: 1, duration: 1, ease: 'power2.inOut' }, t)
        .to(st, { sx: SHAPE[i][0], sy: SHAPE[i][1], duration: 1.1, ease: 'power2.inOut' }, t);
      if (i === 2) tl.to(st, { b: 1.4, duration: 1, ease: 'power2.out' }, t + .4);
      Kit.rise(tl, c, t + .25, { d: .6 });
    });
    const t = step(); Kit.rise(tl, ans, t, { d: .6 }); Kit.rise(tl, last, t + .6, { d: .7 });

    return { tl, els: { ...F, cards, ans, last },
      draw(g, A) {
        Cosmos.planetA(g, 'nv', 1840, 250, 300, { lx: SX, ly: SY });
        Cosmos.hero(g, SX, SY, 30, { n: 1200, sx: st.sx, sy: st.sy, bright: st.b });
        g.globalCompositeOperation = 'source-over';
        [150, 216, 282].forEach((rx, i) => {
          const p = st['r' + i]; if (p <= 0) return;
          g.strokeStyle = `rgba(255,210,30,${[.6, .38, .22][i]})`; g.lineWidth = 1.6; g.globalAlpha = 1;
          g.beginPath(); g.ellipse(SX, SY, rx, rx * .22, -.06, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); g.stroke();
        });
      } };
  },
});
