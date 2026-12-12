/* Cosmos — the shared sky of slides 2–15, drawn on one canvas under the slides (Canvas 2D, 1600×900 logical).
   The "gravity" vocabulary: HF = a yellow star (white core → #FFD21E → wide glow + orbiting particle corona),
   NVIDIA = a huge dark planet lit only on the side that faces the star.

     Cosmos.render(paint, A)   clear → background (#050507 + twinkling stars) → paint(g) → vignette
     Cosmos.hide()             slide without a sky (slide 1 has its own)
     Cosmos.star(g, x, y, R, { bright, sx, sy, alpha, n, seed, A, pulse })
     Cosmos.hero(g, x, y, R, { bright, sx, sy, alpha, n, pulse })   THE HF star of the slide (one per slide). Between slides it
                               travels from where it was on the previous slide (slide 1: the cold-open star) to here.
     Cosmos.planetA(g, key, x, y, R, { rim, lx, ly, alpha })   a planet that morphs between slides by key ('nv', 'tideL' …)
     Cosmos.travel(fromTitle, now, oldPaint, oldA)  called by the deck on a slide change · Cosmos.arrive → 0 while travelling … 1 settled
                               (fade star labels with it) · Cosmos.TITLE_POSE = the cold-open star of slide 1
     Cosmos.planet(g, x, y, R, { rim:'118,185,0', lx, ly, alpha })   lx,ly = where the light comes from
     Cosmos.moon(g, x, y, r, { stroke, alpha })                        small outlined planet
     Cosmos.glow(g, x, y, r, a, col) · Cosmos.dot(g, sprite, x, y, r, a) · Cosmos.sprite(r,g,b) · Cosmos.rng(seed)
     Cosmos.text(g, s, x, y, { size, weight, color, align, alpha })
   A (seconds since the slide was shown) only drives ambient motion: twinkle, pulse, orbit phase, flows.
   Random numbers come from the seeded mulberry32 of src/coldopen/particles.js. */
