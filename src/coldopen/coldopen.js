/* COLD OPEN (#0) — 7 s wordless prologue: "중력" / 도입 · 점화.
   Ported from reference/A_gravity_intro_ignition.html — same drawing code, same numbers, same seeds,
   so every frame matches the reference. Only the clock and the layering are the deck's:

     0.00 – 1.20  terminal fades in, `pip install transformers` is typed
     1.30 – 1.55  three log lines
     1.45 – 3.40  13 download windows pop in, fill, turn yellow, break into particles
     ~3.85– 5.15  particles are pulled into one point (P = target())          ① 집결
     4.40 – 5.20  glow grows at the point
     5.20 – 5.60  the point shrinks, trembles, brightens                        ② 압축
     5.60         flash + one shock ring, starfield fades in, the star lights up ③ 점화
                  62 % of the particles circle the star, 38 % scatter outwards
     5.85 – 6.85  slide 1 puts 🤗 / title / subtitle / footer in front (onProgress) ④ 타이틀
     7.00         last frame = slide 1

   One paused GSAP timeline is the clock and every frame is a pure function of its time t
   (no real-time element: the cursor blink is a function of t too), so play / skip / restart /
   seek all land on the same frames.

   Waiting (enter('start'), not in the reference): the terminal is already open and its cursor blinks on the
   ambient clock, so the audience sees a live screen instead of black. play() from there keeps the terminal up
   through its fade-in (t < HOLD), then typing starts in place. frame(t) always shows the reference frame.

   Layers (1600×900 logical px, scaled to the mount's width):
     front  over the deck — everything before the ignition (opaque background)
     sky    inside slide 1, under its title — everything from the ignition on (background,
            starfield, flash, particles, star). It keeps the last frame: slide 1's background.
   The title is slide 1's own; this module never draws it.

   Interface
     ColdOpen.load(url?)  → Promise<content> (src/coldopen/coldOpen.json; needs a server)
     ColdOpen.init({ content, mount, sky, target, ambient, onProgress, onFinish })   ambient() → seconds, drives the waiting cursor
     ColdOpen.enter('start' | 'end') · play() · advance() · restart() · frame(t) · finish() · exit() · resize()
     getters: active, mode ('idle'|'playing'|'frame'|'end'), time, duration, timing, rs, reducedMotion */
