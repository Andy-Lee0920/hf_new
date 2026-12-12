/* Kit — the common slide frame and small helpers for scenes 2–15.

   Kit.frame(root, slide, ctx) → els   act bar · kicker · title (+ title tag) · lens pill · source · page footer · takeaway
     reads slide.act (0 오프닝 … 5 결론), kicker, heading, titleTag, lens, source, takeaway, takeawayY
   Kit.box(parent, cls, html, x, y, w?, h?)   absolutely placed element in 1600×900 coordinates
   Kit.stepper(tl)   → step(): adds label stepN at the timeline's current end and returns that time
   Kit.rise(tl, targets, t, o?)                fade + rise entrance tween (from autoAlpha 0)
   Kit.counter(display) → p => display with every number scaled by p (keeps decimals and thousands commas)
   Kit.ACTS  act names for the bar */
window.Kit = (() => {
  const ACTS = ['오프닝', '1막', '2막', '3막', '4막', '결론'];
  const el = Util.el;

  function box(parent, cls, html, x, y, w, h) {
    const e = el('div', cls, html);
    e.style.left = x + 'px'; e.style.top = y + 'px';
    if (w != null) e.style.width = w + 'px';
    if (h != null) e.style.height = h + 'px';
    parent.appendChild(e); return e;
  }

  function frame(root, slide, ctx) {
    const T = s => ctx.text(s || '');
    root.classList.add('std');
    const els = {};
    if (slide.act != null) {
      els.actbar = el('div', 'actbar', ACTS.map((a, i) => `<span class="${i === slide.act ? 'on' : ''}">${a}</span>`).join('<i>·</i>'));
      root.appendChild(els.actbar);
    }
    if (slide.kicker) root.appendChild(els.kicker = el('div', 'kicker', T(slide.kicker)));
    els.title = el('h1', 'title', `<span class="tt">${T(slide.heading)}</span>` + (slide.titleTag ? ` <span class="tag hyp">${T(slide.titleTag)}</span>` : ''));
    root.appendChild(els.title);
    if (slide.lens) root.appendChild(els.lens = el('div', 'lens', '수업 렌즈 · ' + T(slide.lens)));
    if (slide.source) root.appendChild(els.source = el('div', 'source', '출처: ' + T(slide.source)));
    root.appendChild(els.page = el('div', 'pageno', `Hugging Face · 중립성의 역설 · ${ctx.index + 1}`));
    if (slide.takeaway) {
      els.takeaway = el('div', 'takeaway', `<i>▶</i>${T(slide.takeaway)}`);
      els.takeaway.style.top = (slide.takeawayY || 700) + 'px';
      root.appendChild(els.takeaway);
    }
    return els;
  }

  function stepper(tl) { let n = 0; return (gap = 0) => { const t = tl.duration() + (n ? gap : 0); tl.addLabel('step' + (++n), t); return t; }; }

  function rise(tl, targets, t, o = {}) {
    return tl.fromTo(targets, { autoAlpha: 0, y: o.y ?? 16, x: o.x ?? 0 },
      { autoAlpha: 1, y: 0, x: 0, duration: o.d ?? .6, ease: o.ease || 'power2.out', stagger: o.stagger ?? 0 }, t);
  }

  function counter(display) {
    const RE = /\d[\d,]*(?:\.\d+)?/g;
    return p => display.replace(RE, m => {
      const dec = (m.split('.')[1] || '').length, comma = m.includes(',');
      let s = (parseFloat(m.replace(/,/g, '')) * p).toFixed(dec);
      if (comma) { const [i, d] = s.split('.'); s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d : ''); }
      return s;
    });
  }

  /* writes text only when it changed (called every frame from draw) */
  function setText(e, s) { if (e._t !== s) { e._t = s; e.textContent = s; } }

  return { ACTS, box, frame, stepper, rise, counter, setText };
})();
