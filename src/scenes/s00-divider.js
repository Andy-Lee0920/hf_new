/* 간지(막 시작) — 1~4막과 결론 앞에 하나씩(2026-12-12 사용자 요청). 장면 하나를 다섯 장이 같이 쓴다.
   가운데: HF 별(hero) → 막 번호 → 막 제목 → 한 줄 요약 → 짧은 선. 상단 막 표시줄은 그 막에 불이 들어온다.
   문구: content/deck.js의 heading(막 제목), body.no(막 번호), body.sub(한 줄). 일반 제목(.title)은 감춘다.
   timeline ≈ 1.6 s */
Scenes.register('divider', {
  build(root, slide, ctx) {
    const B = slide.body || {}, T = s => ctx.text(s || ''), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const no = box('dv-no', T(B.no), 0, 452, 1600);
    const head = box('dv-head', T(slide.heading), 0, 492, 1600);
    const sub = box('dv-sub', T(B.sub), 0, 590, 1600);
    const rule = box('dv-rule', '', 760, 650, 80, 2);

    const tl = gsap.timeline({ paused: true });
    Kit.rise(tl, no, .05, { d: .5, y: 10 });
    Kit.rise(tl, head, .2, { d: .7, y: 18 });
    Kit.rise(tl, sub, .55, { d: .6, y: 10 });
    tl.fromTo(rule, { scaleX: 0, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: .6, ease: 'power2.out' }, .8);

    return { tl, els: { ...F, no, head, sub, rule },
      draw(g, A) { Cosmos.hero(g, 800, 290, 40, { n: 1100, pulse: .07 }); } };
  },
});
