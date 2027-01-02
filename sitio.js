// Farolito Games: idioma (español / inglés) y visor de capturas.
(() => {
  const html = document.documentElement;
  let guardado = null;
  try { guardado = localStorage.getItem('farolito-idioma'); } catch { /* sin almacenamiento */ }
  const pedido = new URLSearchParams(location.search).get('lang');
  const inicial = pedido === 'en' || pedido === 'es' ? pedido
    : guardado || ((navigator.languages || [navigator.language]).some((l) => /^es\b/i.test(l || '')) ? 'es' : 'en');
  const poner = (l) => {
    html.dataset.l = l;
    html.lang = l;
    const t = document.querySelector(`meta[name="titulo-${l}"]`);
    if (t) document.title = t.content;
    document.querySelectorAll('.idioma').forEach((b) => {
      b.textContent = l === 'es' ? 'English' : 'Español';
      b.setAttribute('aria-label', l === 'es' ? 'Switch to English' : 'Cambiar a español');
    });
    document.querySelectorAll('video').forEach((v) => { if (!v.closest(`.${l}`) && !v.paused) v.pause(); });
  };
  poner(inicial);
  document.addEventListener('DOMContentLoaded', () => {
    poner(html.dataset.l);
    document.querySelectorAll('.idioma').forEach((b) => b.addEventListener('click', () => {
      const l = html.dataset.l === 'es' ? 'en' : 'es';
      try { localStorage.setItem('farolito-idioma', l); } catch { /* nada */ }
      poner(l);
    }));

    // Visor: cada captura abre la versión grande; con las flechas se pasa a la siguiente.
    const visor = document.querySelector('dialog.visor');
    if (!visor) return;
    const img = visor.querySelector('img');
    let lista = [], i = 0;
    const mostrar = () => { const b = lista[i]; img.src = b.dataset.grande; img.alt = b.querySelector('img').alt; };
    document.querySelectorAll('.galeria').forEach((g) => g.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      lista = [...g.querySelectorAll('button')];
      i = lista.indexOf(b);
      mostrar();
      visor.showModal();
    }));
    const mover = (d) => { i = (i + d + lista.length) % lista.length; mostrar(); };
    visor.querySelector('.ant').addEventListener('click', () => mover(-1));
    visor.querySelector('.sig').addEventListener('click', () => mover(1));
    visor.querySelector('.cerrar').addEventListener('click', () => visor.close());
    visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); });
    visor.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') mover(-1); if (e.key === 'ArrowRight') mover(1); });
  });
})();
