/* Slide 15 · 토론 — 질문 3개(Q3 대안 플랫폼은 2026-12-12 추가)와 A/B 간이 투표(A·B 줄을 클릭하면 +1, 비율 막대가 움직인다. 클릭이 다음 단계로 넘어가지 않는다).
   steps: ① Q1 ② Q2 ③ Q3 ④ Q&A · 감사합니다 */
Scenes.register('discussion', {
  build(root, slide, ctx) {
    const B = slide.body, T = s => ctx.text(s), F = Kit.frame(root, slide, ctx), box = (...a) => Kit.box(root, ...a);
    const votes = B.questions.map(() => [0, 0]);
    const blocks = B.questions.map(([q, text, opts], i) => {
      const b = box('qblock', `<div class="qh"><b>${T(q)}</b><span>${T(text)}</span></div>`
        + opts.map((o, j) => `<div class="opt" data-click="1" data-o="${j}"><b>${'AB'[j]}</b><span>${T(o)}</span><em>0</em></div>`).join('')
        + `<div class="vote"><div class="vbar"><i></i></div><div class="vcount">A 0 · B 0</div></div>`, 80, 150 + i * 178, 1000);
      const fill = b.querySelector('.vbar i'), count = b.querySelector('.vcount'), ems = b.querySelectorAll('.opt em');
      b.querySelectorAll('.opt').forEach(o => o.addEventListener('click', e => {
        e.stopPropagation();
        const v = votes[i]; v[+o.dataset.o]++;
        const n = v[0] + v[1];
        ems[0].textContent = v[0]; ems[1].textContent = v[1]; count.textContent = `A ${v[0]} · B ${v[1]}`;
        gsap.to(fill, { width: (n ? v[0] / n * 100 : 50) + '%', duration: .5, ease: 'power2.out' });
        gsap.fromTo(o, { backgroundColor: 'rgba(255,210,30,.22)' }, { backgroundColor: 'rgba(255,210,30,0)', duration: .6 });
      }));
      return b;
    });
    const thanks = box('thanks', T(B.thanks), 80, 690);
    const tl = gsap.timeline({ paused: true }), step = Kit.stepper(tl);
    blocks.forEach(b => Kit.rise(tl, b, step(), { d: .6 }));
    Kit.rise(tl, thanks, step(), { d: .7 });
    return { tl, els: { ...F, blocks, thanks },
      draw(g, A) { Cosmos.hero(g, 1300, 430, 38, { n: 1500 }); } };
  },
});
