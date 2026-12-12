/* Slide 1 · title — opened by the cold open (src/coldopen/), which is this slide's clock.
   ready = the cold open's terminal, cursor blinking (waiting) · play = the 7 s cold open · done = its last frame = this title.
   The title is this slide's own: drawn on a canvas with the reference's text code and numbers
   (reference/A_gravity_intro_ignition.html, a1()), seeked by the cold open through onProgress.
   Words come from content/deck.js (heading, body.emoji / subtitle / footer).
   Layers, bottom → top: sky (cold open: background, stars, particles, star) · title canvas · front (cold open until the ignition). */
Scenes.register('title', {
  skipWhenReducedMotion: true,
  async build(root, slide, ctx) {
    const B = slide.body || {};
    const sky = Util.el('div', 'title-sky'), cv = Util.el('canvas', 'title-text'), front = Util.el('div', 'title-front');
    root.append(sky, cv, front);
    const g = cv.getContext('2d');

    /* entrance: 🤗 → title → subtitle → footer (reference: +0.25/0.4/0.6/0.75 s after the ignition, 0.5 s each, cubic out) */
    const FONT = '"Pretendard","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",system-ui,sans-serif';
    const eo = x => 1 - Math.pow(1 - x, 3);
    const st = { e1: 0, e2: 0, e3: 0, e4: 0 };
    const tl = gsap.timeline({ paused: true })
      .to(st, { e1: 1, duration: .5, ease: eo }, .25).to(st, { e2: 1, duration: .5, ease: eo }, .4)
      .to(st, { e3: 1, duration: .5, ease: eo }, .6).to(st, { e4: 1, duration: .5, ease: eo }, .75);
    function txt(s, x, y, o = {}) {
      const a = o.alpha ?? 1; if (a <= 0 || !s) return;
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = a;
      g.fillStyle = o.color || '#fff'; g.font = `${o.weight || 500} ${o.size || 24}px ${FONT}`;
      g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(s, x, y);
    }
    function draw() {
      const rs = ColdOpen.rs, w = Math.round(1600 * rs), h = Math.round(900 * rs);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      g.setTransform(rs, 0, 0, rs, 0, 0); g.clearRect(0, 0, 1600, 900);
      const { e1, e2, e3, e4 } = st;
      txt(ctx.text(B.emoji), 800, 470 - (1 - e1) * 20, { size: 104, alpha: e1 });
      txt(ctx.text(slide.heading), 800, 585 - (1 - e2) * 16, { size: 96, weight: 800, alpha: e2, color: ctx.text(slide.heading).includes('Hugging Face') ? '#FFD21E' : '#fff' });   /* HF name is yellow everywhere */
      txt(ctx.text(B.subtitle), 800, 640, { size: 28, weight: 600, color: '#FFD21E', alpha: e3 });
      txt(ctx.text(B.footer), 800, 690, { size: 17, color: '#7c7c84', alpha: e4 });
    }

    let cb = null;
    ColdOpen.init({
      content: await ColdOpen.load(), mount: front, sky, target: () => ({ x: 800, y: 180 }),
      ambient: () => Deck.ambient,
      onProgress: (t, T) => { tl.time(Math.max(0, Math.min(tl.duration(), t - T.ignite))); draw(); },
      onFinish: () => { const f = cb; cb = null; f && f(); },
    });
    addEventListener('resize', () => { if (!root.hidden) draw(); });

    return {
      ctl: {
        ready() { cb = null; ColdOpen.enter('start'); },
        done() { cb = null; ColdOpen.enter('end'); },
        play(f) { cb = f; ColdOpen.play(); },
        skip() { cb = null; ColdOpen.finish(); },
        seek(t) { cb = null; ColdOpen.frame(t); },
        leave() { cb = null; ColdOpen.exit(); },
      },
    };
  },
});
