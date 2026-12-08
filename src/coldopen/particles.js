/* ColdParticles — RNG, glow sprites and drawing primitives for the cold open
   (ported from reference/A_gravity_intro_ignition.html; same numbers, same order of draws).

     ColdParticles.mulberry(seed)     → () => [0, 1)   (mulberry32)
     ColdParticles.table(seed, rows, n) → rows × Float32Array(n), filled row by row from one stream
     ColdParticles.sprite(r, g, b)    → 64 px radial glow canvas (cached)
     ColdParticles.dot(ctx, sp, x, y, r, a, W, H)   additive dot (caller sets 'lighter')
     ColdParticles.glow(ctx, x, y, r, a, col)       radial glow, additive
   Everything is deterministic: the same seed gives the same table. */
window.ColdParticles = (() => {
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function table(seed, rows, n) { const r = mulberry(seed), out = []; for (let k = 0; k < rows; k++) { const a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = r(); out.push(a); } return out; }

  const cache = new Map();
  function sprite(r, g, b) {
    const key = `${r},${g},${b}`; if (cache.has(key)) return cache.get(key);
    const s = 64, c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d');
    const gr = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.13, `rgba(${r},${g},${b},1)`);
    gr.addColorStop(.36, `rgba(${r},${g},${b},.32)`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
    x.fillStyle = gr; x.fillRect(0, 0, s, s); cache.set(key, c); return c;
  }
  function dot(ctx, sp, x, y, r, a, W, H) { if (a <= .004 || x < -30 || x > W + 30 || y < -30 || y > H + 30) return; ctx.globalAlpha = a > 1 ? 1 : a; ctx.drawImage(sp, x - r, y - r, r * 2, r * 2); }
  function glow(ctx, x, y, r, a, col = '255,210,30') {
    if (a <= 0) return; ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return { mulberry, table, sprite, dot, glow };
})();
