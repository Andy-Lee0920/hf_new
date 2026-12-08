/* Slide 6 · 2막 Q2 — 롱테일: 점 격자 40×14. 절반이 흐려지고, 3~4%만 금빛으로 커지며 다른 점의 빛이 그쪽으로 모인다.
   steps: ① 모든 점이 같은 밝기로 ② 절반이 흐려짐 + ≈50% ③ 금빛 소수 + 빛 줄기 + 49.6% + 요점 */
Scenes.register('longtail', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const cap = box('cap', T(B.caption), 90, 470, 740);
    const b1 = box('bignum', '', 880, 168, 640), d1 = box('bigdesc', T(B.big1[1]), 880, 270, 640);
    const b2 = box('bignum y', '', 880, 340, 640), d2 = box('bigdesc', T(B.big2[1]), 880, 442, 640);
    const more = box('more', T(B.more), 880, 530, 640);
    const c1 = Kit.counter(T(B.big1[0])), c2 = Kit.counter(T(B.big2[0]));

    const COLS = 40, ROWS = 14, GX = 96, GY = 200, SPC = 18.4, R = Cosmos.rng(606), D = [];
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) D.push({ x: GX + c * SPC, y: GY + r * SPC, c, dim: R() < .5, gold: false });
    const bright = D.filter(d => !d.dim);
    for (let n = 0; n < 20;) { const d = bright[(R() * bright.length) | 0]; if (!d.gold) { d.gold = true; n++; } }   /* 20 / 560 ≈ 3.6% */
    const golds = D.filter(d => d.gold), streams = [];
    for (let i = 0; i < 80; i++) {
      const s = bright[(R() * bright.length) | 0]; if (s.gold) continue;
      let best = golds[0], bd = 1e9; for (const gd of golds) { const dd = Math.hypot(gd.x - s.x, gd.y - s.y); if (dd < bd) { bd = dd; best = gd; } }
      streams.push([s, best, R(), .25 + R() * .3]);
    }
    const st = { a: 0, dim: 0, gold: 0, c1: 0, c2: 0 };

    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    step(); tl.to(st, { a: 1, duration: 1.2, ease: 'none' }, 0); Kit.rise(tl, cap, .6, { d: .5 });
    let t = step(); tl.to(st, { dim: 1, duration: .9, ease: 'power1.inOut' }, t);
    Kit.rise(tl, [b1, d1], t + .1, { d: .5, stagger: .15 }); tl.to(st, { c1: 1, duration: 1, ease: 'power2.out' }, t + .1);
    t = step(); tl.to(st, { gold: 1, duration: 1.2, ease: 'power2.out' }, t);
    Kit.rise(tl, [b2, d2], t + .2, { d: .5, stagger: .15 }); tl.to(st, { c2: 1, duration: 1.2, ease: 'power2.out' }, t + .2);
    Kit.rise(tl, more, t + .9, { d: .5 }); Kit.rise(tl, F.takeaway, t + 1.4, { d: .6 });

    const SG = Cosmos.sprite(255, 200, 60);
    return { tl, els: { ...F, cap, b1, b2, more },
      draw(g, A) {
        Cosmos.hero(g, 1468, 104, 9, { n: 260, bright: .8 });
        g.globalCompositeOperation = 'source-over';
        g.fillStyle = '#fff';
        for (const d of D) {
          const ai = Math.max(0, Math.min(1, st.a * 1.8 - d.c / COLS * .8)); if (ai <= 0) continue;
          let al = .6 * ai; if (d.dim) al *= 1 - .8 * st.dim; if (d.gold) al *= 1 - st.gold;
          g.globalAlpha = al; g.beginPath(); g.arc(d.x, d.y, 2.2, 0, 6.283); g.fill();
        }
        if (st.gold > 0) {
          g.globalAlpha = .07 * st.gold; g.strokeStyle = '#FFD21E'; g.lineWidth = 1; g.beginPath();
          for (const [s, e] of streams) { g.moveTo(s.x, s.y); g.lineTo(e.x, e.y); } g.stroke();
          g.globalCompositeOperation = 'lighter';
          for (const [s, e, ph, sp] of streams) {
            const p = (ph + A * sp) % 1;
            Cosmos.dot(g, SG, s.x + (e.x - s.x) * p, s.y + (e.y - s.y) * p, 4, st.gold * .9 * Math.sin(p * Math.PI));
          }
          for (const d of golds) {
            const tw = 1 + .12 * Math.sin(A * 2.2 + d.x);
            Cosmos.dot(g, SG, d.x, d.y, (3 + 9 * st.gold) * tw, st.gold);
          }
        }
        g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
        Kit.setText(b1, c1(st.c1)); Kit.setText(b2, c2(st.c2));
      } };
  },
});
