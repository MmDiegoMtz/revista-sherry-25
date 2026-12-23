// Aparición suave de cada elemento al entrar en pantalla.
// Si este archivo no carga, la página se ve completa y sin animaciones.
(() => {
  if (!('IntersectionObserver' in window)) return;

  const elementos = document.querySelectorAll([
    '.s > :not(.toc, dl, .duo)',
    '.toc li',
    '.s dl > *',
    '.duo > *',
    '.music > *'
  ].join(','));

  const observador = new IntersectionObserver(entradas => {
    entradas
      .filter(e => e.isIntersecting)
      .forEach((e, i) => {
        // Los que entran juntos aparecen uno tras otro
        e.target.style.setProperty('--d', `${Math.min(i, 6) * 0.11}s`);
        e.target.classList.add('ver');
        observador.unobserve(e.target); // se anima una sola vez
      });
  }, { rootMargin: '0px 0px -8% 0px' });

  elementos.forEach(el => {
    el.classList.add('rev');
    observador.observe(el);
  });
})();
