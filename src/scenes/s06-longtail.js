/* Slide 6 · 2막 Q2 — 롱테일: 왼쪽에 거듭제곱 롱테일 곡선(SVG), 오른쪽에 큰 숫자 둘.
   머리(상위 구간)는 보이도록 과장해 그리고 축 끊김(≈)으로 '비례 아님'을 밝힌다.
   DOM: .ltsvg (80,160,760×550, viewBox 동일, 색은 SVG 속성)
        SVG 클래스: ay ax ylab xlab under curve band tailBig tailSmall headFill brk brkText headBig headSmall
   timeline ≈ 4.5 s: 축 0–0.5 · 곡선 0.5–1.7 · 꼬리 띠 + b1 1.4–2.4 · 머리 + b2 2.3–3.6 · more 3.4 · 요점 3.9
   HF 별(hero 'hf') = 곡선 꼭대기(머리 위) — ready부터 계속 그린다. 캔버스에는 이것만 그린다. */
Scenes.register('longtail', {
  build(root, slide, ctx) {
    const B = slide.body, C = B.chart, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const b1 = box('bignum tail', '', 880, 168, 640), d1 = box('bigdesc', T(B.big1[1]), 880, 270, 640);
    const b2 = box('bignum y', '', 880, 340, 640), d2 = box('bigdesc', T(B.big2[1]), 880, 442, 640);
    const more = box('more', T(B.more), 880, 530, 640);
    const c1 = Kit.counter(T(B.big1[0])), c2 = Kit.counter(T(B.big2[0]));

    /* ---------- geometry (SVG = viewBox 0 0 760 550, placed at stage 80,160) ---------- */
    const SX = 80, SY = 160, OX = 70, OY = 470, XE = 740, YT = 30;
    const HW = 34, H0 = 420, HK = 140;              /* head width, peak height, height at the knee */
    const X0 = 75, KT = 1.4;                        /* tail: h = HK·(X0/(dx+X0))^KT → ≈ 6 px at x = 740 */
    const A0 = 14, KH = Math.log(H0 / HK) / Math.log((HW + A0) / A0);   /* head: h = H0·(A0/(dx+A0))^KH, h(HW) = HK */
    const h = dx => dx <= HW ? H0 * Math.pow(A0 / (dx + A0), KH) : HK * Math.pow(X0 / (dx - HW + X0), KT);
    const f1 = n => n.toFixed(1), yAt = x => OY - h(x - OX);
    const xs = [];
    for (let i = 0; i <= 40; i++) xs.push(OX + HW * i / 40);
    for (let i = 1; i <= 140; i++) xs.push(OX + HW + (XE - OX - HW) * Math.pow(i / 140, 1.3));
    let curveD = '', curveL = 0;
    xs.forEach((x, i) => {
      curveD += (i ? 'L' : 'M') + f1(x) + ' ' + f1(yAt(x));
      if (i) curveL += Math.hypot(x - xs[i - 1], yAt(x) - yAt(xs[i - 1]));
    });
    curveL = Math.ceil(curveL) + 2;
    const underD = curveD + `L${XE} ${OY}L${OX} ${OY}Z`;
    let headD = `M${OX} ${OY}`;
    for (let i = 0; i <= 40; i++) headD += `L${f1(xs[i])} ${f1(yAt(xs[i]))}`;
    headD += `L${OX + HW} ${OY}Z`;
    const BX = (OX + XE) / 2, BAND = 14;
    let bandD = `M${BX} ${OY}`;
    for (let i = 0; i <= 40; i++) { const x = BX + (XE - BX) * i / 40; bandD += `L${f1(x)} ${f1(Math.min(yAt(x), OY - BAND))}`; }
    bandD += `L${XE} ${OY}Z`;
    const KX = OX + 46;                             /* axis break mark */
    const wave = dy => `M${KX - 6} ${OY + dy}q3 -4 6 0t6 0`;
    const grey = '#8E8E96';
    /* y label left of the axis, broken at the last space so it fits the 70 px gutter (stays horizontal) */
    const yl = T(C.yAxis), ys = yl.lastIndexOf(' '), ylabY = 120;
    const ylab = ys < 0 ? yl : `<tspan x="${OX - 12}">${yl.slice(0, ys)}</tspan><tspan x="${OX - 12}" dy="18">${yl.slice(ys + 1)}</tspan>`;

    const svg = `<svg viewBox="0 0 760 550" width="760" height="550" style="overflow:visible">
  <defs><clipPath id="ltHeadClip"><rect class="hclip" x="${OX - 2}" y="${OY}" width="${HW + 4}" height="0"/></clipPath></defs>
  <path class="under" d="${underD}" fill="rgba(255,255,255,.05)"/>
  <path class="band" d="${bandD}" fill="rgba(142,142,150,.35)"/>
  <g stroke="#5a5a63" stroke-width="1" fill="none">
    <line class="ay" x1="${OX}" y1="${OY}" x2="${OX}" y2="${YT}"/>
    <line class="ax" x1="${OX}" y1="${OY}" x2="${XE}" y2="${OY}"/>
  </g>
  <text class="ylab" x="${OX - 12}" y="${ylabY}" text-anchor="end" fill="${grey}" font-size="14">${ylab}</text>
  <text class="xlab" x="${XE}" y="505" text-anchor="end" fill="${grey}" font-size="15">${T(C.xAxis)}</text>
  <path class="headFill" d="${headD}" fill="#FFD21E" fill-opacity=".9" clip-path="url(#ltHeadClip)"/>
  <path class="curve" d="${curveD}" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${curveL}" stroke-dashoffset="${curveL}"/>
  <g class="brk" stroke="${grey}" stroke-width="1.5" fill="none" stroke-linecap="round">
    <rect x="${KX - 7}" y="${OY - 5}" width="14" height="10" fill="#050507" stroke="none"/>
    <path d="${wave(-2.5)}"/><path d="${wave(2.5)}"/>
  </g>
  <text class="brkText" x="${KX - 6}" y="492" text-anchor="start" fill="${grey}" font-size="13">${T(C.brk)}</text>
  <text class="headBig" x="${OX + 60}" y="80" fill="#FFD21E" font-size="24" font-weight="800">${T(C.headBig)}</text>
  <text class="headSmall" x="${OX + 60}" y="106" fill="#FFD21E" font-size="16">${T(C.headSmall)}</text>
  <text class="tailBig" x="${f1((BX + XE) / 2)}" y="400" text-anchor="middle" fill="#fff" font-size="22" font-weight="700">${T(C.tailBig)}</text>
  <text class="tailSmall" x="${f1((BX + XE) / 2)}" y="425" text-anchor="middle" fill="${grey}" font-size="15">${T(C.tailSmall)}</text>
</svg>`;
    const chart = box('ltsvg', svg, SX, SY, 760, 550);
    chart.dataset.m = 'chart'; b1.dataset.m = 'b1'; b2.dataset.m = 'b2'; more.dataset.m = 'more';
    const q = c => chart.querySelector('.' + c);

    /* HF star = top of the head (curve peak) in stage coords */
    const HX = SX + OX, HY = SY + yAt(OX);           /* (150, 210) */

    /* ---------- timeline ---------- */
    const st = { c1: 0, c2: 0 };
    const tl = gsap.timeline({ paused: true });
    /* step labels are markers only (rule 2: the engine never stops on them) */
    tl.addLabel('step1', 0); tl.addLabel('step2', 1.4); tl.addLabel('step3', 2.3); tl.addLabel('step4', 3.4);

    /* ① axes */
    tl.fromTo(q('ay'), { attr: { y2: OY } }, { attr: { y2: YT }, duration: .5, ease: 'power2.out' }, 0);
    tl.fromTo(q('ax'), { attr: { x2: OX } }, { attr: { x2: XE }, duration: .5, ease: 'power2.out' }, 0);
    tl.fromTo([q('ylab'), q('xlab')], { autoAlpha: 0 }, { autoAlpha: 1, duration: .4 }, .2);
    /* curve left → right, fill under it fades in alongside */
    tl.fromTo(q('curve'), { attr: { 'stroke-dashoffset': curveL } }, { attr: { 'stroke-dashoffset': 0 }, duration: 1.2, ease: 'power1.inOut' }, .5);
    tl.fromTo(q('under'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2, ease: 'none' }, .5);

    /* ② tail band + half the models */
    tl.fromTo(q('band'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .5 }, 1.4);
    Kit.rise(tl, [q('tailBig'), q('tailSmall')], 1.45, { d: .5, y: 10, stagger: .1 });
    Kit.rise(tl, [b1, d1], 1.4, { d: .5, stagger: .15 });
    tl.to(st, { c1: 1, duration: 1, ease: 'power2.out' }, 1.4);

    /* ③ head fill rises from the axis, break mark, head labels + top share */
    tl.fromTo(q('hclip'), { attr: { y: OY, height: 0 } }, { attr: { y: yAt(OX) - 2, height: OY - yAt(OX) + 2 }, duration: .6, ease: 'power2.out' }, 2.3);
    tl.fromTo([q('brk'), q('brkText')], { autoAlpha: 0 }, { autoAlpha: 1, duration: .4 }, 2.5);
    Kit.rise(tl, [q('headBig'), q('headSmall')], 2.5, { d: .5, y: 10, stagger: .1 });
    Kit.rise(tl, [b2, d2], 2.4, { d: .5, stagger: .15 });
    tl.to(st, { c2: 1, duration: 1.2, ease: 'power2.out' }, 2.4);

    /* ④ more + takeaway */
    Kit.rise(tl, more, 3.4, { d: .5 });
    Kit.rise(tl, F.takeaway, 3.9, { d: .6 });

    return { tl, els: { ...F, chart, b1, b2, more },
      draw(g) {
        Cosmos.hero(g, HX, HY, 9, { n: 260, bright: .8 });
        g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
        Kit.setText(b1, c1(st.c1)); Kit.setText(b2, c2(st.c2));
      } };
  },
});
