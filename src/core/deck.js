/* Deck: builds every slide of content/deck.js once, then runs the presentation.

   Rules (CLAUDE.md):
   - between slides: a morph (1.2 s). Sky actors (HF star 'hf', planets 'nv' …) glide from their poses on the old slide
     to the new one; the rest of the sky and the slide content cross-fade (old blurs out, new sharpens in).
   - going forward, the new slide's animation starts by itself 0.35 s into the morph (→ during that = jump to its end)
   - one paused GSAP timeline per slide, played to the end on ONE click (no build steps inside a slide)
   - per slide: ready (pos 0) → playing → done (pos 1)
         →/Space/PageDown/Enter/right-half click : ready → play · playing → jump to the end · done → next slide (plays by itself)
         ←/PageUp/left-half click                : playing/done → this slide's ready · ready → previous slide (done)
         R replay · Home/End first/last slide · G overview · N speaker notes · F fullscreen
   - no video-player UI. Dev: #s=N (1-based) [&p=K | &t=end | &t=<sec>] [&a=<sec> freezes the ambient clock]

   Controller (what the deck drives). A scene returns { tl, draw? } (tl wrapped below) or its own { ctl }:
     ctl.steps        number of click steps (≥ 1)
     ctl.at(k)        show the state after k steps, still (0 = ready, steps = done)
     ctl.play(k, cb)  play step k (1-based) from its start to its end, then cb()
     ctl.seek(t)?     show timeline time t (dev)       ctl.leave()? the slide is being hidden
     ctl.show()?      the slide became visible           ctl.draw(g, A)? paints the shared sky canvas every frame
   The sky canvas (src/fx/cosmos.js) is drawn every frame from `draw(g, A)`; A = seconds since the slide was shown
   (ambient only: twinkle, orbits, flows). Everything a step changes is a function of the timeline time. */
