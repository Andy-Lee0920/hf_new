/* Shared helpers, the scene registry and fact lookup. Loaded before content/ and src/scenes/.

   Scenes.register(id, def)   def = { build(root, slide, ctx) → result | Promise<result>, skipWhenReducedMotion? }
     result = { tl, els?, destroy? }   — a paused GSAP timeline (one per slide, played to the end on one click)
            | { ctl, destroy? }        — a custom player (see src/core/deck.js "controller")
   Facts.get(id)   → FACTS entry (warns if missing)
   Facts.text(s)   → s with every {{fact-id}} replaced by that fact's `display`
   Facts.used(s)   → fact ids referenced in s
   Facts.report()  → logs the 'todo' facts in use (once, after build) */
window.Util = {
  clamp: (x, a = 0, b = 1) => x < a ? a : x > b ? b : x,
  lerp: (a, b, t) => a + (b - a) * t,
  el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; },
};

window.Scenes = (() => {
  const reg = {};
  return {
    register(id, def) { if (reg[id]) console.warn(`scene "${id}" registered twice`); reg[id] = def; },
    get(id) { return reg[id]; },
    ids() { return Object.keys(reg); },
  };
})();

window.Facts = (() => {
  const RE = /\{\{\s*([a-z0-9-]+)\s*\}\}/g;
  const todo = new Set();
  function get(id) {
    const f = (window.FACTS || {})[id];
    if (!f) console.warn(`fact "${id}" is not in content/facts.js`);
    else if (f.status === 'todo') todo.add(id);
    return f;
  }
  /* one line after the deck is built, instead of one warning per use */
  const report = () => { if (todo.size) console.info(`facts still status 'todo' (${todo.size}): ${[...todo].join(', ')}`); };
  const text = s => typeof s !== 'string' ? s : s.replace(RE, (_, id) => { const f = get(id); return f ? f.display : `⟦${id}⟧`; });
  const used = s => typeof s !== 'string' ? [] : [...s.matchAll(RE)].map(m => m[1]);
  return { get, text, used, report };
})();
