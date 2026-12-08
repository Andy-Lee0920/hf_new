/* Slide 5 · 2막 Q1 — 누가 돈을 버나(가로 막대) · HF 수익 구조 · 중개 0%: 빛 입자가 HF를 그대로 통과해 파트너에게.
   steps: ① 막대가 차례로(HF는 마지막, 작게) ② 수익 구조 카드 ③ 통과하는 입자 흐름 + 요점 */
Scenes.register('revenue', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    box('ctitle', T(B.chartTitle), 80, 174, 720);
    const MAX = 10, LEN = 420;
    const bars = B.bars.map(([name, id, col], i) => {
      const f = ctx.fact(id) || { display: '?', value: 0 }, y = 244 + i * 96, len = f.value / MAX * LEN;
      return { label: box('blabel' + (col === 'y' ? ' y' : ''), T(name), 80, y), bar: box('bar ' + col, '', 250, y, len, 40),
        val: box('bval' + (col === 'y' ? ' y' : ''), f.display, 250 + len + 14, y + 1) };
    });
    const model = box('card model', B.model.map(([k, v, c]) => `<div class="mrow ${c === 'o' ? 'hl' : ''}"><b class="${c}">${T(k)}</b><span>${T(v)}</span></div>`).join(''), 860, 170, 660);
    const per = box('peruser', T(B.perUser), 860, 468, 660);
    const FL = B.flow, Y0 = 598, X0 = 880, XH = 1110;
    const st = { flow: 0 };
    const N = 110, R = Cosmos.rng(55), P = [];
    for (let i = 0; i < N; i++) P.push([R(), .12 + R() * .1, (R() - .5) * 2, 1.6 + R() * 1.8]);
    let a0 = null;

    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    step();
    bars.forEach((b, i) => {
      const t0 = i * .45, d = i === 2 ? .45 : .8;
      tl.fromTo(b.bar, { scaleX: 0 }, { scaleX: 1, duration: d, ease: i === 2 ? 'power3.out' : 'power2.out' }, t0);
      Kit.rise(tl, b.label, t0, { d: .4, y: 0 });
      Kit.rise(tl, b.val, t0 + d - .1, { d: .35, y: 0, x: -8 });
    });
    let t = step(); Kit.rise(tl, model, t, { d: .6 }); Kit.rise(tl, per, t + .5, { d: .5 });
    t = step(); tl.to(st, { flow: 1, duration: .7, ease: 'power1.out' }, t); Kit.rise(tl, F.takeaway, t + 1, { d: .6 });

    return { tl, els: { ...F, model, per },
      draw(g, A) {
        Cosmos.hero(g, XH, Y0, 11, { n: 220, bright: .9 });   /* HF sits on the flow line from the start */
        const f = st.flow; if (f <= 0) { a0 = null; return; }
        if (a0 == null) a0 = A;
        g.strokeStyle = `rgba(255,157,0,${.28 * f})`; g.setLineDash([4, 6]); g.lineWidth = 1.2;
        g.beginPath(); g.moveTo(X0, Y0); g.lineTo(1600, Y0); g.stroke(); g.setLineDash([]);
        const sp = Cosmos.sprite(255, 210, 30);
        g.globalCompositeOperation = 'lighter';
        for (const [ph, sp0, off, s] of P) {
          const p = (ph + A * sp0) % 1, x = X0 + p * (1640 - X0), y = Y0 + off * 7 * Math.sin(p * 9 + ph * 6);
          Cosmos.dot(g, sp, x, y, s * 2.4, f * .85 * Math.min(1, p * 8));
        }
        Cosmos.text(g, T(FL.from), X0, Y0 + 36, { size: 15, alpha: f, align: 'left' });
        Cosmos.text(g, T(FL.hf), XH, Y0 - 34, { size: 15, weight: 800, color: '#FFD21E', alpha: f });
        Cosmos.text(g, T(FL.keep), XH, Y0 + 36, { size: 16, weight: 800, color: '#FF5D5D', alpha: f });
        Cosmos.text(g, T(FL.partner), 1300, Y0 + 36, { size: 15, alpha: f, align: 'left' });
        const k = 1 - Math.exp(-(A - a0) / 14);           /* 파트너 몫: 흐르는 동안 계속 차오른다 */
        g.globalCompositeOperation = 'source-over'; g.globalAlpha = f;
        g.fillStyle = '#2C2C34'; g.fillRect(1380, Y0 + 31, 150, 10);
        g.fillStyle = '#FFD21E'; g.fillRect(1380, Y0 + 31, 150 * k, 10); g.globalAlpha = 1;
      } };
  },
});
