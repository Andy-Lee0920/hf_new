/* Slide 11 · 4막 — 약속은 말, 중립은 구조: NVIDIA의 말(say) · 법무부 문의(doj) · 지킬 유인(keep) / 기울 유인(tilt).
   Sky: the HF star sways between the grey cluster (경쟁 칩사·모델사, left) and the NVIDIA planet (right).
   The sway, the lagging gold particles and the arrow brightness are ambient (clock A); every entrance is timeline-driven (st.v + DOM).
   steps: ① lensnote · say ② doj ③ sky (cluster, arrows, labels) ④ keep · tilt ⑤ ask */
Scenes.register('tidal', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const V = B.viz;

    const lensnote = box('lensnote', T(B.lensNote), 920, 106, 600);
    const say = box('card say', `<div class="slabel">${T(B.say.label)}</div><div class="squotes">${B.say.quotes.map(q => `<span class="q">“${T(q)}”</span>`).join('')}</div>`, 80, 160, 860);
    const doj = box('card doj', `<div class="dtitle">${T(B.doj.title)}</div><div class="dline">${T(B.doj.line)}</div><div class="dnote">${T(B.doj.note)}</div>`, 970, 160, 550);
    const keep = box('card inc keep', `<div class="ilabel">${T(B.keep.label)}</div><div class="ibig">${T(B.keep.big)}</div><div class="ismall">${T(B.keep.small)}</div>`, 80, 410, 330, 250);
    const tilt = box('card inc tilt', `<div class="ilabel">${T(B.tilt.label)}</div><div class="inum">${T(B.tilt.num)}</div><div class="ilines">${B.tilt.lines.map(l => `<div>${T(l)}</div>`).join('')}</div><div class="ismall">${T(B.tilt.small)}</div>`, 1190, 410, 330, 250);
    const vLeft = box('vlab', T(V.left), 380, 582, 240), vRight = box('vlab nv', T(V.right), 1000, 604, 200);
    const vHf = box('vlab hf', T(V.hf), 680, 572, 240), vask = box('vask', T(V.ask), 600, 606, 400);
    const quotes = [...say.querySelectorAll('.q')], inum = tilt.querySelector('.inum');
    const keepArrow = T(V.keepArrow), tiltArrow = T(V.tiltArrow);
    for (const [e, m] of [[lensnote, 'lensnote'], [say, 'say'], [doj, 'doj'], [keep, 'keep'], [tilt, 'tilt'], [vLeft, 'vlab'], [vRight, 'vlab'], [vHf, 'vlab'], [vask, 'ask'], [inum, 'num']]) e.dataset.m = m;
    quotes.forEach(q => q.dataset.m = 'quote');

    const st = { v: 0 };
    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    const t1 = step(); Kit.rise(tl, lensnote, t1); Kit.rise(tl, say, t1 + .1); Kit.rise(tl, quotes, t1 + .3, { stagger: .2, d: .5 });
    Kit.rise(tl, doj, step(.9 - tl.duration()));
    const t3 = step(1.5 - tl.duration());
    tl.to(st, { v: 1, duration: .8, ease: 'power1.inOut' }, t3);
    Kit.rise(tl, [vLeft, vHf, vRight], t3 + .1, { stagger: .1, d: .5 });
    const t4 = step(2.2 - tl.duration()); Kit.rise(tl, keep, t4); Kit.rise(tl, tilt, t4 + .4);
    tl.fromTo(inum, { scale: .7 }, { scale: 1, duration: .6, ease: 'back.out(2)' }, t4 + .6);
    Kit.rise(tl, vask, step(3.2 - tl.duration()));

    /* sky */
    const HX = 800, HY = 520;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sway = A => { if (reduced) return 15; const u = Math.sin(2 * Math.PI * A / 3); return 10 + 40 * Math.sign(u) * Math.pow(Math.abs(u), .7); };
    const R = Cosmos.rng(1111), P = [];
    for (let i = 0; i < 120; i++) P.push([R() * Math.PI * 2, 38 + R() * 52, (.25 + R() * .5) * (R() < .5 ? -1 : 1), .75 + R() * .3, .8 + R() * 1.6, .25 + R() * .45, R() * 6.28]);
    const CL = [], RC = Cosmos.rng(2222);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + RC() * .8, d = 14 + RC() * 22; CL.push([500 + Math.cos(a) * d * 1.3, 525 + Math.sin(a) * d * .8, 9 + RC() * 5]); }
    const SP = Cosmos.sprite(255, 210, 30);
    const clamp = x => Math.max(0, Math.min(1, x));
    const arrow = (g, x0, x1, y, col, a) => {
      if (a <= 0) return;
      const d = Math.sign(x1 - x0);
      g.save(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = a; g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 3; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x0, y); g.lineTo(x1 - d * 8, y); g.stroke();
      g.beginPath(); g.moveTo(x1, y); g.lineTo(x1 - d * 14, y - 8); g.lineTo(x1 - d * 14, y + 8); g.closePath(); g.fill();
      g.restore();
    };

    return { tl, els: { ...F, lensnote, say, quotes, doj, keep, tilt, inum, vLeft, vRight, vHf, vask }, draw(g, A) {
      const off = sway(A), lag = reduced ? off : sway(A - .3), v = st.v;
      /* grey cluster: competing chip makers · model labs */
      if (v > 0) {
        g.save(); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#8E8E96';
        for (const [x, y, r] of CL) { g.globalAlpha = .7 * v; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
        g.restore();
      }
      Cosmos.planetA(g, 'nv', 1100, 520, 56, { lx: HX, ly: HY });
      /* lagging gold particles (inertia) */
      const cx = HX + lag;
      g.save(); g.globalCompositeOperation = 'lighter';
      for (const [a0, r, sp, ey, s, al, ph] of P) {
        const a = a0 + A * sp, jr = r + 4 * Math.sin(A * 1.7 + ph);
        Cosmos.dot(g, SP, cx + Math.cos(a) * jr, HY + Math.sin(a) * jr * ey, s * 2, al * (.7 + .3 * Math.sin(A * 2.3 + ph)));
      }
      g.restore();
      Cosmos.hero(g, HX + off, HY, 30, { n: 900 });
      /* arrows: keep (yellow, left) / tilt (green, right), brightness follows the sway */
      const ay = 452;
      const ka = v * (.55 + .45 * clamp(-off / 30)), ta = v * (.55 + .45 * clamp(off / 50));
      arrow(g, 770, 610, ay, '#FFD21E', ka); Cosmos.text(g, keepArrow, 690, ay - 20, { size: 16, weight: 700, color: '#FFD21E', alpha: ka });
      arrow(g, 830, 990, ay, '#76B900', ta); Cosmos.text(g, tiltArrow, 910, ay - 20, { size: 16, weight: 700, color: '#76B900', alpha: ta });
    } };
  },
});
