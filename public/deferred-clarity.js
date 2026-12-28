// Preserve queued Clarity calls, but keep recording code off the first render.
(() => {
  let started = false;
  function start() {
    if (started) return;
    started = true;
    window.removeEventListener('pointerdown', start);
    window.removeEventListener('keydown', start);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.clarity.ms/tag/xbrila65yw';
    document.head.appendChild(script);
  }
  function afterLoad() {
    window.setTimeout(() => {
      if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(start, { timeout: 2000 });
      else start();
    }, 1200);
  }
  window.addEventListener('pointerdown', start, { once: true, passive: true });
  window.addEventListener('keydown', start, { once: true });
  if (document.readyState === 'complete') afterLoad();
  else window.addEventListener('load', afterLoad, { once: true });
})();
