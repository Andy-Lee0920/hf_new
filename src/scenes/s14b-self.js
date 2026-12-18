/* Slides 22–23 · 결론 보완 — Hugging Face 스스로 지키는 두 가지 구조 (2026-12-18 사용자 요청: 기말 답안 보너스의 HF 자체 대응방안,
   제출용이라 하나씩 한 장). 하늘: 오른쪽 위 작은 HF 별.
   22장 layersplit: 왼쪽 두 층(유통층 노랑 = 칩 중립 / 실행층 초록 = NVIDIA 우대)과 그 사이 점선, 각 층이 누구에게 좋은가 →
                    오른쪽 '왜 NVIDIA도 받아들이나' 세 가지 → 수업 렌즈.
   23장 subsidy:    누구에게 · 무엇을 · 왜 이득인가 표 두 줄 → ①이 막아 준다는 한 줄 → 렌즈 → 마지막 줄. */
(() => {
  const sky = (g) => Cosmos.hero(g, 1468, 104, 12, { n: 360, bright: .9 });

  Scenes.register('layersplit', {
    build(root, slide, ctx) {
      const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
      const lead = box('sp-lead', T(B.lead), 80, 160, 1440);
      const LW = 860, LH = 150, Y = [232, 420];
      const layers = B.layers.map(([nm, d, tag, c, gain], i) => box('sp-layer ' + c,
        `<div class="top"><b>${T(nm)}</b><span class="tag2">${T(tag)}</span></div><div class="d">${T(d)}</div><div class="gain">${T(gain)}</div>`, 80, Y[i], LW, LH));
      const cut = box('sp-cut', '', 80, Y[0] + LH + 18, LW, 2);
      const why = box('card sp-why', `<div class="wt">${T(B.whyTitle)}</div>`
        + B.why.map((w, i) => `<div class="wi"><em>${i + 1}</em><span>${T(w)}</span></div>`).join(''), 980, Y[0], 540, Y[1] + LH - Y[0]);
      const items = [...why.querySelectorAll('.wi')];
      const lens = box('sp-lensrow', `<span class="lens">수업 렌즈 · ${T(B.lens)}</span><span class="ln">${T(B.lensNote)}</span>`, 80, 624, 1440);

      const tl = gsap.timeline({ paused: true });
      Kit.rise(tl, lead, 0, { d: .5 });
      Kit.rise(tl, layers, .3, { d: .5, x: -24, y: 0, stagger: .25 });
      tl.fromTo(cut, { scaleX: 0 }, { scaleX: 1, duration: .5, ease: 'power2.inOut' }, .8);
      Kit.rise(tl, why, 1.2, { d: .5, x: 20, y: 0 });
      Kit.rise(tl, items, 1.45, { d: .45, y: 10, stagger: .2 });
      Kit.rise(tl, lens, 2.2, { d: .5, y: 8 });
      return { tl, els: { ...F, lead, layers, why, lens }, draw: sky };
    },
  });

  Scenes.register('subsidy', {
    build(root, slide, ctx) {
      const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
      const lead = box('sp-lead', T(B.lead), 80, 160, 1440);
      const cols = `<div class="c1">%1</div><div class="c2">%2</div><div class="c3">%3</div>`;
      const fill = a => cols.replace('%1', a[0]).replace('%2', a[1]).replace('%3', a[2]);
      const head = box('sb-row sb-head', fill(B.head.map(T)), 80, 222, 1440);
      const rows = B.rows.map((r, i) => box('card sb-row', fill(r.map(T)).replace('</div><div class="c2">', '</div><i>→</i><div class="c2">').replace('</div><div class="c3">', '</div><i>→</i><div class="c3">'), 80, 258 + i * 146, 1440, 130));
      const guard = box('sb-guard', T(B.guard), 80, 568, 1440);
      const lens = box('sp-lensrow', `<span class="lens">수업 렌즈 · ${T(B.lens)}</span>`, 80, 620, 1440);
      const last = box('sb-last', T(B.last), 0, 700, 1600);

      const tl = gsap.timeline({ paused: true });
      Kit.rise(tl, lead, 0, { d: .5 });
      Kit.rise(tl, head, .3, { d: .4, y: 6 });
      Kit.rise(tl, rows, .5, { d: .5, x: -24, y: 0, stagger: .3 });
      Kit.rise(tl, guard, 1.3, { d: .5 });
      Kit.rise(tl, lens, 1.6, { d: .4, y: 6 });
      Kit.rise(tl, last, 2.0, { d: .6, y: 14 });
      return { tl, els: { ...F, lead, rows, guard, last }, draw: sky };
    },
  });
})();
