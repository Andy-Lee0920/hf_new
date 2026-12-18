/* Slide 22 · 결론 — Hugging Face 스스로 지키는 두 가지 구조 (2026-12-18 사용자 요청: 기말 답안 보너스의 HF 자체 대응방안 2가지).
   왼쪽 ① 계층 분리: 유통층(노랑, 칩 중립) 위 / 실행층(초록, NVIDIA 우대) 아래, 그 사이를 가르는 선 + 왜 NVIDIA도 받아들이나.
   오른쪽 ② 보조금 재설계: 누구에게 → 무엇을 → 왜 좋은가 두 줄 + ①이 막아 준다는 한 줄.
   첫 클릭: 리드 줄 + ① / 클릭 한 번 더(stops: 'two'): ② + 마지막 줄. 하늘: 오른쪽 위 작은 HF 별. */
Scenes.register('selfguard', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const O = B.one, W = B.two, LX = 80, RX = 828, PW = 692, PY = 222;

    const lead = box('sg-lead', T(B.lead), LX, 160, 1440);
    /* ① layer split */
    const p1 = box('card sg-panel one', `<div class="n">${T(O.n)}</div><div class="t">${T(O.t)}</div>`, LX, PY, PW, 430);
    const layers = O.layers.map(([nm, d, tag, c], i) => box('sg-layer ' + c,
      `<div class="ln"><b>${T(nm)}</b><span>${T(d)}</span></div><div class="lt">${T(tag)}</div>`, LX + 28, PY + 104 + i * 94, PW - 56, 78));
    const cut = box('sg-cut', '', LX + 28, PY + 104 + 78 + 7, PW - 56, 2);
    const why1 = box('sg-why', T(O.why), LX + 28, PY + 300, PW - 56);
    const lens1 = box('lens sg-lens', '수업 렌즈 · ' + T(O.lens), LX + 28, PY + 386);

    /* ② subsidy redesign */
    const p2 = box('card sg-panel two', `<div class="n">${T(W.n)}</div><div class="t">${T(W.t)}</div>`, RX, PY, PW, 430);
    const rows = W.rows.map(([who, what, gain], i) => box('sg-row',
      `<div class="who">${T(who)}</div><i>→</i><div class="what"><span>${T(what)}</span><small>${T(gain)}</small></div>`, RX + 28, PY + 104 + i * 94, PW - 56, 78));
    const guard = box('sg-guard', T(W.guard), RX + 28, PY + 300, PW - 56);
    const lens2 = box('lens sg-lens', '수업 렌즈 · ' + T(W.lens), RX + 28, PY + 386);

    const last = box('sg-last', T(B.last), 0, 690, 1600);

    const tl = gsap.timeline({ paused: true });
    Kit.rise(tl, lead, 0, { d: .5 });
    Kit.rise(tl, p1, .25, { d: .55, x: -20, y: 0 });
    Kit.rise(tl, layers, .6, { d: .45, y: 10, stagger: .18 });
    tl.fromTo(cut, { scaleX: 0 }, { scaleX: 1, duration: .5, ease: 'power2.inOut' }, 1.0);
    Kit.rise(tl, why1, 1.35, { d: .5 });
    Kit.rise(tl, lens1, 1.6, { d: .4, y: 6 });

    tl.addLabel('two', tl.duration() + .05);
    Kit.rise(tl, p2, 'two', { d: .55, x: 20, y: 0 });
    Kit.rise(tl, rows, tl.labels.two + .35, { d: .45, y: 10, stagger: .2 });
    Kit.rise(tl, guard, tl.labels.two + .95, { d: .5 });
    Kit.rise(tl, lens2, tl.labels.two + 1.15, { d: .4, y: 6 });
    Kit.rise(tl, last, tl.labels.two + 1.5, { d: .6, y: 14 });

    return { tl, stops: ['two'], els: { ...F, lead, p1, p2, last },
      draw(g, A) { Cosmos.hero(g, 1468, 104, 12, { n: 360, bright: .9 }); } };
  },
});
