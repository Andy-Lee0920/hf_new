/* Slide 8 · 3막 — 멀티호밍 포지셔닝 맵(가설) + 카드 3장. NVIDIA → HF '인수' 초록 점선 화살표.
   steps: ① 회사들이 맵에 등장 ② OpenAI·Anthropic·Meta가 아래(멀티칩)로, NVIDIA가 오른쪽으로 + 카드 ①② ③ 화살표, HF가 빛남 + 카드 ③ */
Scenes.register('positioning', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const M = { x: 80, y: 168, w: 660, h: 474 }, CX = M.x + M.w / 2, CY = M.y + M.h / 2;
    box('axis l', T(B.axes.left), M.x + 14, CY - 13); box('axis r', T(B.axes.right), M.x + M.w - 14, CY - 13);
    box('axis t', T(B.axes.top), CX, M.y + 12); box('axis b', T(B.axes.bottom), CX, M.y + M.h - 36);
    const P = B.pills, pill = (k, cls, x, y) => { const e = box('pill ' + cls, T(P[k]), x, y); gsap.set(e, { xPercent: -50, yPercent: -50 }); return e; };
    const pos = { openai: [178, 300], anthropic: [300, 338], google: [190, 568], nvidia: [420, 232], mistral: [632, 282], meta: [664, 334], hf: [628, 548] };
    const pl = {
      openai: pill('openai', 'bl', ...pos.openai), anthropic: pill('anthropic', 'bl', ...pos.anthropic), google: pill('google', 'bl', ...pos.google),
      nvidia: pill('nvidia', 'gr', ...pos.nvidia), mistral: pill('mistral', 'wh', ...pos.mistral), meta: pill('meta', 'wh', ...pos.meta), hf: pill('hf', 'hf', ...pos.hf),
    };
    const tag = box('tag hyp maptag', T(B.tag), M.x, 660);
    const cards = B.cards.map(([c, h, p], i) => box('card pcard c-' + c, `<h3>${T(h)}</h3><p>${T(p)}</p>`, 820, 168 + i * 166, 700, 150));
    const MOVE = { openai: 168, anthropic: 186, meta: 128, nvidia: 84 };
    const st = { mv: 0, ar: 0, hf: 0 };

    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    step(); Kit.rise(tl, [pl.google, pl.openai, pl.anthropic, pl.nvidia, pl.mistral, pl.meta, pl.hf], 0, { d: .5, stagger: .14 }); Kit.rise(tl, tag, .9, { d: .5 });
    let t = step();
    tl.to(st, { mv: 1, duration: 1.1, ease: 'power2.inOut' }, t)
      .to(pl.openai, { y: MOVE.openai, duration: 1.1, ease: 'power2.inOut' }, t)
      .to(pl.anthropic, { y: MOVE.anthropic, duration: 1.1, ease: 'power2.inOut' }, t)
      .to(pl.meta, { y: MOVE.meta, duration: 1.1, ease: 'power2.inOut' }, t)
      .to(pl.nvidia, { x: MOVE.nvidia, duration: 1.1, ease: 'power2.inOut' }, t);
    Kit.rise(tl, cards.slice(0, 2), t + .4, { d: .6, stagger: .3 });
    t = step();
    tl.to(st, { ar: 1, duration: 1, ease: 'power2.inOut' }, t).to(st, { hf: 1, duration: .6 }, t + .8)
      .to(pl.hf, { boxShadow: '0 0 26px 6px rgba(255,210,30,.55)', duration: .6 }, t + .8);
    Kit.rise(tl, cards[2], t + .5, { d: .6 });

    return { tl, els: { ...F, pills: pl, cards },
      draw(g, A) {
        g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
        g.fillStyle = 'rgba(22,22,28,.55)'; g.strokeStyle = '#2C2C34'; g.lineWidth = 1;
        g.beginPath(); g.roundRect(M.x, M.y, M.w, M.h, 14); g.fill(); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(M.x + 90, CY); g.lineTo(M.x + M.w - 70, CY); g.moveTo(CX, M.y + 44); g.lineTo(CX, M.y + M.h - 44); g.stroke();
        Cosmos.hero(g, pos.hf[0], pos.hf[1], 14, { n: 420, bright: .9 + .4 * st.hf });   /* HF = the star under its pill */
        if (st.hf > 0) Cosmos.glow(g, pos.hf[0], pos.hf[1], 110, .3 * st.hf);
        if (st.ar > 0) {
          const ax = pos.nvidia[0] + MOVE.nvidia * st.mv + 14, ay = pos.nvidia[1] + 22, bx = pos.hf[0] - 10, by = pos.hf[1] - 26;
          const ex = ax + (bx - ax) * st.ar, ey = ay + (by - ay) * st.ar;
          g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
          g.strokeStyle = '#76B900'; g.lineWidth = 2.5; g.setLineDash([9, 7]);
          g.beginPath(); g.moveTo(ax, ay); g.lineTo(ex, ey); g.stroke(); g.setLineDash([]);
          if (st.ar > .9) {
            const an = Math.atan2(by - ay, bx - ax); g.fillStyle = '#76B900'; g.beginPath();
            g.moveTo(ex, ey); g.lineTo(ex - 15 * Math.cos(an - .45), ey - 15 * Math.sin(an - .45)); g.lineTo(ex - 15 * Math.cos(an + .45), ey - 15 * Math.sin(an + .45)); g.fill();
          }
          Cosmos.text(g, T(B.arrow), (ax + bx) / 2 + 34, (ay + by) / 2, { size: 16, weight: 800, color: '#76B900', alpha: Math.min(1, st.ar * 2), plate: true });
        }
      } };
  },
});
