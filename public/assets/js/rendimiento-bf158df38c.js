// Ahorro sin quitar efectos: lo que está fuera de pantalla se detiene y, sin GPU, los dibujos van a 30 fps.
// Fondo de puntos de los dibujos: se dibuja una vez por tamaño y luego se copia tal cual.
const grids = new WeakMap();
window.dotGrid = (ctx, w, h, step) => {
  const { width, height } = ctx.canvas, key = [width, height, step].join();
  let g = grids.get(ctx);
  if (g?.key !== key) {
    const c = document.createElement('canvas'), x = c.getContext('2d');
    c.width = width; c.height = height; c.key = key;
    x.setTransform(ctx.getTransform());
    x.fillStyle = '#cfddf6';
    for (let a = w / 2 % step; a < w; a += step) for (let b = h / 2 % step; b < h; b += step) x.fillRect(a, b, 1, 1);
    grids.set(ctx, g = c);
  }
  ctx.save(); ctx.resetTransform(); ctx.drawImage(g, 0, 0); ctx.restore();
};
(() => {
  const n = navigator;
  if ((n.deviceMemory || 8) <= 4 || (n.hardwareConcurrency || 8) <= 4) document.documentElement.classList.add('equipo-lento');
  addEventListener('load', () => (window.requestIdleCallback || setTimeout)(() => {
    const gl = document.createElement('canvas').getContext('webgl', { failIfMajorPerformanceCaveat: true });
    if (gl) gl.getExtension('WEBGL_lose_context')?.loseContext();
    else window.frameGap = 32;
  }));
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(lista => lista.forEach(({ target: t, isIntersecting }) => {
    // Marcar una sección recalcula todo su contenido: solo si hay algo que detener (#scene consulta la clase).
    if (isIntersecting) t.classList.remove('fuera-de-vista');
    else if (t.querySelector('#scene') || t.getAnimations({ subtree: true }).some(a => a.playState === 'running')) t.classList.add('fuera-de-vista');
  }), { rootMargin: '150px' });
  document.querySelectorAll('main section, main > div, footer').forEach(el => io.observe(el));
})();