window.Cosmos = (() => {
  const W = 1600, H = 900, TAU = Math.PI * 2;
  const { mulberry, sprite, glow } = ColdParticles;
  const FONT = '"Pretendard","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",system-ui,sans-serif';

  const cv = document.createElement('canvas');
  cv.id = 'sky';
  Stage.el.insertBefore(cv, Stage.el.firstChild);
  const g = cv.getContext('2d');
  let rs = 1;
  function fit() {
    rs = Math.max(.5, Math.min(2, Stage.scale * (devicePixelRatio || 1)));
    const w = Math.round(W * rs), h = Math.round(H * rs);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  }

  /* ── morphing between slides ──
     Big sky objects are "actors" with a key: 'hf' (the HF star, Cosmos.hero) and planets (Cosmos.planetA, e.g. 'nv').
     On a slide change (travel) every actor morphs from its pose on the old slide to its pose on the new one;
     an actor only on the new slide flies in from off-screen, one only on the old slide flies out.
     The rest of the old sky (orbits, dots, flows …) cross-fades into the new one. Actors are drawn on top of the rest. */
  const TITLE_POSE = { x: 800, y: 180, R: 34, n: 1200, bright: 1, sx: 1, sy: 1, alpha: 1, pulse: .05 };
  const DUR = 1.2, PAR = .22;
  let G = 0, trav = null, pan = { x: 0, y: 0 }, panBase = { x: 0, y: 0 };
  let last = new Map(), seen = new Map(), queue = [], ghost = false;
  const ease = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const heroDraw = (c, p) => star(c, p.x, p.y, p.R, { ...p, n: Math.round(p.n), seed: 7, A: G });
  const planetDraw = (c, p) => planet(c, p.x, p.y, p.R, { rim: `${p.rr | 0},${p.rg | 0},${p.rb | 0}`, lx: p.lx, ly: p.ly, alpha: p.alpha });
  /* travel(fromTitle, now, oldPaint, oldA): oldPaint(g) redraws the old slide's sky for the cross-fade */
  function travel(fromTitle, now, oldPaint, oldA) {
    const from = fromTitle ? new Map([['hf', { pose: { ...TITLE_POSE }, draw: heroDraw }]]) : new Map(last);
    trav = { from, t0: now, oldPaint, oldA, seenPrev: null };
  }
  function travelP() { return trav ? Math.max(0, Math.min(1, (G - trav.t0) / DUR)) : 1; }
  const off = p => { const sg = p.x >= 800 ? 1 : -1; return { ...p, x: p.x + sg * ((p.R || 40) * 1.2 + 760), alpha: 0 }; };
  function lerpPose(a, b, e) { const o = { ...b }; for (const k in b) if (typeof b[k] === 'number' && typeof a[k] === 'number') o[k] = a[k] + (b[k] - a[k]) * e; return o; }

  function actor(key, pose, draw) {
    let cur = pose;
    if (trav) {
      const e = ease(travelP()), f = trav.from.get(key);
      cur = lerpPose(f ? f.pose : off(pose), pose, e);
      if (key === 'hf' && f) {
        const d = Math.hypot(pose.x - f.pose.x, pose.y - f.pose.y);
        cur.y -= Math.sin(e * Math.PI) * Math.min(60, d * .08);              /* a gentle arc */
        cur.bright *= 1 + .25 * Math.sin(e * Math.PI);
        trav.pan = { x: (pose.x - f.pose.x) * PAR, y: (pose.y - f.pose.y) * PAR };
      }
    }
    seen.set(key, { pose: cur, draw });
    queue.push([draw, cur]);
  }
  function hero(c, x, y, R, o = {}) {
    if (ghost) return;
    actor('hf', { x, y, R, n: o.n ?? 1200, bright: o.bright ?? 1, sx: o.sx ?? 1, sy: o.sy ?? 1, alpha: o.alpha ?? 1, pulse: o.pulse ?? .05 }, heroDraw);
  }
  function planetA(c, key, x, y, R, o = {}) {
    if (ghost) return;
    const [rr, rg, rb] = (o.rim || '118,185,0').split(',').map(Number);
    actor(key, { x, y, R, rr, rg, rb, lx: o.lx ?? x - 1000, ly: o.ly ?? y, alpha: o.alpha ?? 1 }, planetDraw);
  }

  /* background: 340 faint stars, each twinkling at its own rate */
  const BG = (() => { const r = mulberry(4242), a = []; for (let i = 0; i < 340; i++) a.push([r() * W, r() * H, r() < .1 ? 1.7 : .5 + r() * .9, .12 + r() * .5, .4 + r() * 1.8, r() * TAU]); return a; })();
  function background(A) {
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = '#050507'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#fff';
    const ox = ((pan.x % W) + W) % W, oy = ((pan.y % H) + H) % H;
    for (const [x, y, s, b, f, p] of BG) { g.globalAlpha = b * (.55 + .45 * Math.sin(G * f + p)); g.fillRect((x + ox) % W, (y + oy) % H, s, s); }
    g.globalAlpha = 1;
  }
  let vig = null;
  function vignette() {
    if (!vig) {
      vig = document.createElement('canvas'); vig.width = 400; vig.height = 225; const x = vig.getContext('2d');
      const gr = x.createRadialGradient(200, 112, 60, 200, 112, 240);
      gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.6, 'rgba(0,0,0,.18)'); gr.addColorStop(1, 'rgba(0,0,0,.78)');
      x.fillStyle = gr; x.fillRect(0, 0, 400, 225);
    }
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.drawImage(vig, 0, 0, W, H);
  }

  let L1 = null, L2 = null;
  function layer(L) {
    if (!L) { L = document.createElement('canvas'); }
    if (L.width !== cv.width || L.height !== cv.height) { L.width = cv.width; L.height = cv.height; }
    const c = L.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, L.width, L.height); c.setTransform(rs, 0, 0, rs, 0, 0);
    return L;
  }
  function render(paint, A, now = A) {
    G = now;
    cv.hidden = false; fit();
    seen = new Map(); queue = [];
    const p = travelP(), e = ease(p);
    if (trav) pan = trav.pan ? { x: panBase.x - trav.pan.x * e, y: panBase.y - trav.pan.y * e } : pan;
    g.setTransform(rs, 0, 0, rs, 0, 0);
    background(A);
    if (trav && p < 1) {
      /* cross-fade the rest of the sky: old slide (without actors) out, new slide in */
      if (trav.oldPaint) {
        L1 = layer(L1); const c1 = L1.getContext('2d');
        ghost = true; c1.save(); try { trav.oldPaint(c1, trav.oldA + (G - trav.t0)); } catch (err) { /* ignore */ } c1.restore(); ghost = false;
        g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1 - e; g.drawImage(L1, 0, 0); g.globalAlpha = 1;
      }
      L2 = layer(L2); const c2 = L2.getContext('2d');
      c2.save(); paint(c2); c2.restore();
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = e; g.drawImage(L2, 0, 0); g.globalAlpha = 1;
      g.setTransform(rs, 0, 0, rs, 0, 0);
      /* actors that only the old slide had: fly out */
      for (const [k, f] of trav.from) if (!seen.has(k)) { g.save(); f.draw(g, lerpPose(f.pose, off(f.pose), e)); g.restore(); }
    } else {
      g.save(); paint(g); g.restore();
    }
    g.setTransform(rs, 0, 0, rs, 0, 0);
    for (const [draw, pose] of queue) { g.save(); draw(g, pose); g.restore(); }
    if (trav && p >= 1) { if (trav.pan) panBase = { x: panBase.x - trav.pan.x, y: panBase.y - trav.pan.y }; pan = { ...panBase }; trav = null; }
    last = seen;
    g.setTransform(rs, 0, 0, rs, 0, 0); vignette();
  }
  function hide() { cv.hidden = true; }

  const dot = (c, sp, x, y, r, a) => { if (a <= .004) return; c.globalAlpha = a > 1 ? 1 : a; c.drawImage(sp, x - r, y - r, r * 2, r * 2); };

  /* corona particles of a star: [radius factor, start angle, angular speed, size, alpha, twinkle rate] × n */
  const coronas = new Map();
  const NMAX = 3000;
  function corona(seed) {
    if (coronas.has(seed)) return coronas.get(seed);
    const r = mulberry(seed), n = NMAX, a = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) {
      const u = r(), rr = 1.15 + Math.pow(u, 2.2) * 4.2;          /* dense near the surface, sparse far out */
      a[i * 6] = rr; a[i * 6 + 1] = r() * TAU; a[i * 6 + 2] = (.25 + r() * .5) / Math.pow(rr, 1.2) * (r() < .85 ? 1 : -1);
      a[i * 6 + 3] = .7 + r() * 1.8; a[i * 6 + 4] = (.25 + r() * .75) * (1.25 - rr / 6); a[i * 6 + 5] = .5 + r() * 2.5;
    }
    coronas.set(seed, a); return a;
  }
  const SPY = () => sprite(255, 210, 30), SPW = () => sprite(255, 240, 200);

  function star(c, x, y, R, o = {}) {
    const b = o.bright ?? 1, a = o.alpha ?? 1, A = o.A ?? 0, sx = o.sx ?? 1, sy = o.sy ?? 1;
    if (a <= 0) return;
    const pulse = 1 + (o.pulse ?? .05) * Math.sin(A * 1.7);
    c.save(); c.translate(x, y); c.scale(sx, sy);
    glow(c, 0, 0, R * 10 * pulse, .07 * b * a);
    glow(c, 0, 0, R * 4.2 * pulse, .2 * b * a);
    glow(c, 0, 0, R * 2.1, .45 * b * a, '255,230,120');
    /* corona */
    const n = Math.min(NMAX, o.n ?? 1400), P = corona(o.seed ?? 7), sp = SPY(), sw = SPW();
    c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) {
      const k = i * 6, rr = P[k] * R, ang = P[k + 1] + P[k + 2] * A;
      const tw = .6 + .4 * Math.sin(A * P[k + 5] + P[k + 1] * 3);
      dot(c, i % 9 ? sp : sw, Math.cos(ang) * rr, Math.sin(ang) * rr * .92, P[k + 3] * (R / 30) * 1.6, P[k + 4] * tw * a * Math.min(1.2, b));
    }
    /* core */
    c.globalAlpha = a;
    const gr = c.createRadialGradient(0, 0, 0, 0, 0, R * 1.08);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.45, 'rgba(255,248,214,1)');
    gr.addColorStop(.78, 'rgba(255,210,30,.95)'); gr.addColorStop(1, 'rgba(255,210,30,0)');
    c.fillStyle = gr; c.beginPath(); c.arc(0, 0, R * 1.08, 0, TAU); c.fill();
    c.restore();
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }

  function planet(c, x, y, R, o = {}) {
    const a = o.alpha ?? 1; if (a <= 0) return;
    const rim = o.rim || '118,185,0';
    const ang = Math.atan2((o.ly ?? y) - y, (o.lx ?? x - 1000) - x), cx = Math.cos(ang), cy = Math.sin(ang);
    c.save();
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = a;
    /* body: dark grey sphere, a little lighter toward the light */
    const body = c.createRadialGradient(x + cx * R * .45, y + cy * R * .45, R * .05, x, y, R);
    body.addColorStop(0, '#2b2c32'); body.addColorStop(.55, '#16171b'); body.addColorStop(1, '#09090c');
    c.fillStyle = body; c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill();
    /* lit crescent inside the edge facing the star */
    c.save(); c.beginPath(); c.arc(x, y, R, 0, TAU); c.clip();
    c.globalCompositeOperation = 'lighter';
    const ex = x + cx * R, ey = y + cy * R;
    let gr = c.createRadialGradient(ex, ey, 0, ex, ey, R * .7);
    gr.addColorStop(0, `rgba(${rim},.42)`); gr.addColorStop(.35, `rgba(${rim},.1)`); gr.addColorStop(1, `rgba(${rim},0)`);
    c.fillStyle = gr; c.fillRect(x - R, y - R, R * 2, R * 2);
    c.restore();
    /* rim light: stacked arcs, brightest where it faces the star */
    c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
    for (const [span, lw, al] of [[1.45, 2, .25], [1.15, 2.5, .35], [.85, 3, .45], [.5, 3.5, .55], [1.0, 14, .06], [.6, 26, .05]]) {
      c.beginPath(); c.arc(x, y, R - lw / 2, ang - span, ang + span);
      c.strokeStyle = `rgba(${rim},${al * a})`; c.lineWidth = lw; c.stroke();
    }
    c.restore();
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }

  function moon(c, x, y, r, o = {}) {
    const a = o.alpha ?? 1; if (a <= 0) return;
    c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'source-over';
    const gr = c.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r);
    gr.addColorStop(0, '#34353c'); gr.addColorStop(1, '#101115');
    c.fillStyle = gr; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.strokeStyle = o.stroke || 'rgba(255,255,255,.75)'; c.lineWidth = o.lw || 1.6; c.stroke();
    if (o.halo) glow(c, x, y, r * 2.6, .22 * a, o.halo);
    c.restore();
  }

  function text(c, s, x, y, o = {}) {
    const a = o.alpha ?? 1; if (a <= 0 || !s) return;
    c.save(); c.globalCompositeOperation = 'source-over'; c.globalAlpha = a;
    const col = o.color || (String(s).includes('Hugging Face') ? '#FFD21E' : '#8E8E96');   /* HF name is yellow everywhere */
    c.fillStyle = col; c.font = `${o.weight || 600} ${o.size || 15}px ${FONT}`;
    c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
    if (o.plate) { const w = c.measureText(s).width + 16, h = (o.size || 15) + 10; c.fillStyle = 'rgba(5,5,7,.6)'; c.fillRect(x - (o.align === 'left' ? 8 : o.align === 'right' ? w - 8 : w / 2), y - h / 2, w, h); c.fillStyle = col; }
    c.fillText(s, x, y); c.restore();
  }

  return { W, H, render, hide, star, hero, planetA, travel, TITLE_POSE, get arrive() { return ease(travelP()); }, planet, moon, glow, dot, sprite, text, rng: mulberry, FONT, get canvas() { return cv; } };
})();
