/* Slide 14 · 3막 — $12.93B는 무엇의 값인가. 왼쪽: 금액 · 계약 정보 · 지급 구성 막대 + 별. 가운데: 매출 대비 배수 카드.
   오른쪽: 7장보다 크고 가까운 행성.
   2026-12-12 사용자 요청: 가치사슬은 12장(왜 인수하려 했나 ①)으로 옮기고, 이 장은 가격 이야기만 남긴다.
   steps: ① 금액 카운트업 + 누적 막대 ② 배수 카드(카운트업) → 마지막 문장 */
Scenes.register('price', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const amount = box('amount', '', 80, 140), sub = box('sub', T(B.sub), 84, 272, 600);
    const vals = B.split.map(([id]) => (ctx.fact(id) || { value: 0 }).value), tot = vals.reduce((a, b) => a + b, 0), BW = 520;
    const sbar = box('sbar', B.split.map(([, c], i) => `<i class="${c}" style="width:${(vals[i] / tot * BW).toFixed(1)}px"></i>`).join(''), 84, 640, BW, 24);
    const segs = [...sbar.children];
    const stext = box('stext', T(B.splitText), 84, 678, 640);
    const SX = 300, SY = 470;

    const V = B.verdict;
    const verdict = box('card verdict', `<div class="pre">${T(V.pre)}</div><div class="big"><span class="num"></span><small>${T(V.note)}</small></div>`
      + `<div class="l1">${T(V.lines[0])}</div><div class="l2">${T(V.lines[1])}</div>`, 700, 250, 500, 280);
    const num = verdict.querySelector('.num'), l1 = verdict.querySelector('.l1'), l2 = verdict.querySelector('.l2');
    const cnt = Kit.counter(T(B.amount)), cntV = Kit.counter(T(V.big)), st = { c: 0, v: 0 };

    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    step(); Kit.rise(tl, amount, 0, { d: .5 }); tl.to(st, { c: 1, duration: 1.4, ease: 'power2.out' }, 0);
    Kit.rise(tl, sub, .4, { d: .5 }); Kit.rise(tl, sbar, .5, { d: .3, y: 0 });
    tl.fromTo(segs[0], { scaleX: 0 }, { scaleX: 1, duration: .7, ease: 'power2.out' }, .6).fromTo(segs[1], { scaleX: 0 }, { scaleX: 1, duration: .3 }, 1.3);
    Kit.rise(tl, stext, 1.1, { d: .5 });
    /* ② the multiple, then what it is the price of */
    const t = step(.1);
    Kit.rise(tl, verdict, t, { d: .55, x: 20, y: 0 });
    tl.to(st, { v: 1, duration: 1.0, ease: 'power2.out' }, t + .1);
    Kit.rise(tl, l1, t + .9, { d: .45, y: 8 });
    Kit.rise(tl, l2, t + 1.3, { d: .55, y: 8 });

    return { tl, els: { ...F, amount, verdict },
      draw(g, A) {
        Cosmos.planetA(g, 'nv', 1670, 470, 440, { lx: SX, ly: SY });
        Cosmos.text(g, T(B.planet), 1670 - 440 * .78 - 24, 470 - 440 * .62, { size: 18, weight: 800, color: '#76B900', align: 'right', alpha: Cosmos.arrive });
        Cosmos.hero(g, SX, SY, 30, { n: 1100 });
        Cosmos.text(g, T(B.star), SX, SY + 84, { size: 15, alpha: Cosmos.arrive });
        Kit.setText(amount, cnt(st.c));
        Kit.setText(num, cntV(st.v));
      } };
  },
});