window.ColdOpen = (() => {
  const CP = window.ColdParticles;
  const W = 1600, H = 900, TAU = Math.PI * 2;
  const FONT = '"Pretendard","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",system-ui,sans-serif';
  const MONO = '"JetBrains Mono","SF Mono",Menlo,Consolas,"Liberation Mono",monospace';
  const INTRO_END = 5.2, F = 5.6, DUR = 7;
  const HOLD = .25, BLINK = 1.1;   /* HOLD: terminal fully faded in, nothing typed yet · BLINK: waiting cursor period (s) */
  const TIMING = { introEnd: INTRO_END, compress: INTRO_END, ignite: F, title: 5.85, duration: DUR };

  /* ---------- utils (reference) ---------- */
  const cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
  const lerp = (a, b, t) => a + (b - a) * t;
  const io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const eo = t => 1 - Math.pow(1 - t, 3);
  const ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const prog = (t, a, d) => cl((t - a) / d);

  let ctx = null, C, O, N, P = { x: 800, y: 180 }, SPY;
  let R, IS, IJX, IJY, STARS, WINS, TERM, CMD, I_sx, I_sy, I_bx, I_by, I_sh, I_cs, I_cd, I_sw;
  let front, skyRoot, cvF, cvS, ctxF, ctxS, RS = 1, K = 1;
  let tl, active = false, mode = 'idle', lastDrawn = -1, lastP = -1;
  let held = false, cursor = 1, lastCursor = -1;

  const dot = (sp, x, y, r, a) => CP.dot(ctx, sp, x, y, r, a, W, H);
  const glow = (x, y, r, a, col) => CP.glow(ctx, x, y, r, a, col);
  function txt(s, x, y, o = {}) {
    const a = o.alpha ?? 1; if (a <= 0) return;
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = a;
    ctx.fillStyle = o.color || '#fff'; ctx.font = `${o.weight || 500} ${o.size || 24}px ${o.font || FONT}`;
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'alphabetic'; ctx.fillText(s, x, y);
    ctx.textBaseline = 'alphabetic';
  }
  function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  /* ---------- data, decided once (reference) ---------- */
  function build() {
    N = C.particles || 3200; CMD = C.cmd;
    SPY = CP.sprite(255, 210, 30);
    R = CP.table(20261208, 8, N);
    IS = new Float32Array(N); IJX = new Float32Array(N); IJY = new Float32Array(N);
    for (let i = 0; i < N; i++) { const a = R[0][i] * TAU, r = Math.sqrt(R[1][i]) * 9; IJX[i] = Math.cos(a) * r; IJY[i] = Math.sin(a) * r; IS[i] = 2.4 + R[5][i] * 2.6; }
    STARS = []; { const r = CP.mulberry(77); for (let i = 0; i < 260; i++) STARS.push([r() * W, r() * H, r() * .5 + .1, r() * TAU]); }

    TERM = { x: 110, y: 96, w: 620, h: 220 };
    const WPOS = [[820, 110], [1190, 150], [860, 240], [1220, 300], [150, 380], [520, 400], [900, 410], [1240, 470], [180, 540], [560, 580], [940, 600], [1220, 640], [420, 720]];
    const FILES = C.files;
    WINS = []; { const r = CP.mulberry(5);
      WPOS.forEach((p, i) => { const w = { x: p[0] + (r() - .5) * 20, y: p[1] + (r() - .5) * 16, w: 330, h: 84, name: FILES[i % FILES.length] };
        w.ap = 1.45 + i * .14; w.dur = .5 + r() * .3; w.done = w.ap + w.dur; w.sh = w.done + .12;
        w.bx = w.x + 16; w.by = w.y + 56; w.bw = w.w - 32; w.bh = 8; WINS.push(w); }); }
    I_sx = new Float32Array(N); I_sy = new Float32Array(N); I_bx = new Float32Array(N); I_by = new Float32Array(N);
    I_sh = new Float32Array(N); I_cs = new Float32Array(N); I_cd = new Float32Array(N); I_sw = new Float32Array(N);
    for (let i = 0; i < N; i++) { const w = WINS[i % WINS.length];
      I_sx[i] = w.bx + R[7][i] * w.bw; I_sy[i] = w.by + R[1][i] * w.bh;
      const a = R[2][i] * TAU, sp = 30 + R[3][i] * 110; I_bx[i] = Math.cos(a) * sp; I_by[i] = Math.sin(a) * sp * .7 - 20;
      I_sh[i] = w.sh; const cs = Math.min(4.45, Math.max(w.sh + .2, 3.85 + R[4][i] * .45)); I_cs[i] = cs; I_cd[i] = Math.max(.5, 5.15 - cs - R[5][i] * .1);
      I_sw[i] = (R[6][i] - .5) * .9; }
  }

  /* ---------- drawing (reference) ---------- */
  function starfield(t, a = 1) {
    ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#fff';
    for (const s of STARS) { ctx.globalAlpha = a * s[2] * (.6 + .4 * Math.sin(t * 1.3 + s[3])); ctx.fillRect(s[0], s[1], 1.2, 1.2); }
  }
  function intro(t) {
    /* terminal */
    const ta = ss(.02, .25, t) * (1 - ss(3.7, 4.3, t));
    if (ta > 0) {
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = ta;
      rr(TERM.x, TERM.y, TERM.w, TERM.h, 12); ctx.fillStyle = '#0c0c10'; ctx.fill(); ctx.strokeStyle = '#2a2a32'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#34343c'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(TERM.x + 22 + k * 18, TERM.y + 20, 5, 0, TAU); ctx.fill(); }
      txt(C.terminalTitle ?? 'terminal', TERM.x + TERM.w / 2, TERM.y + 25, { size: 13, color: '#55555d', alpha: ta, font: MONO });
      const n = Math.floor(cl((t - .35) / .85) * CMD.length);
      txt('❯', TERM.x + 24, TERM.y + 80, { size: 22, color: '#FFD21E', align: 'left', alpha: ta, font: MONO, weight: 700 });
      const s = CMD.slice(0, n); txt(s, TERM.x + 52, TERM.y + 80, { size: 22, color: '#f2f2f2', align: 'left', alpha: ta, font: MONO });
      ctx.font = `500 22px ${MONO}`; const cw = ctx.measureText(s).width;
      if (t < 1.25 || Math.sin(t * 12) > 0) { ctx.globalAlpha = ta * cursor; ctx.fillStyle = '#f2f2f2'; ctx.fillRect(TERM.x + 54 + cw, TERM.y + 62, 11, 22); }
      C.log.forEach((l, k) => {
        txt(l[1], TERM.x + 24, TERM.y + 120 + k * 30, { size: 17, color: '#8a8a94', align: 'left', alpha: ta * ss(l[0], l[0] + .08, t), font: MONO });
      });
    }
    /* download windows */
    for (const w of WINS) {
      if (t < w.ap) continue; const pop = eo(prog(t, w.ap, .18)), fa = 1 - ss(w.sh, w.sh + .35, t); if (fa <= 0) continue;
      ctx.save(); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = pop * fa;
      const cx = w.x + w.w / 2, cy = w.y + w.h / 2, sc = .9 + .1 * pop; ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-cx, -cy);
      rr(w.x, w.y, w.w, w.h, 10); ctx.fillStyle = '#0f0f14'; ctx.fill(); ctx.strokeStyle = '#26262e'; ctx.lineWidth = 1.2; ctx.stroke();
      const f = eo(cl((t - w.ap - .05) / w.dur));
      ctx.font = `500 13px ${MONO}`; ctx.fillStyle = '#9a9aa4'; ctx.textAlign = 'left'; ctx.fillText(w.name, w.x + 16, w.y + 30);
      ctx.textAlign = 'right'; ctx.fillStyle = f >= 1 ? '#FFD21E' : '#9a9aa4'; ctx.fillText(Math.floor(f * 100) + '%', w.x + w.w - 16, w.y + 30);
      ctx.fillStyle = '#202027'; ctx.fillRect(w.bx, w.by, w.bw, w.bh);
      if (t < w.sh) { ctx.fillStyle = f >= 1 ? '#FFD21E' : '#d9d9de'; ctx.fillRect(w.bx, w.by, w.bw * f, w.bh); }
      ctx.restore();
      if (f >= 1 && t < w.sh + .1) glow(w.bx + w.bw / 2, w.by + 4, 140, .35 * (1 - prog(t, w.done, .25)));
    }
    /* particles: burst out of the bars, then pulled into P */
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < N; i++) {
      const sh = I_sh[i]; if (t < sh) continue; const tau = t - sh, k = 1 - Math.exp(-3.2 * tau);
      const bx = I_sx[i] + I_bx[i] * k, by = I_sy[i] + I_by[i] * k - 18 * tau;
      const c = io(prog(t, I_cs[i], I_cd[i])); const tx = P.x + IJX[i], ty = P.y + IJY[i];
      let x = lerp(bx, tx, c), y = lerp(by, ty, c); const sw = Math.sin(c * Math.PI) * I_sw[i] * .25;
      x += -(ty - by) * sw; y += (tx - bx) * sw;
      const fl = tau < .15 ? 1.8 : 1; dot(SPY, x, y, IS[i] * fl, (.85 - .7 * c));
    }
    glow(P.x, P.y, 90, .8 * ss(4.4, 5.2, t));
    ctx.globalAlpha = 1;
  }
  function drawStar(x, y, r, I, sx = 1, sy = 1) {
    if (I <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
    let g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 5); g.addColorStop(0, `rgba(255,210,30,${.33 * I})`); g.addColorStop(1, 'rgba(255,210,30,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 5, 0, TAU); ctx.fill();
    g = ctx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(255,255,244,${I})`); g.addColorStop(.5, `rgba(255,226,90,${I})`); g.addColorStop(1, 'rgba(255,190,20,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.restore();
  }
  /* ② compression (INTRO_END ≤ t < F) */
  function compress(t) {
    const k = ss(5.2, F, t); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < N; i++) { const s = 1 - k * .9; dot(SPY, P.x + IJX[i] * s + Math.sin(t * 90 + i) * k * 1.5, P.y + IJY[i] * s + Math.cos(t * 80 + i) * k * 1.5, IS[i] * (1 - k * .4), .16 + .1 * k); }
    glow(P.x, P.y, 90 + 60 * k, .6 + .4 * k);
  }
  /* ③ ignition (t ≥ F) — the reference's a1() without the title (slide 1 draws it) */
  function ignite(t) {
    const tau = t - F; starfield(t, ss(.4, 1.6, tau));
    if (tau < 1.1) {
      const a = Math.exp(-tau * 5) * .95; ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
      const g = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, 1700); g.addColorStop(0, `rgba(255,244,200,${a})`); g.addColorStop(.3, `rgba(255,210,30,${a * .45})`); g.addColorStop(1, 'rgba(255,210,30,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const q = tau / 1.1; ctx.globalAlpha = (1 - q) * .7; ctx.strokeStyle = '#FFE58A'; ctx.lineWidth = 6 * (1 - q) + 1;
      ctx.beginPath(); ctx.arc(P.x, P.y, 30 + eo(q) * 1300, 0, TAU); ctx.stroke();
    }
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < N; i++) {
      if (R[6][i] < .62) {
        const rf = 30 + R[3][i] * R[3][i] * 100, rho = rf * eo(cl(tau / .7)), th = R[0][i] * TAU + t * (.35 + R[1][i] * .5);
        dot(SPY, P.x + Math.cos(th) * rho, P.y + Math.sin(th) * rho * .92, IS[i] * .85, .1 + .45 * (1 - rf / 140));
      } else {
        const Rf = 180 + R[4][i] * 1000, d = Rf * eo(cl(tau / 1.6)), a = R[0][i] * TAU, q = cl(tau / 1.3);
        dot(SPY, P.x + Math.cos(a) * d, P.y + Math.sin(a) * d, lerp(IS[i] * 1.4, 1.5 + R[5][i] * 1.3, q), lerp(.9, .16 + .12 * Math.sin(t * 2 + i), q));
      }
    }
    drawStar(P.x, P.y, 34 + Math.sin(t * 3) * 1.5, cl(tau / .25));
  }

  /* ---------- frame ---------- */
  function bg(c) { ctx = c; ctx.setTransform(RS, 0, 0, RS, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.fillStyle = '#050507'; ctx.fillRect(0, 0, W, H); }
  function render(t) {
    const p = O.target ? O.target() : null; P = p ? { x: p.x, y: p.y } : { x: 800, y: 180 };
    if (t < F) {
      bg(ctxF); if (t < INTRO_END) intro(t); else compress(t);
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    } else {
      ctxF.setTransform(1, 0, 0, 1, 0, 0); ctxF.clearRect(0, 0, cvF.width, cvF.height);
      bg(ctxS); ignite(t);
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    }
  }
  /* waiting cursor: on for half a period, off for half, with short soft edges */
  function blink() {
    if (!O.ambient || api.reducedMotion) return 1;
    const p = (O.ambient() % BLINK) / BLINK;
    return 1 - ss(.48, .56, p) + ss(.92, 1, p);
  }
  function draw() {
    if (!active) return;
    const t = tl.time();
    cursor = mode === 'idle' ? blink() : 1;
    if (t === lastDrawn && cursor === lastCursor) return;
    lastDrawn = t; lastCursor = cursor;
    render(held ? Math.max(t, HOLD) : t);
    if (t !== lastP) { lastP = t; O.onProgress && O.onProgress(t, TIMING); }
  }

  /* ---------- DOM & resolution ---------- */
  function mount() {
    K = (O.mount.offsetWidth || W) / W;
    skyRoot = document.createElement('div'); skyRoot.className = 'co-layer co-sky';
    front = document.createElement('div'); front.className = 'co-layer co-front';
    cvS = document.createElement('canvas'); cvF = document.createElement('canvas');
    skyRoot.appendChild(cvS); front.appendChild(cvF);
    (O.sky || O.mount).appendChild(skyRoot); O.mount.appendChild(front);
    for (const el of [skyRoot, front]) el.style.setProperty('--co-k', K);
    ctxS = cvS.getContext('2d'); ctxF = cvF.getContext('2d');
    front.hidden = true;
    cvS.width = cvF.width = W; cvS.height = cvF.height = H;
    resize();
    addEventListener('resize', () => { if (!resize()) return; lastDrawn = -1; if (active) draw(); else render(DUR); });
  }
  /* backing-store scale like the reference: on-screen scale × devicePixelRatio, clamped to 0.5–2 */
  /* a hidden mount (inactive slide) measures 0 → keep the last resolution until it is shown again */
  function resize() {
    const w = O.mount.getBoundingClientRect().width; if (!w) return false;
    const rs = Math.min(2, Math.max(.5, (w / W) * (window.devicePixelRatio || 1)));
    if (rs === RS && cvS.width === Math.round(W * rs)) return false;
    RS = rs;
    for (const c of [cvS, cvF]) { c.width = Math.round(W * RS); c.height = Math.round(H * RS); }
    return true;
  }

  /* ---------- control ---------- */
  function init(o) {
    O = o; C = o.content;
    build(); mount();
    tl = gsap.timeline({ paused: true, onComplete: () => { if (mode === 'playing') finish(); } });
    tl.to({}, { duration: DUR });
    gsap.ticker.add(draw);
    return api;
  }
  function show(t) { active = true; held = false; front.hidden = false; resize(); lastDrawn = -1; lastP = -1; tl.pause(t); }
  function enter(at = 'start') { show(at === 'end' ? DUR : 0); mode = at === 'end' ? 'end' : 'idle'; held = mode === 'idle'; draw(); }
  function play() { if (mode === 'idle' || mode === 'frame') { if (tl.time() >= DUR) tl.time(0); mode = 'playing'; tl.play(); } }
  function restart() { show(0); mode = 'playing'; tl.restart(); }
  function finish() {
    if (!active) show(DUR);
    tl.pause(DUR); mode = 'end'; lastDrawn = -1; draw();
    O.onFinish && O.onFinish();
  }
  function advance() {
    if (mode === 'idle' || mode === 'frame') { play(); return true; }
    if (mode === 'playing') { finish(); return true; }
    return false;
  }
  function frame(t) { show(Math.max(0, Math.min(DUR, t))); mode = 'frame'; draw(); }
  function exit() {
    if (!active) return;
    if (tl.time() < DUR) { tl.pause(DUR); lastDrawn = -1; draw(); }
    tl.pause(); active = false; front.hidden = true; mode = 'idle';
  }
  const load = (url = 'src/coldopen/coldOpen.json') => fetch(url).then(r => { if (!r.ok) throw new Error(`${url}: ${r.status}`); return r.json(); });

  const api = { load, init, enter, play, restart, advance, finish, frame, exit, resize,
    get active() { return active; }, get mode() { return mode; }, get time() { return tl ? tl.time() : 0; },
    get duration() { return DUR; }, get timing() { return { ...TIMING }; }, get rs() { return RS; },
    get reducedMotion() { return matchMedia('(prefers-reduced-motion: reduce)').matches; } };
  return api;
})();
