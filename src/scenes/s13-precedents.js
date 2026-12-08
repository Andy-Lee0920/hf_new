/* Slide 13 · 4막 — 소유주를 따라간 오픈 플랫폼들. 4열 표, 마지막 행(HF)은 노랑, '?'는 계속 깜빡임.
   steps: ①~④ 한 행씩('이후' 칸은 0.5초 늦게) */
Scenes.register('precedents', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const table = box('ptable', `<div class="prow head">${B.head.map(h => `<div>${T(h)}</div>`).join('')}</div>`, 80, 162, 1440);
    const rows = B.rows.map((r, i) => {
      const last = i === B.rows.length - 1, row = Util.el('div', 'prow' + (last ? ' hf' : ''));
      row.innerHTML = r.map((c, j) => `<div class="c${j}">${j === 3 && T(c) === '?' ? '<span class="qm">?</span>' : T(c)}</div>`).join('');
      table.appendChild(row); return row;
    });
    const qm = table.querySelector('.qm');
    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    rows.forEach(r => {
      const t = step(), cells = [...r.children];
      Kit.rise(tl, cells.slice(0, 3), t, { d: .5, y: 10, stagger: .08 });
      Kit.rise(tl, cells[3], t + .5 + .16, { d: .5, y: 10 });
    });
    Kit.rise(tl, F.takeaway, tl.duration() + .4, { d: .6 });
    return { tl, els: { ...F, rows },
      draw(g, A) { Cosmos.hero(g, 1468, 104, 9, { n: 260, bright: .8 }); if (qm) qm.style.opacity = (.3 + .7 * (.5 + .5 * Math.cos(A * 4))).toFixed(3); } };
  },
});
