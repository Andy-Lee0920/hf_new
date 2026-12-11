/* Slide 10 · 3막 Q3 — 거절했던 HF는 왜 먼저 찾아갔나. 별의 빛 입자가 줄기를 이루며 거대한 초록 행성으로 빨려 들어간다(계속).
   steps: ① 먼저 접근한 사실(별 위) ②③④ 카드 한 장씩 ⑤ 요점 */
Scenes.register('why', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const tagOf = k => `<span class="tag ${k}">${T(B.tags[k])}</span>`, [aTag, aText, aBy] = B.approach;
    const approach = box('approach', `${tagOf(aTag)}<b>${T(aText)}</b><small>${T(aBy)}</small>`, 650, 172, 470);
    const cards = B.cards.map(([lab, tag, tt, d, dTag], i) => box('card wcard',
      `${tagOf(tag)}<div class="lab">${T(lab)}</div><div class="tt">${T(tt)}</div><div class="d">${dTag ? tagOf(dTag) : ''}${T(d)}</div>`, 80, 168 + i * 170, 520, 152));
    const SX = 730, SY = 470, PX = 1580, PR = 410, EX = PX - PR;
    const N = 560, R = Cosmos.rng(1010), P = [];
    for (let i = 0; i < N; i++) { const u = R() + R() + R() - 1.5; P.push([R(), .07 + R() * .1, u, 1.4 + R() * 2, R() * 6.28]); }

    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    Kit.rise(tl, approach, step(), { d: .6 });
    cards.forEach(c => Kit.rise(tl, c, step(), { d: .6, x: -24, y: 0 }));
    Kit.rise(tl, F.takeaway, step(), { d: .6 });

    const SP = Cosmos.sprite(255, 210, 30);
    return { tl, els: { ...F, approach, cards },
      draw(g, A) {
        Cosmos.planetA(g, 'nv', PX, SY, PR, { lx: SX, ly: SY });
        Cosmos.text(g, T(B.planet), PX - PR * .78 - 24, SY - PR * .62, { size: 18, weight: 800, color: '#76B900', align: 'right', alpha: Cosmos.arrive });
        g.globalCompositeOperation = 'lighter';
        for (const [ph, sp, off, s, wv] of P) {
          const p = (ph + A * sp) % 1, q = Math.pow(p, 1.5);
          const x = SX + 26 + (EX + 8 - SX - 26) * q;
          const y = SY + off * (16 + 70 * Math.sin(Math.min(1, q * 1.15) * Math.PI) * (1 - q * .5)) + 5 * Math.sin(A * 1.3 + wv);
          Cosmos.dot(g, SP, x, y, s * 2.3 * (1 - q * .45), .8 * Math.min(1, p * 10) * (1 - Math.pow(q, 5)));
        }
        Cosmos.glow(g, EX + 10, SY, 120, .12);
        Cosmos.hero(g, SX, SY, 30, { n: 1000 });
        Cosmos.text(g, T(B.star), SX, SY + 90, { size: 15, alpha: Cosmos.arrive });
      } };
  },
});
