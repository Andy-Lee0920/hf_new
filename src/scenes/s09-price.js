/* Slide 9 · 3막 — $12.93B는 무엇의 값인가. 왼쪽 별, 가운데 5단계 가치사슬(세로), 오른쪽에 7장보다 크고 가까운 행성.
   steps: ① 금액 카운트업 + 누적 막대 ② 가치사슬 등장 → HF의 두 단계 점등 + 수익 크기(원)
          ③ 카드 4장이 별에서 떨어져 나와 해당 단계 옆에 붙는다(3.5 = 두 단계 사이) ④ 마지막 문장 */
Scenes.register('price', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const amount = box('amount', '', 80, 140), sub = box('sub', T(B.sub), 84, 272, 600);
    const vals = B.split.map(([id]) => (ctx.fact(id) || { value: 0 }).value), tot = vals.reduce((a, b) => a + b, 0), BW = 520;
    const sbar = box('sbar', B.split.map(([, c], i) => `<i class="${c}" style="width:${(vals[i] / tot * BW).toFixed(1)}px"></i>`).join(''), 84, 640, BW, 24);
    const segs = [...sbar.children];
    const stext = box('stext', T(B.splitText), 84, 678, 640), mult = box('mult', T(B.multiple), 84, 710, 640);
    const SX = 300, SY = 470;
    /* value chain: stage boxes (CX) · revenue circles (RX) · cards (KX) */
    const CX = 670, CW = 236, Y0 = 232, RH = 68, PITCH = 90, RX = 926, KX = 1024, KW = 168, KH = 38;
    const gets = box('gets', `${T(B.gets)}<span class="tag hyp">${T(B.tag)}</span>`, CX, 166, 560);
    const rhead = box('rhead', T(B.revHead), RX, 204, 76);
    const rows = B.chain.map(([n, s], i) => box('stage' + (s ? ' hf' : ''), `<b>${T(n)}</b>${s ? `<small>${T(s)}</small>` : ''}`, CX, Y0 + i * PITCH, CW, RH));
    const links = B.chain.slice(1).map((_, i) => box('link', '', CX + CW / 2 - 6, Y0 + i * PITCH + RH + 7, 12, 8));
    const revs = B.chain.map(([, , r], i) => r && box('rev ' + r, `<i></i><span>${T(B.rev[r])}</span>`, RX, Y0 + i * PITCH, 76, RH)).filter(Boolean);
    /* cards sharing a stage are stacked around its centre */
    const cards = B.cards.map(([c, at], i) => {
      const same = B.cards.filter(k => k[1] === at), k = same.indexOf(B.cards[i]);
      const y = Y0 + at * PITCH + RH / 2 + (k - (same.length - 1) / 2) * (KH + 6) - KH / 2;
      const e = box('card gcard', T(c), KX, y, KW, KH); e._y = y; return e;
    });
    const ties = B.cards.filter(([, at]) => at % 1).map(([, at]) => box('tie', '', CX + CW / 2 + 14, Y0 + at * PITCH + RH / 2, KX - CX - CW / 2 - 14, 0));
    const last = box('last', T(B.last), CX, 700, 560);
    const cnt = Kit.counter(T(B.amount)), st = { c: 0 };

    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    step(); Kit.rise(tl, amount, 0, { d: .5 }); tl.to(st, { c: 1, duration: 1.4, ease: 'power2.out' }, 0);
    Kit.rise(tl, sub, .4, { d: .5 }); Kit.rise(tl, sbar, .5, { d: .3, y: 0 });
    tl.fromTo(segs[0], { scaleX: 0 }, { scaleX: 1, duration: .7, ease: 'power2.out' }, .6).fromTo(segs[1], { scaleX: 0 }, { scaleX: 1, duration: .3 }, 1.3);
    Kit.rise(tl, [stext, mult], 1.1, { d: .5, stagger: .15 });
    /* ② the chain, then HF's two stages light up and the revenue sizes appear */
    let t = step(); Kit.rise(tl, gets, t, { d: .4 });
    Kit.rise(tl, rows, t + .15, { d: .45, y: 12, stagger: .12 });
    tl.fromTo(links, { autoAlpha: 0 }, { autoAlpha: 1, duration: .25, stagger: .12 }, t + .4);
    const hf = rows.filter(r => r.classList.contains('hf')), tr = t + 1.1;
    tl.fromTo(hf, { borderColor: '#2C2C34', boxShadow: '0 0 0px 0px rgba(255,210,30,0)' }, { borderColor: '#FFD21E', boxShadow: '0 0 22px 2px rgba(255,210,30,.32)', duration: .45, stagger: .12 }, tr);
    Kit.rise(tl, rhead, tr + .3, { d: .3, y: 0 });
    Kit.rise(tl, revs, tr + .3, { d: .35, y: 0, stagger: .1 });
    tl.fromTo(revs.map(r => r.firstChild), { scale: 0 }, { scale: 1, duration: .5, ease: 'back.out(2)', stagger: .1 }, tr + .3);
    /* ③ the cards leave the star and dock at their stage */
    t = step() + .5;
    cards.forEach((c, i) => tl.fromTo(c, { autoAlpha: 0, x: SX - (KX + KW / 2), y: SY - (c._y + KH / 2), scale: .22 },
      { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 1.05, ease: 'power3.inOut' }, t + i * .18));
    tl.fromTo(ties, { scaleX: 0 }, { scaleX: 1, duration: .35, ease: 'power2.out' }, t + (cards.length - 1) * .18 + .9);
    Kit.rise(tl, last, step(), { d: .6 });

    return { tl, els: { ...F, amount, rows, revs, cards, last },
      draw(g, A) {
        Cosmos.planetA(g, 'nv', 1670, 470, 440, { lx: SX, ly: SY });
        Cosmos.text(g, T(B.planet), 1670 - 440 * .78 - 24, 470 - 440 * .62, { size: 18, weight: 800, color: '#76B900', align: 'right', alpha: Cosmos.arrive });
        Cosmos.hero(g, SX, SY, 30, { n: 1100 });
        Cosmos.text(g, T(B.star), SX, SY + 84, { size: 15, alpha: Cosmos.arrive });
        Kit.setText(amount, cnt(st.c));
      } };
  },
});
