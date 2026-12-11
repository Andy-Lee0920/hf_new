/* Slide 5 · 2막 Q1 — 중립 중개자는 큰돈을 벌지 못한다.
   왼쪽: 독립 허브 3곳 비교 표(1인당 연 매출 열 강조) + 수업 인용 카드.
   오른쪽: Shapiro & Varian '보상 = 가치 × 몫' 사분 타원 그래프(SVG). HF 막대 끝(P(5°))에 HF 별(hero)이 앉는다.
   one timeline ≈ 4.8 s: ① 표 ② 인용 ③ 그래프(축 → 곡선 → 최적점 → HF 막대 → Docker 화살표) ④ 요점
   CSS contract (src/styles/scenes/revenue.css):
     .card.htable > .ttitle, .tgrid > .perframe, .th, .tname, .tc(.v, small)  (+ .hl row, .per column)
     .card.quote > .qmark .qtext .qby .qturn
     .card.graph > .gtitle .gsub svg.gsvg (left 24, top 92, 500×430) */
Scenes.register('revenue', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s || ''), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);

    /* ---------- 1. table ---------- */
    const PC = B.perCol + 1, PER = B.perCol - 1;     /* perCol indexes cols → grid column PC (1 = name), cells[PER] */
    const cell = (cls, html, r, c) => `<div class="${cls}" style="grid-row:${r};grid-column:${c}">${html}</div>`;
    let g = `<div class="perframe" style="grid-row:1/5;grid-column:${PC}"></div>`;
    g += B.cols.map((h, c) => cell('th' + (c === B.perCol ? ' per' : ''), T(h), 1, c + 1)).join('');
    B.rows.forEach((row, i) => {
      const r = i + 2, hl = row.hl ? ' hl' : '';
      g += cell('tname' + hl, `<b>${T(row.name)}</b>${row.sub ? `<small>${T(row.sub)}</small>` : ''}`, r, 1);
      row.cells.forEach(([v, s], j) => {
        g += cell('tc' + hl + (j === PER ? ' per' : ''), `<b class="v">${T(v)}</b>${s ? `<small>${T(s)}</small>` : ''}`, r, j + 2);
      });
    });
    const table = box('card htable', `<div class="ttitle">${T(B.tableTitle)}</div><div class="tgrid">${g}</div>`, 80, 170, 860, 320);
    table.dataset.m = 'table';
    const q$ = s => [...table.querySelectorAll(s)];
    const ttitle = table.querySelector('.ttitle'), perframe = table.querySelector('.perframe');
    const head = q$('.th'), rowEls = B.rows.map((_, i) => q$(`[style*="grid-row:${i + 2};"]`));
    const perVals = q$('.tc.per .v');

    /* ---------- 2. quote ---------- */
    const Q = B.quote;
    const quote = box('card quote', `<div class="qmark">“</div><div class="qtext">${T(Q.text)}</div><div class="qby">${T(Q.by)}</div><div class="qturn">${T(Q.turn)}</div>`, 80, 510, 860, 200);
    quote.dataset.m = 'quote';
    const qturn = quote.querySelector('.qturn');

    /* ---------- 3. graph (SVG, 500×430 at card (24, 92)) ---------- */
    const G = B.graph;
    const GX = 970, GY = 170, SX = 24, SY = 92;       /* card origin + svg offset in the card */
    const OX = 60, OY = 380, A = 400, Bv = 320;       /* origin + quarter-ellipse radii */
    const rad = d => d * Math.PI / 180;
    const P = (deg, k = 1) => [OX + A * k * Math.cos(rad(deg)), OY - Bv * k * Math.sin(rad(deg))];
    const f1 = n => n.toFixed(1);
    /* sampled arc path from d0 to d1 (degrees) at radius factor k; returns [d, length] */
    const arc = (d0, d1, k, n = 64) => {
      let d = '', L = 0, prev = null;
      for (let i = 0; i <= n; i++) {
        const p = P(d0 + (d1 - d0) * i / n, k);
        d += (i ? 'L' : 'M') + f1(p[0]) + ' ' + f1(p[1]);
        if (prev) L += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
        prev = p;
      }
      return [d, Math.ceil(L) + 2];
    };
    const [curveD, curveL] = arc(90, 0, 1);
    const [dockD, dockL] = arc(12, 30, 1.09, 24);
    const pOpt = P(50), pHF = P(5), pMid = P(50, 1.1), pEnd = P(0), pDk = P(30, 1.09), pDl = P(14);
    /* arrowhead at the Docker arc's end, pointing along increasing θ */
    const tdx = -A * Math.sin(rad(30)), tdy = -Bv * Math.cos(rad(30)), tn = Math.hypot(tdx, tdy);
    const ux = tdx / tn, uy = tdy / tn, AH = 9;
    const dkHead = [[pDk[0] + ux * AH, pDk[1] + uy * AH], [pDk[0] - uy * AH * .6, pDk[1] + ux * AH * .6], [pDk[0] + uy * AH * .6, pDk[1] - ux * AH * .6]]
      .map(p => p.map(f1).join(',')).join(' ');
    const hfH = OY - pHF[1], hfW = pHF[0] - OX;
    const ital = 'font-style="italic" fill="#d6d6dc" font-size="15"';
    const svg = `<svg class="gsvg" viewBox="0 0 500 430" width="500" height="430" style="position:absolute;left:${SX}px;top:${SY}px;overflow:visible">
  <g class="axes" stroke="#e8e8ee" stroke-width="1.6" fill="#e8e8ee">
    <line class="ay" x1="${OX}" y1="${OY}" x2="${OX}" y2="40"/>
    <line class="ax" x1="${OX}" y1="${OY}" x2="480" y2="${OY}"/>
    <polygon class="ayh" stroke="none" points="${OX},32 ${OX - 5},44 ${OX + 5},44"/>
    <polygon class="axh" stroke="none" points="488,${OY} 476,${OY - 5} 476,${OY + 5}"/>
  </g>
  <text class="ylab" x="${OX - 12}" y="220" text-anchor="end" fill="#bdbdc6" font-size="15">${T(G.yAxis)}</text>
  <text class="xlab" x="${OX + 10}" y="${OY + 30}" text-anchor="start" fill="#bdbdc6" font-size="15">${T(G.xAxis)}</text>
  <rect class="opt" x="${OX}" y="${f1(pOpt[1])}" width="${f1(pOpt[0] - OX)}" height="${f1(OY - pOpt[1])}" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.25)" stroke-width="1"/>
  <text class="optlab" x="${f1((OX + pOpt[0]) / 2)}" y="${f1((pOpt[1] + pHF[1]) / 2)}" text-anchor="middle" dominant-baseline="middle" fill="#e6e6ea" font-size="15">${T(G.optimum)}</text>
  <path class="curve" d="${curveD}" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="${curveL}" stroke-dashoffset="${curveL}"/>
  <text class="ltop" x="${OX + 14}" y="56" text-anchor="start" ${ital}>${T(G.top)}</text>
  <text class="lmid" x="${f1(pMid[0])}" y="${f1(pMid[1])}" text-anchor="start" ${ital}>${T(G.mid)}</text>
  <text class="lend" x="${f1(pEnd[0] + 20)}" y="${OY + 30}" text-anchor="end" ${ital}>${T(G.end)}</text>
  <rect class="hfbar" x="${OX}" y="${f1(pHF[1])}" width="${f1(hfW)}" height="${f1(hfH)}" fill="#FFD21E"/>
  <text class="hflab" x="${OX + 8}" y="${f1(pHF[1] + hfH / 2)}" dominant-baseline="middle" text-anchor="start" fill="#111" font-size="14" font-weight="700">${T(G.hf)}</text>
  <circle class="ringglow" cx="${f1(pHF[0])}" cy="${f1(pHF[1])}" r="20" fill="#FFD21E" opacity=".22"/>
  <circle class="ring" cx="${f1(pHF[0])}" cy="${f1(pHF[1])}" r="9" fill="#FFD21E" stroke="#fff" stroke-width="2"/>
  <path class="dock" d="${dockD}" fill="none" stroke="#8E8E96" stroke-width="2" stroke-dasharray="${dockL}" stroke-dashoffset="${dockL}"/>
  <polygon class="dockh" points="${dkHead}" fill="#8E8E96"/>
  <text class="docklab" x="${f1(pDl[0] - 10)}" y="${f1(pDl[1] + 16)}" text-anchor="end" fill="#8E8E96" font-size="14">${T(G.docker)}</text>
</svg>`;
    const graph = box('card graph', `<div class="gtitle">${T(G.title)}</div><div class="gsub">${T(G.sub)}</div>${svg}`, GX, GY, 550, 540);
    graph.dataset.m = 'graph';
    const s$ = c => graph.querySelector(c);
    const gtitle = s$('.gtitle'), gsub = s$('.gsub');

    /* HF star = top-right corner of the HF bar, in stage coords */
    const HX = GX + SX + pHF[0], HY = GY + SY + pHF[1];   /* ≈ (1452.5, 614.1) */

    /* ---------- timeline ---------- */
    const tl = gsap.timeline({ paused: true });
    /* step labels are markers only (rule 2: the engine never stops on them) */
    /* 2026-12-12 user request: the quote card and the graph wait for a click (stop 'more' after the table).
       LAG pushes everything after the table back so the stop falls cleanly between ① and ②. */
    const LAG = .3;
    tl.addLabel('step1', 0); tl.addLabel('more', 1.55); tl.addLabel('step2', LAG + 1.3); tl.addLabel('step3', LAG + 1.5); tl.addLabel('step4', LAG + 4.2);

    /* ① table */
    Kit.rise(tl, table, 0, { d: .5 });
    Kit.rise(tl, ttitle, .05, { d: .45, y: 8 });
    Kit.rise(tl, head, .2, { d: .4, y: 8 });
    rowEls.forEach((els, i) => Kit.rise(tl, els, .35 + i * .15, { d: .45, y: 12 }));
    tl.fromTo(perframe, { autoAlpha: 0, scale: .96 }, { autoAlpha: 1, scale: 1, duration: .4, ease: 'power2.out' }, .9);
    tl.fromTo(perVals, { scale: .6 }, { scale: 1, duration: .45, ease: 'back.out(2.4)', stagger: .08 }, .95);

    /* ② quote */
    Kit.rise(tl, quote, LAG + 1.3, { d: .55 });
    Kit.rise(tl, qturn, LAG + 1.8, { d: .5, y: 10 });

    /* ③ graph */
    Kit.rise(tl, graph, LAG + 1.5, { d: .55 });
    Kit.rise(tl, [gtitle, gsub], LAG + 1.6, { d: .45, y: 8, stagger: .08 });
    tl.fromTo(s$('.ay'), { attr: { y2: OY } }, { attr: { y2: 40 }, duration: .4, ease: 'power2.out' }, LAG + 1.8);
    tl.fromTo(s$('.ax'), { attr: { x2: OX } }, { attr: { x2: 480 }, duration: .4, ease: 'power2.out' }, LAG + 1.8);
    tl.fromTo([s$('.ayh'), s$('.axh'), s$('.ylab'), s$('.xlab')], { autoAlpha: 0 }, { autoAlpha: 1, duration: .3 }, LAG + 2.1);
    tl.fromTo(s$('.curve'), { attr: { 'stroke-dashoffset': curveL } }, { attr: { 'stroke-dashoffset': 0 }, duration: .8, ease: 'power1.inOut' }, LAG + 2.0);
    tl.fromTo(s$('.ltop'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .3 }, LAG + 2.0);
    tl.fromTo(s$('.lmid'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .3 }, LAG + 2.35);
    tl.fromTo(s$('.lend'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .3 }, LAG + 2.65);
    tl.fromTo([s$('.opt'), s$('.optlab')], { autoAlpha: 0 }, { autoAlpha: 1, duration: .4 }, LAG + 2.8);
    tl.fromTo(s$('.hfbar'), { attr: { width: 0 } }, { attr: { width: +f1(hfW) }, duration: .6, ease: 'power2.out' }, LAG + 3.1);
    tl.fromTo(s$('.hflab'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .3 }, LAG + 3.5);
    /* HF dot (.ring + .ringglow) is static: visible from ready, sits over the canvas hero actor */
    tl.fromTo(s$('.dock'), { attr: { 'stroke-dashoffset': dockL } }, { attr: { 'stroke-dashoffset': 0 }, duration: .6, ease: 'power1.inOut' }, LAG + 3.7);
    tl.fromTo(s$('.dockh'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .15 }, LAG + 4.25);
    tl.fromTo(s$('.docklab'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .35 }, LAG + 3.95);

    /* ④ takeaway */
    if (F.takeaway) Kit.rise(tl, F.takeaway, LAG + 4.2, { d: .6 });

    return { tl, stops: ['more'], els: { ...F, table, quote, graph },
      draw(g) { Cosmos.hero(g, HX, HY, 10, { n: 220, bright: .9 }); } };
  },
});
