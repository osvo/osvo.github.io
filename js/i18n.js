/**
 * @file Cambio de idioma.
 * Cada idioma es una página estática con su propia dirección: "/" (español) y
 * "/en/" (inglés). Los textos viven en index.html y en/index.html, no aquí.
 *
 * El botón es un enlace normal y funciona sin JavaScript. Este script solo evita
 * la recarga: trae la otra página y cambia los textos en el sitio, de modo que se
 * conservan la terminal, el fondo y las ventanas abiertas. Si algo falla, navega.
 */
(function() {
  'use strict';

  const root = document.documentElement;
  const toggle = document.getElementById('toggleLanguage');
  if (!toggle) return;

  const pages = new Map(); // dirección → promesa con el documento ya leído

  const loadPage = url => {
    if (!pages.has(url)) {
      const page = fetch(url).then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      }).then(html => new DOMParser().parseFromString(html, 'text/html'));
      page.catch(() => pages.delete(url));
      pages.set(url, page);
    }
    return pages.get(url);
  };

  const remember = language => {
    try {
      localStorage.setItem('site-language', language);
    } catch (error) {
      // El cambio funciona aunque el navegador bloquee localStorage.
    }
  };

  const copyAttributes = (from, to, names) => {
    names.forEach(name => {
      if (from.hasAttribute(name)) to.setAttribute(name, from.getAttribute(name));
    });
  };

  const applyPage = (page, language, url) => {
    // Primero la dirección: los enlaces relativos de la otra página dependen de ella.
    history.replaceState(null, '', url + location.hash);

    root.lang = language;
    root.setAttribute('data-language', language);
    document.title = page.title;
    ['meta[name="description"]', 'link[rel="canonical"]'].forEach(selector => {
      const next = page.querySelector(selector);
      if (next) document.querySelector(selector)?.replaceWith(document.importNode(next, true));
    });

    // Contenido de cada ventana. El índice (sections) es igual en ambos idiomas.
    document.querySelectorAll('.terminal:not(#sections)').forEach(term => {
      const next = page.getElementById(term.id)?.querySelector('.card');
      if (next) term.querySelector('.card')?.replaceWith(document.importNode(next, true));
    });

    // Etiquetas de botones y enlaces fijos.
    ['.dot.red', '.dot.yellow', '.dot.green', '.site-mark', '#togglePalette', '#toggleLanguage'].forEach(selector => {
      const next = page.querySelector(selector);
      if (!next) return;
      document.querySelectorAll(selector).forEach(node => {
        copyAttributes(next, node, ['title', 'aria-label', 'href', 'hreflang', 'data-set-language']);
      });
    });
    ['#toggleLanguage', '.skip-link', '.footer-tech'].forEach(selector => {
      const node = document.querySelector(selector);
      const next = page.querySelector(selector);
      if (node && next) node.textContent = next.textContent;
    });

    document.dispatchEvent(new CustomEvent('site-language-change', { detail: { language } }));
  };

  const switchTo = async (language, url) => {
    if (language === root.lang) return;
    remember(language);
    try {
      applyPage(await loadPage(url), language, url);
    } catch (error) {
      location.href = url + location.hash;
    }
  };

  const linkFrom = event => event.target.closest?.('a[data-set-language]');

  // Se adelanta la descarga cuando el puntero o el teclado llegan al enlace.
  ['pointerover', 'focusin'].forEach(type => {
    document.addEventListener(type, event => {
      const link = linkFrom(event);
      if (link) loadPage(link.href).catch(() => {});
    });
  });

  // Al abrir el enlace en otra pestaña también se recuerda el idioma elegido.
  document.addEventListener('auxclick', event => {
    const link = linkFrom(event);
    if (link) remember(link.dataset.setLanguage);
  });

  document.addEventListener('click', event => {
    const link = linkFrom(event);
    if (!link) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      remember(link.dataset.setLanguage);
      return;
    }
    event.preventDefault();
    switchTo(link.dataset.setLanguage, link.href);
  });

  // Usado por la terminal interactiva (lang es | lang en).
  window.__setLanguage = language => switchTo(language, toggle.href);
})();
