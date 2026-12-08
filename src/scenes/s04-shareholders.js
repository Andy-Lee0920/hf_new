/* Slide 4 · 1막 — 시리즈 D: 별을 도는 궤도 하나에 같은 크기·같은 간격의 행성 8개(NVIDIA는 그중 하나).
   steps: ① 투자 정보 + 행성이 하나씩 궤도에 들어옴(이후 천천히 공전) ② 인용 */
Scenes.register('shareholders', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const info = box('info', `<b>${T(B.info[0])}</b><div>${T(B.info[1])}</div><div class="m">${T(B.info[2])}</div>`, 1020, 62, 500);
    const quote = box('quote', `<div class="q">${T(B.quote)}</div><div class="by">${T(B.by)}</div>`, 300, 736, 1000);
    const names = B.planets.map(T);
    const CX = 800, CY = 452, RX = 520, RY = 190, st = { t: 0, orb: 0 };

    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    step(); Kit.rise(tl, info, 0, { d: .6 });
    tl.to(st, { orb: 1, duration: .6 }, 0).to(st, { t: 3, duration: 3, ease: 'none' }, 0);
    Kit.rise(tl, quote, step(), { d: .8 });

    return { tl, els: { ...F, info, quote },
      draw(g, A) {
        g.strokeStyle = `rgba(255,255,255,${.13 * st.orb})`; g.lineWidth = 1.2;
        g.beginPath(); g.ellipse(CX, CY, RX, RY, 0, 0, Math.PI * 2); g.stroke();
        Cosmos.hero(g, CX, CY, 28, { n: 900 });
        const rot = .012 * A;
        names.forEach((name, j) => {
          const u = Math.max(0, Math.min(1, (st.t - .3 - .25 * j) / .9)); if (u <= 0) return;
          const e = 1 - Math.pow(1 - u, 3), th = -Math.PI / 2 + j * Math.PI / 4 + rot + (1 - e) * 1.1, sc = 1 + (1 - e) * 1.4;
          const x = CX + Math.cos(th) * RX * sc, y = CY + Math.sin(th) * RY * sc, nv = j === 0;
          Cosmos.moon(g, x, y, 22, { stroke: nv ? '#76B900' : 'rgba(255,255,255,.8)', lw: nv ? 2.6 : 1.5, alpha: e, halo: nv ? '118,185,0' : null });
          Cosmos.text(g, name, x, y + 42, { size: 16, weight: nv ? 800 : 600, color: nv ? '#76B900' : '#8E8E96', alpha: e });
        });
      } };
  },
});
