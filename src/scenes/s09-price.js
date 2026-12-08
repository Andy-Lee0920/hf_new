/* Slide 9 · 3막 — $12.93B는 무엇의 값인가. 왼쪽 별, 오른쪽에 7장보다 크고 가까운 행성.
   steps: ① 금액 카운트업 + 누적 막대 ② 카드 4장이 별에서 떨어져 나와 행성 쪽으로 날아가 정렬 ③ 마지막 문장 */
Scenes.register('price', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const amount = box('amount', '', 80, 140), sub = box('sub', T(B.sub), 84, 272, 600);
    const vals = B.split.map(([id]) => (ctx.fact(id) || { value: 0 }).value), tot = vals.reduce((a, b) => a + b, 0), BW = 520;
    const sbar = box('sbar', B.split.map(([, c], i) => `<i class="${c}" style="width:${(vals[i] / tot * BW).toFixed(1)}px"></i>`).join(''), 84, 640, BW, 24);
    const segs = [...sbar.children];
    const stext = box('stext', T(B.splitText), 84, 678, 640), mult = box('mult', T(B.multiple), 84, 710, 640);
    const gets = box('gets', T(B.gets), 700, 194, 400);
    const SX = 300, SY = 470, CW = 380;
    const cards = B.cards.map((c, i) => box('card gcard', T(c), 700, 232 + i * 88, CW, 72));
    const last = box('last', T(B.last), 700, 596, 560);
    const cnt = Kit.counter(T(B.amount)), st = { c: 0 };

    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    step(); Kit.rise(tl, amount, 0, { d: .5 }); tl.to(st, { c: 1, duration: 1.4, ease: 'power2.out' }, 0);
    Kit.rise(tl, sub, .4, { d: .5 }); Kit.rise(tl, sbar, .5, { d: .3, y: 0 });
    tl.fromTo(segs[0], { scaleX: 0 }, { scaleX: 1, duration: .7, ease: 'power2.out' }, .6).fromTo(segs[1], { scaleX: 0 }, { scaleX: 1, duration: .3 }, 1.3);
    Kit.rise(tl, [stext, mult], 1.1, { d: .5, stagger: .15 });
    let t = step(); Kit.rise(tl, gets, t, { d: .4 });
    cards.forEach((c, i) => tl.fromTo(c, { autoAlpha: 0, x: SX - (700 + CW / 2), y: SY - (232 + i * 88 + 36), scale: .22 },
      { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 1.05, ease: 'power3.inOut' }, t + .15 + i * .18));
    Kit.rise(tl, last, step(), { d: .6 });

    return { tl, els: { ...F, amount, cards, last },
      draw(g, A) {
        Cosmos.planetA(g, 'nv', 1670, 470, 440, { lx: SX, ly: SY });
        Cosmos.text(g, T(B.planet), 1670 - 440 - 26, 470, { size: 18, weight: 800, color: '#76B900', align: 'right', alpha: Cosmos.arrive });
        Cosmos.hero(g, SX, SY, 30, { n: 1100 });
        Cosmos.text(g, T(B.star), SX, SY + 84, { size: 15, alpha: Cosmos.arrive });
        Kit.setText(amount, cnt(st.c));
      } };
  },
});
