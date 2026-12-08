/* Slide 7 · 2막 — 2025년 NVIDIA의 투자 제안을 거절. 가운데 노란 별, 오른쪽 끝에 초록 테두리 행성.
   steps: ① 행성이 살짝 다가오고 제안이 나타남 ② $500M 취소선 + '거절' 도장 ③ 행성이 다시 물러남 + 요점 */
Scenes.register('refusal', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const when = box('when', T(B.when), 80, 192);
    const amount = box('amount', `<span class="strike">${T(B.amount)}<i class="bar"></i></span>`, 80, 222);
    const terms = box('terms', T(B.terms), 80, 372);
    const stamp = box('stamp', T(B.stamp), 86, 438);
    const why = box('why', T(B.why), 80, 556, 660);
    const bar = amount.querySelector('.bar'), num = amount.querySelector('.strike');
    const SX = 840, SY = 440, PR = 330, st = { px: 1810 };

    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    step(); tl.to(st, { px: 1690, duration: 1.4, ease: 'power2.inOut' }, 0);
    Kit.rise(tl, [when, amount, terms], .2, { d: .6, stagger: .15 });
    let t = step();
    tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: .45, ease: 'power2.inOut' }, t)
      .to(num, { color: '#77777f', duration: .45 }, t)
      .fromTo(stamp, { autoAlpha: 0, scale: 2.4, rotation: -16 }, { autoAlpha: 1, scale: 1, rotation: -5, duration: .28, ease: 'power4.in' }, t + .55)
      .fromTo(stamp, { x: 0 }, { x: 4, duration: .05, repeat: 3, yoyo: true, ease: 'none' }, t + .83);
    Kit.rise(tl, why, t + 1.1, { d: .5 });
    t = step(); tl.to(st, { px: 1790, duration: 1.2, ease: 'power2.inOut' }, t); Kit.rise(tl, F.takeaway, t + .4, { d: .6 });

    return { tl, els: { ...F, when, amount, stamp, why },
      draw(g, A) {
        Cosmos.planetA(g, 'nv', st.px, SY, PR, { lx: SX, ly: SY });
        Cosmos.text(g, T(B.planet), st.px - PR - 26, SY, { size: 18, weight: 800, color: '#76B900', align: 'right', alpha: Cosmos.arrive });
        Cosmos.hero(g, SX, SY, 30, { n: 1100 });
        Cosmos.text(g, T(B.star), SX, SY + 96, { size: 15, alpha: Cosmos.arrive });
      } };
  },
});
