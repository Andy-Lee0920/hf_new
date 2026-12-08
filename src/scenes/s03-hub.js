/* Slide 3 · 1막 — 양면시장: 별 + 기울어진 궤도 5겹 + 나선으로 몰려드는 점(모델·데이터셋·Spaces), 좌우 카드, 숫자 3개.
   steps: ① 점이 나선으로 들어와 기하급수로 늘고 별이 밝아짐 ② 공급·수요 카드 ③ 숫자 카운트업 + 요점 */
Scenes.register('hub', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const card = (c, x) => box('card side', `<h3>${T(c.title)}</h3>${c.lines.map(l => `<p>${T(l)}</p>`).join('')}<p class="note">${T(c.note)}</p>`, x, 196, 330);
    const left = card(B.supply, 80), right = card(B.demand, 1190);
    const legend = box('legend', (B.legend || []).map(([c, l]) => `<span><i class="dot ${c}"></i>${T(l)}</span>`).join(''), 500, 528, 600);
    const stats = B.stats.map(([v, l], i) => box('stat', `<div class="v"></div><div class="l">${T(l)}</div>`, 335 + i * 330, 596, 270));
    const counters = B.stats.map(([v]) => Kit.counter(T(v))), vEls = stats.map(s => s.querySelector('.v'));

    /* dots: orbit k, phase, colour, size; arrival times grow exponentially (2.2 s) */
    const N = 420, R = Cosmos.rng(303), D = [];
    for (let i = 0; i < N; i++) {
      const u = R();
      D.push({ k: (R() * 5) | 0, ph: R() * Math.PI * 2, w: .08 + R() * .1, c: u < .6 ? 0 : u < .85 ? 1 : 2, s: 2 + R() * 2.4,
        at: 2.2 * Math.log2(1 + 255 * i / N) / 8 });
    }
    const SP = [Cosmos.sprite(255, 210, 30), Cosmos.sprite(255, 157, 0), Cosmos.sprite(122, 162, 247)];
    const CX = 800, CY = 380, ROT = -.17, cr = Math.cos(ROT), sr = Math.sin(ROT);
    const st = { t: 0, b: .5, orb: 0, cnt: 0 };

    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    step();
    tl.to(st, { orb: 1, duration: .7, ease: 'power1.out' }, 0)
      .to(st, { t: 3, duration: 3, ease: 'none' }, 0)
      .to(st, { b: 1.3, duration: 2.8, ease: 'power2.in' }, 0);
    Kit.rise(tl, legend, 1.6, { d: .6 });
    let t = step(); Kit.rise(tl, [left, right], t, { d: .6, stagger: .2 });
    t = step(); Kit.rise(tl, stats, t, { d: .5, stagger: .12 });
    tl.to(st, { cnt: 1, duration: 1.3, ease: 'power2.out' }, t + .1);
    Kit.rise(tl, F.takeaway, t + 1.2, { d: .6 });

    return { tl, els: { ...F, left, right, stats },
      draw(g, A) {
        g.lineWidth = 1;
        for (let k = 0; k < 5; k++) {
          const rx = 110 + 56 * k; g.strokeStyle = `rgba(255,210,30,${(.16 - k * .018) * st.orb})`;
          g.beginPath(); g.ellipse(CX, CY, rx, rx * .3, ROT, 0, Math.PI * 2); g.stroke();
        }
        Cosmos.hero(g, CX, CY, 30, { bright: st.b, n: 1100 });
        const P = [];
        g.globalCompositeOperation = 'lighter';
        for (let i = 0; i < N; i++) {
          const d = D[i]; if (st.t < d.at) { P.push(null); continue; }
          const u = Math.min(1, (st.t - d.at) / .8), e = 1 - Math.pow(1 - u, 3);
          const rx = 110 + 56 * d.k, th = d.ph + d.w * A - (1 - e) * 2.6, sc = 1 + (1 - e) * (1 - e) * 3.4;
          const ex = Math.cos(th) * rx * sc, ey = Math.sin(th) * rx * .3 * sc;
          const x = CX + ex * cr - ey * sr, y = CY + ex * sr + ey * cr;
          Cosmos.dot(g, SP[d.c], x, y, d.s * 2.2, .35 + .6 * e);
          P.push(u >= 1 ? [x, y] : null);
        }
        g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.strokeStyle = 'rgba(255,210,30,.13)'; g.beginPath();
        for (let i = 0; i < 120; i++) {
          const a = P[i], b = P[i + 3]; if (!a || !b) continue;
          if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 150) { g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); }
        }
        g.stroke();
        vEls.forEach((e, i) => Kit.setText(e, counters[i](st.cnt)));
      } };
  },
});
