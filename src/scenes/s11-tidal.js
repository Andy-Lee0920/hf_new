/* Slide 11 · 4막 — 조석력: 양쪽 끝의 어두운 거대 행성 2개(별 쪽에 노란 테두리 빛)가 다가오며 별을 가로로 늘이고 입자 꼬리를 끌어간다.
   steps: ① 행성이 다가오며 별이 늘어남(연속) ② 약속 카드 ③ 질문 카드 ④ 아래 문장 */
Scenes.register('tidal', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const card = (c, cls, x) => box('card tcard ' + cls, `<h3>${T(c.title)}</h3>${c.lines.map(l => `<p>${T(l)}</p>`).join('')}${c.note ? `<p class="note">${T(c.note)}</p>` : ''}`, x, 156, 470);
    const promise = card(B.promise, 'c-g', 320), question = card(B.question, 'c-o', 810);
    const l1 = box('l1', `<span class="plate">${T(B.line1)}</span>`, 0, 666, 1600), l2 = box('l2', `<span class="plate">${T(B.line2)}</span>`, 0, 716, 1600);
    const SX = 800, SY = 520, PR = 330, st = { pl: 0 };
    const N = 700, R = Cosmos.rng(1111), P = [];
    for (let i = 0; i < N; i++) P.push([i % 2 ? 1 : -1, R(), .05 + R() * .08, R() + R() - 1, 1.3 + R() * 1.8]);

    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    step(); tl.to(st, { pl: 1, duration: 2.6, ease: 'power1.inOut' }, 0);
    Kit.rise(tl, promise, step(), { d: .6 });
    Kit.rise(tl, question, step(), { d: .6 });
    const t = step(); Kit.rise(tl, l1, t, { d: .6 }); Kit.rise(tl, l2, t + .5, { d: .6 });

    const SP = Cosmos.sprite(255, 210, 30);
    return { tl, els: { ...F, promise, question, l1, l2 },
      draw(g, A) {
        const p = st.pl, lx = -480 + 310 * p, rx = 2080 - 310 * p, sx = 1 + 1.3 * p, sy = 1 - .22 * p;
        Cosmos.planetA(g, 'tideL', lx, SY, PR, { rim: '255,210,30', lx: SX, ly: SY });
        Cosmos.planetA(g, 'nv', rx, SY, PR, { rim: '255,210,30', lx: SX, ly: SY });
        if (p > 0) {
          g.globalCompositeOperation = 'lighter';
          for (const [side, ph, sp, off, s] of P) {
            const u = (ph + A * sp) % 1, q = Math.pow(u, 1.25);
            const x0 = SX + side * 30 * sx, x1 = side > 0 ? rx - PR + 6 : lx + PR - 6;
            const x = x0 + (x1 - x0) * q, y = SY + off * (10 + 46 * q) * (1 - .3 * q);
            Cosmos.dot(g, SP, x, y, s * 2.2 * (1 - q * .4), p * .75 * Math.min(1, u * 8) * (1 - Math.pow(q, 4)));
          }
        }
        Cosmos.hero(g, SX, SY, 32, { n: 1200, sx, sy });
      } };
  },
});