window.Deck = (() => {
  const slides = [];   /* { def, root, ctl, data } */
  let cur = -1, pos = 0, playing = false, shownAt = 0, frozenA = null;
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const now = () => gsap.ticker.time;

  function wrapTl(tl, stops = []) {
    /* one click plays the whole timeline (labels stepN inside a scene are only markers, not stops).
       A scene may opt in to extra click stops by returning stops: ['label', …] — each label splits the timeline
       into one more click step (used by slide 3's Hub reveal, 2026-12-12 user request). */
    const end = tl.duration();
    const marks = [0, ...stops.map(l => tl.labels[l]).filter(t => t > 0 && t < end).sort((a, b) => a - b), end];
    let tw = null;
    const stop = () => { if (tw) { tw.kill(); tw = null; } };
    return {
      steps: marks.length - 1,
      at(k) { stop(); tl.pause(marks[k]); },
      play(k, cb) {
        stop(); const a = marks[k - 1], b = marks[k]; tl.pause(a);
        if (b <= a) { cb && cb(); return; }
        tw = tl.tweenFromTo(a, b, { ease: 'none', onComplete: () => { tw = null; cb && cb(); } });
      },
      seek(t) { stop(); tl.pause(Math.min(t, end)); },
      leave() { stop(); },
    };
  }

  /* a custom controller with the old one-shot interface (ready/done/play/skip) → one step */
  function wrapOneShot(c) {
    return { steps: 1, at(k) { k ? c.done() : c.ready(); }, play(k, cb) { c.play(cb); },
      seek: c.seek && (t => c.seek(t)), leave: c.leave && (() => c.leave()), show: c.show && (() => c.show()), skip: () => c.skip() };
  }

  async function build() {
    const D = window.DECK || { slides: [] };
    if (D.title) document.title = D.title;
    for (const [i, s] of D.slides.entries()) {
      const def = Scenes.get(s.scene);
      const root = Util.el('section', `slide scene-${s.scene}`);
      root.dataset.id = s.id; root.dataset.index = i + 1;
      Stage.el.appendChild(root);   /* visible while it builds, so it can measure itself */
      let ctl;
      if (!def) {
        console.error(`slide ${i + 1} "${s.id}": scene "${s.scene}" is not registered`);
        root.appendChild(Util.el('div', 'missing', `scene “${s.scene}” 없음`));
        ctl = wrapTl(gsap.timeline({ paused: true }));
      } else {
        const ctx = { index: i, count: D.slides.length, fact: Facts.get, text: Facts.text, stage: Stage };
        const r = await def.build(root, s, ctx);
        markHF(root);
        if (r.tl && window.Motion && Motion.apply) Motion.apply(s.scene, r.tl, r.els || {}, ctx);   /* animator's entrances / emphasis */
        ctl = r.ctl ? wrapOneShot(r.ctl) : wrapTl(r.tl || gsap.timeline({ paused: true }), r.stops);
        if (r.draw) ctl.draw = r.draw;
      }
      root.hidden = true;
      slides.push({ def, root, ctl, data: s });
    }
    Facts.report();
  }

  /* every "Hugging Face" on a slide is yellow (2026-12-12 사용자 요청), except the source line and page footer */
  function markHF(root) {
    const skip = n => n.parentElement.closest('.source, .pageno, .y, script, style');
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.data.includes('Hugging Face') && !skip(n) ? 1 : 2 });
    const hits = []; while (w.nextNode()) hits.push(w.currentNode);
    for (const n of hits) {
      const f = document.createDocumentFragment();
      n.data.split('Hugging Face').forEach((part, i) => {
        if (i) f.appendChild(Util.el('span', 'y hf', 'Hugging Face'));
        if (part) f.appendChild(document.createTextNode(part));
      });
      n.replaceWith(f);
    }
  }

  function setHash() { history.replaceState(null, '', `#s=${cur + 1}${pos ? `&p=${pos}` : ''}`); updateNotes(); }

  function go(i, k = 0) {
    if (i < 0 || i >= slides.length) return false;
    const from = slides[cur], fromShown = shownAt;
    cancelAuto(); clearFades();
    if (cur >= 0 && cur !== i) { from.ctl.leave && from.ctl.leave(); }
    const changed = cur !== i;
    cur = i; const s = slides[i];
    if (changed) {
      s.root.hidden = false; shownAt = now(); s.ctl.show && s.ctl.show();
      /* continuity between slides: the HF star travels from its old place to the new one, the content fades in */
      if (from && from !== s) {
        if (frozenA == null && !reduced()) {
          /* morph: sky actors (HF star, planets) glide to their new places, the rest of the sky and the slide content cross-fade */
          Cosmos.travel(!from.ctl.draw, now(), from.ctl.draw ? ((g, A) => from.ctl.draw(g, A)) : null, now() - fromShown);
          fading = from.root;
          fades.push(gsap.fromTo(from.root, { opacity: 1, filter: 'blur(0px)', scale: 1 }, { opacity: 0, filter: 'blur(6px)', scale: .985, duration: .7, ease: 'power1.in',
            onComplete: () => { from.root.hidden = true; gsap.set(from.root, { clearProps: 'opacity,filter,transform' }); fading = null; } }));
          fades.push(gsap.fromTo(s.root, { opacity: 0, filter: 'blur(6px)', scale: 1.015 }, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: .8, delay: .15, ease: 'power2.out',
            onComplete: () => gsap.set(s.root, { clearProps: 'opacity,filter,transform' }) }));
        } else from.root.hidden = true;
      }
    }
    if (k === 'end') k = s.ctl.steps;
    if (k === 0 && s.def && s.def.skipWhenReducedMotion && reduced()) k = s.ctl.steps;
    pos = Math.max(0, Math.min(s.ctl.steps, k)); playing = false;
    s.ctl.at(pos);
    setHash();
    return true;
  }

  /* cross-fade bookkeeping + auto-play of the next slide */
  let fades = [], fading = null, auto = null;
  function clearFades() {
    fades.forEach(t => t.progress(1).kill()); fades = [];
    if (fading) { fading.hidden = true; gsap.set(fading, { clearProps: 'opacity,filter,transform' }); fading = null; }
  }
  function cancelAuto() { if (auto) { auto.kill(); auto = null; } }
  const AUTO_DELAY = .35;   /* the new slide's animation starts while the morph is still under way */

  function next() {
    const s = slides[cur]; if (!s) return;
    if (auto) { cancelAuto(); playing = false; pos = s.ctl.steps; s.ctl.skip ? s.ctl.skip() : s.ctl.at(pos); setHash(); return; }
    if (playing) { playing = false; pos += 1; s.ctl.skip ? s.ctl.skip() : s.ctl.at(pos); setHash(); }
    else if (pos < s.ctl.steps) {
      playing = true; const k = pos + 1;
      s.ctl.play(k, () => { if (slides[cur] === s && playing && pos === k - 1) { playing = false; pos = k; setHash(); } });
    }
    else if (go(cur + 1, 0)) {
      /* forward: the next slide plays by itself (no extra click) */
      const n = slides[cur];
      if (pos === 0) { playing = true; auto = gsap.delayedCall(frozenA != null ? 0 : AUTO_DELAY, () => { auto = null; playing = false; next(); }); }
    }
  }
  function prev() {
    const s = slides[cur]; if (!s) return;
    if (auto) { cancelAuto(); playing = false; }
    if (playing) { playing = false; s.ctl.at(pos); setHash(); }
    else if (pos > 0) { pos -= 1; s.ctl.at(pos); setHash(); }
    else go(cur - 1, 'end');
  }
  function replay() { const s = slides[cur]; if (!s) return; cancelAuto(); playing = false; pos = 0; s.ctl.at(0); next(); }
  function seek(t) { const s = slides[cur]; if (!s || !s.ctl.seek) return; playing = false; s.ctl.seek(t); }

  function fromHash() {
    const h = location.hash;
    const m = /s=(\d+)/.exec(h), tm = /t=(end|[\d.]+)/.exec(h), pm = /p=(\d+)/.exec(h), am = /a=([\d.]+)/.exec(h);
    frozenA = am ? +am[1] : null;
    const i = m ? Math.max(0, Math.min(slides.length - 1, +m[1] - 1)) : 0;
    if (tm && tm[1] === 'end') go(i, 'end');
    else if (pm) go(i, +pm[1]);
    else { go(i, 0); if (tm) seek(+tm[1]); }
  }

  /* ambient clock: seconds since the slide was shown (&a=<sec> freezes it) */
  const ambient = () => frozenA != null ? frozenA : now() - shownAt;

  /* ── shared sky canvas: drawn every frame by the current slide's draw(g, A) ── */
  function frame() {
    const s = slides[cur];
    if (!s || !s.ctl.draw) { Cosmos.hide(); return; }
    const A = ambient();
    Cosmos.render(g => s.ctl.draw(g, A), A, frozenA != null ? frozenA : now());
  }

  /* ── G: overview (slide list; click or ←/→/Enter to jump) ── */
  let ov = null, ovSel = 0;
  function overview(open = !ov) {
    if (!open) { if (ov) { ov.remove(); ov = null; } return; }
    ov = Util.el('div', 'overview');
    ov.dataset.click = '1';
    ov.addEventListener('click', e => { if (e.target === ov) overview(false); });   /* click outside the tiles closes */
    const ACTS = Kit.ACTS;
    slides.forEach((s, i) => {
      const d = s.data, t = Util.el('div', 'ov-tile' + (i === cur ? ' cur' : ''));
      /* thumbnail: assets/thumbs/sNN.jpg (captured done state, regenerated when slides change); text tile if missing */
      const img = new Image(); img.className = 'ov-img'; img.alt = '';
      img.onerror = () => { img.remove(); t.classList.add('noimg'); };
      img.src = `assets/thumbs/s${String(i + 1).padStart(2, '0')}.jpg`;
      t.innerHTML = `<span class="ov-n">${i + 1}</span><span class="ov-cap"><span class="ov-act">${d.act != null ? ACTS[d.act] : ''}</span>`
        + `<span class="ov-k">${Facts.text(d.kicker || '')}</span><span class="ov-h">${Facts.text(d.heading || '')}</span></span>`;
      t.prepend(img);
      t.dataset.click = '1';
      t.addEventListener('click', e => { e.stopPropagation(); overview(false); go(i, 0); });
      ov.appendChild(t);
    });
    ovSel = cur; Stage.el.appendChild(ov); ovMark();
  }
  function ovMark() { if (!ov) return; [...ov.children].forEach((t, i) => t.classList.toggle('sel', i === ovSel)); }

  /* ── N: speaker notes (outside the stage, so it never scales with the slide) ── */
  let notesEl = null;
  function notes(open = !notesEl) {
    if (!open) { if (notesEl) { notesEl.remove(); notesEl = null; } return; }
    notesEl = Util.el('div', 'notes'); notesEl.dataset.click = '1'; document.body.appendChild(notesEl); updateNotes();
  }
  function updateNotes() {
    if (!notesEl) return;
    const s = slides[cur], d = s.data, nx = slides[cur + 1];
    notesEl.innerHTML = `<div class="nt-head"><b>${cur + 1} / ${slides.length}</b> · ${Facts.text(d.heading || '')}`
      + ` <span>${playing ? "재생 중" : pos ? "끝" : "대기"}</span><span>목표 ${d.seconds || 0}초</span>`
      + `${nx ? `<span>다음: ${Facts.text(nx.data.heading || '')}</span>` : ''}</div>`
      + `<div class="nt-body">${Facts.text(d.notes || '') || '<i>(노트 없음)</i>'}</div>`;
  }

  function bindInput() {
    addEventListener('keydown', e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;
      if (ov) {
        if (k === 'ArrowRight') ovSel = Math.min(slides.length - 1, ovSel + 1);
        else if (k === 'ArrowLeft') ovSel = Math.max(0, ovSel - 1);
        else if (k === 'ArrowDown') ovSel = Math.min(slides.length - 1, ovSel + 5);
        else if (k === 'ArrowUp') ovSel = Math.max(0, ovSel - 5);
        else if (k === 'Enter' || k === ' ') { overview(false); go(ovSel, 0); }
        else if (k === 'Escape' || e.code === 'KeyG') overview(false);
        e.preventDefault(); ovMark(); return;
      }
      if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'Enter') { e.preventDefault(); next(); }
      else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev(); }
      else if (e.code === 'KeyR') replay();
      else if (k === 'Home') go(0, 0);
      else if (k === 'End') go(slides.length - 1, 0);
      else if (e.code === 'KeyG') overview();
      else if (e.code === 'KeyN') notes();
      else if (e.code === 'KeyF') Stage.fullscreen();
    });
    addEventListener('click', e => {
      if (e.button !== 0 || ov || e.target.closest('[data-click]')) return;
      if (e.clientX < innerWidth / 2) prev(); else next();
    });
  }

  async function start() {
    try { await build(); }
    catch (err) {
      console.error(err);
      Stage.el.appendChild(Util.el('div', 'boot-error', `덱을 불러오지 못했습니다 (${err.message}).<br>로컬 서버로 여세요: <code>python -m http.server 8000</code>`));
      return;
    }
    bindInput();
    /* bottom-left button (2026-12-12 사용자 요청): opens the overview. Outside the stage, hides with the idle cursor */
    const ovBtn = Util.el('button', 'ov-btn', '<i></i><i></i><i></i><i></i><span>전체 보기</span>');
    ovBtn.dataset.click = '1'; ovBtn.title = '전체 슬라이드 (G)';
    ovBtn.addEventListener('click', e => { e.stopPropagation(); ovBtn.blur(); overview(); });
    document.body.appendChild(ovBtn);
    fromHash();
    addEventListener('hashchange', fromHash);   /* typed by hand; replaceState() does not fire it */
    gsap.ticker.add(frame);
  }

  return { start, next, prev, go, replay, seek, overview, notes,
    get ambient() { return ambient(); },
    get index() { return cur; }, get pos() { return pos; }, get playing() { return playing; },
    get state() { const s = slides[cur]; return playing ? 'playing' : pos === 0 ? 'ready' : s && pos >= s.ctl.steps ? 'done' : 'step'; },
    get count() { return slides.length; }, get slides() { return slides; } };
})();
