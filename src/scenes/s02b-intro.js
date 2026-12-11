/* Slide 3 · 오프닝 — Hugging Face는 어떤 회사인가(기업 소개).
   왼쪽: 기업 개요 카드 + '걸어온 길' 타임라인(연도 4개). 오른쪽: '무엇을 하나' 카드 3장 + 수익 모델 한 줄.
   HF 별(hero)은 오른쪽 위에 작게 — 2장(큰 별)과 4장(은하 중심) 사이를 잇는다.
   timeline ≈ 3.4 s: 개요 → 타임라인 점·선 → 제품 카드 3장 → 수익 → 요점
   + 클릭 한 번 더(stops: reveal): 나머지가 어두워지고 Hub 카드가 빛나며, 왼쪽에 4장으로 이어지는 문구가 겹쳐 뜬다. 그다음 클릭에 4장. */
Scenes.register('intro', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);

    const profile = box('card iprof', B.profile.map(([k, v]) => `<div class="row"><span class="k">${T(k)}</span><span class="v">${T(v)}</span></div>`).join(''), 80, 168, 660, 244);

    const n = B.timeline.length, TX = 84, TW = 492;
    const tlBox = box('card itime', `<div class="ttl">${T(B.timelineTitle)}</div><div class="line"><i></i></div>`
      + B.timeline.map(([y, d, hi], i) => `<div class="ev${hi ? ' hi' : ''}" style="left:${TX + TW * i / (n - 1)}px"><b class="dot"></b><span class="yr">${T(y)}</span><span class="ed">${T(d)}</span></div>`).join(''), 80, 432, 660, 270);
    const lineFill = tlBox.querySelector('.line i'), evs = [...tlBox.querySelectorAll('.ev')];

    const head = box('ihead', T(B.productsTitle), 800, 168);
    const prods = B.products.map(([nm, d, s], i) => box('card iprod',
      `<div class="nm">${T(nm)}</div><div class="d">${T(d)}</div><div class="s">${T(s)}</div>`, 800, 204 + i * 128, 720, 114));
    const money = box('card imoney', `<span class="k">${T(B.money[0])}</span><span class="v">${T(B.money[1])}</span>`, 800, 600, 720, 102);

    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    Kit.rise(tl, profile, step(), { d: .6, x: -24, y: 0 });
    const t2 = step(.05);
    Kit.rise(tl, tlBox, t2, { d: .5 });
    tl.fromTo(lineFill, { scaleX: 0 }, { scaleX: 1, duration: .9, ease: 'power1.inOut' }, t2 + .2);
    evs.forEach((e, i) => Kit.rise(tl, e, t2 + .25 + i * .22, { d: .4, y: 10 }));
    const t3 = step(.1);
    Kit.rise(tl, head, t3, { d: .4 });
    prods.forEach((p, i) => Kit.rise(tl, p, t3 + .1 + i * .16, { d: .5, x: 24, y: 0 }));
    Kit.rise(tl, money, step(.05), { d: .5 });
    Kit.rise(tl, F.takeaway, step(.05), { d: .6 });

    /* second click (stop 'reveal'): the rest dims, the Hub card lights up, the bridge line to slide 4 lays over the left column */
    const R = B.reveal, hub = prods[0];
    const reveal = box('reveal', `<div class="rk">${T(R.kicker)}</div><div class="rl">${T(R.line)}</div><div class="rn">${T(R.names)}</div>`, 80, 168, 660, 244);
    const arrow = box('rv-arrow', '<i></i>', 744, 260, 52, 2);
    tl.addLabel('reveal', tl.duration() + .05);
    tl.to([profile, tlBox, head, ...prods.slice(1), money, F.takeaway], { opacity: .16, duration: .5, ease: 'power1.out' }, 'reveal');
    tl.fromTo(hub, { borderColor: '#2C2C34', boxShadow: '0 0 0 0 rgba(255,210,30,0)', scale: 1 },
      { borderColor: '#FFD21E', boxShadow: '0 0 0 1px #FFD21E, 0 0 42px rgba(255,210,30,.42)', scale: 1.025, duration: .6, ease: 'power2.out' }, 'reveal');
    tl.fromTo(arrow, { autoAlpha: 0, scaleX: 0 }, { autoAlpha: 1, scaleX: 1, duration: .35, ease: 'power2.out' }, 'reveal+=.3');
    Kit.rise(tl, reveal, tl.labels.reveal + .2, { d: .6, x: -20, y: 0 });

    return { tl, stops: ['reveal'], els: { ...F, profile, tlBox, head, prods, money, reveal },
      draw(g, A) {
        Cosmos.hero(g, 1462, 104, 12, { n: 320, bright: .85 });
      } };
  },
});
