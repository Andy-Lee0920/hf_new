/* Stage: the 1600×900 logical canvas of the deck, scaled to the window and letterboxed.
   Also hides the mouse cursor after 2 s without movement (presentation, not a video player). */
window.Stage = (() => {
  const W = 1600, H = 900;
  const el = document.getElementById('stage');
  let k = 1;
  function fit() {
    k = Math.min(innerWidth / W, innerHeight / H);
    el.style.transform = `translate(${(innerWidth - W * k) / 2}px, ${(innerHeight - H * k) / 2}px) scale(${k})`;
  }
  addEventListener('resize', fit); fit();

  let idleT;
  const wake = () => { document.body.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(() => document.body.classList.add('idle'), 2000); };
  addEventListener('mousemove', wake); wake();

  const fullscreen = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  return { W, H, el, fit, fullscreen, get scale() { return k; } };
})();
