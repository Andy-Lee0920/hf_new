/* Slide 2 · 오프닝 "결론부터" — 큰 문장 2줄, 막 요약 4줄, 오른쪽에 맥동하는 작은 별.
   steps: ① 문장 2줄 ② ~ ⑤ 막 요약 한 줄씩 */
Scenes.register('thesis', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const lines = B.lines.map((s, i) => box('big', T(s), 80, 196 + i * 56, 1000));
    const rows = B.acts.map(([a, t, d], i) => box('actrow', `<span class="a">${T(a)}</span><span class="t">${T(t)}</span><span class="d">${T(d)}</span>`, 80, 372 + i * 82, 960));

    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    step(); Kit.rise(tl, lines[0], 0, { d: .7 }); Kit.rise(tl, lines[1], .8, { d: .7 });
    rows.forEach(r => Kit.rise(tl, r, step(), { x: -26, y: 0, d: .6 }));

    return { tl, els: { ...F, lines, rows },
      draw(g, A) {
        Cosmos.hero(g, 1250, 440, 26, { n: 760, pulse: .09 });
        Cosmos.text(g, T(B.star), 1250, 548, { size: 15, alpha: Cosmos.arrive });
      } };
  },
});
