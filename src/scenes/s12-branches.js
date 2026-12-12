/* Slide 12 · 4막 — 중립이 깨지는 세 갈래(가설; 2026-12-12 '커뮤니티 포크' 삭제). 화면 폭 전체 카드 3줄, 체크박스와 '신호'.
   steps: ①②③ 한 줄씩 등장하며 체크 표시가 그려짐 */
Scenes.register('branches', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const rows = B.rows.map(([t, d, s], i) => box('card brow',
      `<div class="cb"><svg viewBox="0 0 30 30"><path d="M7 15.5l5.5 5.5L23.5 9"/></svg></div>`
      + `<div class="main"><div class="t">${T(t)}</div><div class="d">${T(d)}</div></div>`
      + `<div class="sig"><div class="sl">${T(B.signal)}</div><div class="sd">${T(s)}</div></div>`, 80, 176 + i * 168, 1440, 140));
    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    rows.forEach(r => {
      const t = step(); Kit.rise(tl, r, t, { d: .55, x: -30, y: 0 });
      tl.fromTo(r.querySelector('path'), { strokeDashoffset: 30 }, { strokeDashoffset: 0, duration: .4, ease: 'power2.out' }, t + .5);
    });
    return { tl, els: { ...F, rows },
      draw(g, A) { Cosmos.hero(g, 1468, 104, 9, { n: 260, bright: .8 }); } };
  },
});
