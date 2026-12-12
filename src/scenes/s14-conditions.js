/* Slide 14 · 결론 — 중립을 지키는 세 가지 구조(우리 조 제언). 수미상관: 1장(콜드 오픈)의 점화와 4장의 궤도를 다시 부른다.
   One click (≈ 6.6 s):
     0.00–1.30  늘어난 별(11장의 조석)이 흩어진 입자를 다시 끌어당김 — 꼬리가 거꾸로 빨려 듦
     1.30–1.65  압축: 작아지고 떨리며 밝아짐
     1.65       재점화: 섬광 · 충격파 링 2개 · 빛줄기 · 분출 입자 · 별이 원형으로
     2.00–3.40  구조 1·2·3: 고리 하나 + 카드 하나씩(카드는 노란 빛으로 점등), 고리 위로 불꽃이 돈다
     3.30–5.00  NVIDIA 행성이 물러나고, 4장의 8개 회사가 같은 크기·같은 간격으로 궤도에 돌아온다(NVIDIA도 그중 하나) + 궤도 아래 한 줄
     4.60–6.60  Q1~Q3 답이 튀어 오르고, 마지막 줄이 빛으로 훑어진다
   All of it is a function of the timeline; only twinkle/orbit/ray rotation use the ambient clock A. */
Scenes.register('conditions', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    /* 2026-12-12 사용자 요청: 처음엔 카드 3장(번호·제목)만, 카드를 클릭하면 요점이 펼쳐진다(다시 클릭하면 접힘).
       카드 클릭은 data-click이라 다음 장으로 넘어가지 않는다. 접힌 카드는 펼친 자리(450–656)의 가운데에 놓인다. */
    const CY = 450, H1 = 206, H0 = 112, CY0 = CY + (H1 - H0) / 2;
    const cards = B.cards.map(([n, t, d, s], i) => box('card ccard',
      `<i class="pm"></i><div class="n">${T(n)}</div><div class="t">${T(t)}</div>`
      + `<div class="more"><ul>${d.map(x => `<li>${T(x)}</li>`).join('')}</ul>${s ? `<div class="s">${T(s)}</div>` : ''}</div>`, 80 + i * 488, CY0, 464, H0));
    cards.forEach(c => {
      const more = c.querySelector('.more'), lis = more.querySelectorAll('li, .s');
      c.dataset.click = '1';
      c.addEventListener('click', () => {
        const open = c.classList.toggle('open');
        gsap.to(c, { top: open ? CY : CY0, height: open ? H1 : H0, duration: .4, ease: 'power2.out', overwrite: 'auto' });
        if (open) {
          gsap.set(more, { autoAlpha: 1 });
          gsap.fromTo(lis, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .4, ease: 'power2.out', stagger: .1, delay: .15, overwrite: 'auto' });
        } else gsap.to(more, { autoAlpha: 0, duration: .15, overwrite: 'auto' });
      });
    });
    const oline = box('oline', T(B.orbitLine), 0, 400, 1600);
    const ans = box('ans', T(B.answers), 0, 684, 1600), last = box('lastline', `<span>${T(B.last)}</span>`, 0, 730, 1600);
    const qs = [...ans.querySelectorAll('b')], shine = last.querySelector('span');
    const names = (B.orbiters || []).map(T);

    const SX = 800, SY = 236, IGN = 1.65, R = Cosmos.rng(1414);
    /* debris of the stretched star (ready) → pulled back in */
    const DEB = []; for (let i = 0; i < 900; i++) { const u = R(); DEB.push([i % 2 ? 1 : -1, u, R() + R() - 1, R() * 6.28, 1.2 + R() * 1.8, R() * .35]); }
    /* ejecta of the re-ignition */
    const EJ = []; for (let i = 0; i < 520; i++) EJ.push([R() * 6.283, 160 + R() * 620, 1.2 + R() * 2.2, R()]);
    const RAYS = []; for (let i = 0; i < 16; i++) RAYS.push([i / 16 * 6.283 + R() * .2, .45 + R() * .55, 2 + R() * 4]);

    const st = { g: 0, sx: 2.3, sy: .76, R: 30, b: .85, c: 0, ig: 0, on: 0, ray: 0, r0: 0, r1: 0, r2: 0, px: 1840, m: 0 };
    const tl = gsap.timeline({ paused: true }); Kit.stepper(tl)();
    /* ① gather */
    tl.to(st, { g: 1, duration: 1.3, ease: 'power2.in' }, 0)
      .to(st, { sx: 1.25, sy: .92, duration: 1.3, ease: 'power1.inOut' }, 0)
    /* ② compress */
      .to(st, { R: 19, sx: 1, sy: 1, b: 1.9, duration: .35, ease: 'power2.in' }, 1.3)
      .to(st, { c: 1, duration: .35, ease: 'none' }, 1.3)
    /* ③ ignite */
      .set(st, { c: 0, on: 1 }, IGN)
      .to(st, { ig: 4, duration: 4, ease: 'none' }, IGN)
      .to(st, { R: 40, b: 1.6, duration: .22, ease: 'power3.out' }, IGN)
      .to(st, { R: 32, b: 1.3, duration: .9, ease: 'power2.inOut' }, IGN + .22)
      .to(st, { ray: 1, duration: .25, ease: 'power2.out' }, IGN)
      .to(st, { ray: .35, duration: 1.4, ease: 'power2.out' }, IGN + .3)
      .to(st, { px: 1930, duration: .8, ease: 'power3.out' }, IGN);
    /* ④ three conditions */
    cards.forEach((c, i) => {
      const t = 2 + i * .45;
      tl.to(st, { ['r' + i]: 1, duration: .8, ease: 'power2.inOut' }, t);
      Kit.rise(tl, c, t + .15, { d: .55, y: 22 });
      tl.fromTo(c, { boxShadow: '0 0 0px 0px rgba(255,210,30,0)' }, { boxShadow: '0 0 46px 8px rgba(255,210,30,.5)', duration: .3, ease: 'power2.out' }, t + .35)
        .to(c, { boxShadow: '0 0 18px 0px rgba(255,210,30,.16)', duration: .9, ease: 'power2.inOut' }, t + .65);
    });
    /* ⑤ the planet steps back, the eight return to one orbit */
    tl.to(st, { px: 2350, duration: 1.1, ease: 'power2.in' }, 3.3)
      .to(st, { m: 1, duration: 1.7, ease: 'none' }, 3.3);
    Kit.rise(tl, oline, 4.1, { d: .6, y: 10 });
    /* ⑥ answers + last line */
    Kit.rise(tl, ans, 4.6, { d: .5 });
    tl.fromTo(qs, { scale: 0, display: 'inline-block' }, { scale: 1, duration: .45, ease: 'back.out(3)', stagger: .15 }, 4.7);
    Kit.rise(tl, last, 5.2, { d: .6, y: 18 });
    tl.fromTo(shine, { backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0', duration: 1.2, ease: 'power1.inOut' }, 5.4)
      .fromTo(last, { scale: 1 }, { scale: 1.04, duration: .25, ease: 'power2.out', yoyo: true, repeat: 1 }, 5.9);

    const SP = Cosmos.sprite(255, 210, 30), SW = Cosmos.sprite(255, 245, 220);
    const ORX = 640, ORY = 116;
    return { tl, els: { ...F, cards, oline, ans, last },
      draw(g, A) {
        const ig = st.ig;
        /* the NVIDIA planet: pushed by the shock wave, then steps back off-screen */
        Cosmos.planetA(g, 'nv', st.px, 250, 300, { lx: SX, ly: SY });

        g.globalCompositeOperation = 'lighter';
        /* debris: stretched tails (ready) pulled back into the star */
        if (st.g < 1) for (const [side, u, off, ph, s, d] of DEB) {
          const q = Math.max(0, Math.min(1, (st.g * 1.35 - d) / (1 - .35 + .001))), e = q * q * (3 - 2 * q);
          const bx = SX + side * (70 + 640 * Math.pow(u, 1.3)) + side * 8 * Math.sin(A * .7 + ph), by = SY + off * (8 + 34 * u);
          const sw = (1 - e) * .6 * side;                                   /* a small swirl as they fall in */
          const x = bx + (SX - bx) * e, y = by + (SY - by) * e + Math.sin(e * 3.14) * 40 * sw;
          Cosmos.dot(g, SP, x, y, s * 2.2 * (1 - .5 * e), .7 * (1 - Math.pow(e, 4)) * (.6 + .4 * Math.sin(A * 2 + ph)));
        }
        /* compression glow */
        if (st.c > 0) Cosmos.glow(g, SX, SY, 160 - 90 * st.c, .35 * st.c, '255,240,200');
        if (st.on) {
          /* flash */
          const fl = Math.exp(-ig * 6) * .55;
          if (fl > .003) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = fl; g.fillStyle = 'rgb(255,246,220)'; g.fillRect(0, 0, 1600, 900); g.globalAlpha = 1; }
          Cosmos.glow(g, SX, SY, 520, .5 * Math.exp(-ig * 2.2));
          /* two shock rings */
          for (const [d0, w] of [[0, 3], [.16, 1.6]]) {
            const t = ig - d0; if (t <= 0 || t > 1.3) continue;
            const r = 30 + 1100 * (1 - Math.exp(-t * 2.6)), a = (1 - t / 1.3);
            g.globalCompositeOperation = 'lighter'; g.strokeStyle = `rgba(255,220,120,${.7 * a})`; g.lineWidth = w * (1 + 2 * a);
            g.beginPath(); g.ellipse(SX, SY, r, r * .62, 0, 0, 6.283); g.stroke();
          }
          /* ejecta */
          if (ig < 3) for (const [an, v, s, k] of EJ) {
            const d = 26 + v * .42 * (1 - Math.exp(-ig * 2.4));
            Cosmos.dot(g, k < .25 ? SW : SP, SX + Math.cos(an) * d, SY + Math.sin(an) * d * .7, s * 2.2, .9 * Math.exp(-ig * 1.5) * (.5 + .5 * k));
          }
        }
        /* light rays (stay faintly, slowly turning) */
        if (st.ray > 0) {
          g.globalCompositeOperation = 'lighter';
          for (const [an0, l, w] of RAYS) {
            const an = an0 + A * .04, L = 120 + 520 * l * st.ray;
            const gr = g.createLinearGradient(SX, SY, SX + Math.cos(an) * L, SY + Math.sin(an) * L * .7);
            gr.addColorStop(0, `rgba(255,220,110,${.32 * st.ray})`); gr.addColorStop(1, 'rgba(255,210,30,0)');
            g.strokeStyle = gr; g.lineWidth = w; g.beginPath(); g.moveTo(SX, SY); g.lineTo(SX + Math.cos(an) * L, SY + Math.sin(an) * L * .7); g.stroke();
          }
        }
        /* three condition rings, each with a spark running round it */
        g.globalCompositeOperation = 'source-over';
        [150, 216, 282].forEach((rx, i) => {
          const p = st['r' + i]; if (p <= 0) return;
          const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2 * p;
          g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
          g.strokeStyle = `rgba(255,210,30,${[.62, .42, .26][i]})`; g.lineWidth = 1.6;
          g.beginPath(); g.ellipse(SX, SY, rx, rx * .22, -.06, a0, a1); g.stroke();
          const sa = p < 1 ? a1 : a0 + A * (.9 - i * .2) + i * 2.1;               /* drawing head, then a circling spark */
          const cx = Math.cos(sa) * rx, cy = Math.sin(sa) * rx * .22, c = Math.cos(-.06), s = Math.sin(-.06);
          g.globalCompositeOperation = 'lighter';
          Cosmos.dot(g, SW, SX + cx * c - cy * s, SY + cx * s + cy * c, 9, .95);
        });
        /* the eight return to one orbit (slide 4 again) */
        if (st.m > 0) {
          g.globalCompositeOperation = 'source-over';
          g.strokeStyle = `rgba(255,255,255,${.12 * Math.min(1, st.m * 3)})`; g.lineWidth = 1.1;
          g.beginPath(); g.ellipse(SX, SY, ORX, ORY, 0, 0, 6.283); g.stroke();
          const rot = .02 * A;
          names.forEach((name, j) => {
            const u = Math.max(0, Math.min(1, (st.m * 1.7 - j * .12) / .9)); if (u <= 0) return;
            const e = 1 - Math.pow(1 - u, 3), th = -Math.PI / 2 + j * Math.PI / 4 + rot + (1 - e) * 1.3, sc = 1 + (1 - e) * 1.2;
            const x = SX + Math.cos(th) * ORX * sc, y = SY + Math.sin(th) * ORY * sc, nv = j === 0;
            Cosmos.moon(g, x, y, 13, { stroke: nv ? '#76B900' : 'rgba(255,255,255,.8)', lw: nv ? 2.2 : 1.3, alpha: e, halo: nv ? '118,185,0' : '255,210,30' });
            Cosmos.text(g, name, x, y + 26, { size: 13, weight: nv ? 800 : 600, color: nv ? '#76B900' : '#8E8E96', alpha: e, plate: true });
          });
        }
        g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
        /* the HF star: stretched → round, trembling while compressed */
        const tr = st.c * 3.2 * Math.sin(st.c * 90);
        Cosmos.hero(g, SX + tr, SY, st.R, { n: 1300, sx: st.sx, sy: st.sy, bright: st.b, pulse: .06 });
      } };
  },
});
