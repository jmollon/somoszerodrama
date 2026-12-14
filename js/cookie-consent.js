/*
 * Zero Drama · aviso de cookies y medición de audiencia
 * - Cloudflare Web Analytics solo se carga si la persona visitante lo acepta.
 * - La decisión se guarda en el almacenamiento local del navegador (clave zd_consent).
 * - El idioma sigue al de la página (atributo lang de <html>).
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'zd_consent';
  var CF_TOKEN = 'adf18b5adb354702951862178f5ccc12';
  var CF_SRC = 'https://static.cloudflareinsights.com/beacon.min.js';

  var TEXTS = {
    es: {
      eyebrow: 'Cookies',
      title: 'Cookies, solo las del menú.',
      body: 'Las de rastreo no entran en esta cocina, igual que el gluten. Si nos dejas, solo contamos visitas de forma anónima (Cloudflare Web Analytics). Sin perfiles, sin anuncios, sin drama.',
      more: 'Política de Privacidad',
      accept: 'Aceptar',
      reject: 'Rechazar',
      settings: 'Preferencias de cookies',
      label: 'Aviso de cookies'
    },
    ca: {
      eyebrow: 'Galetes',
      title: 'Galetes, només les de la carta.',
      body: 'Les de rastreig no entren en aquesta cuina, igual que el gluten. Si ens ho permets, només comptem visites de forma anònima (Cloudflare Web Analytics). Sense perfils, sense anuncis, sense drama.',
      more: 'Política de Privacitat',
      accept: 'Acceptar',
      reject: 'Rebutjar',
      settings: 'Preferències de galetes',
      label: 'Avís de galetes'
    },
    en: {
      eyebrow: 'Cookies',
      title: 'Cookies? Only the ones on the menu.',
      body: 'Tracking cookies stay out of this kitchen, just like gluten. If you let us, we only count visits anonymously (Cloudflare Web Analytics). No profiles, no ads, no drama.',
      more: 'Privacy Policy',
      accept: 'Accept',
      reject: 'Decline',
      settings: 'Cookie preferences',
      label: 'Cookie notice'
    }
  };

  var CSS = '' +
    '.zd-consent{position:fixed;left:1.25rem;bottom:1.25rem;z-index:9999;width:calc(100% - 2.5rem);max-width:26.5rem;' +
    'background:#1A1817;color:#F4EBD9;border:1px solid rgba(244,235,217,.16);border-radius:14px;padding:1.5rem 1.5rem 1.35rem;' +
    'box-shadow:0 18px 50px rgba(0,0,0,.45);font-family:"Inter",-apple-system,sans-serif;' +
    'opacity:0;transform:translateY(18px);visibility:hidden;transition:opacity .45s ease,transform .45s ease,visibility 0s linear .45s}' +
    '.zd-consent.is-open{opacity:1;transform:none;visibility:visible;transition:opacity .45s ease,transform .45s ease}' +
    '.zd-consent::before{content:"";position:absolute;left:1.5rem;right:1.5rem;top:0;height:2px;background:#C85A32;border-radius:0 0 2px 2px}' +
    '.zd-consent__stamp{position:absolute;right:1.1rem;top:1.1rem;width:46px;height:46px;opacity:.92;pointer-events:none}' +
    '.zd-consent__eyebrow{display:block;margin:0 0 .55rem;font-family:"Montserrat",-apple-system,sans-serif;font-weight:700;font-size:.66rem;letter-spacing:.24em;text-transform:uppercase;color:#C85A32}' +
    '.zd-consent__title{margin:0 3.4rem .6rem 0;font-family:"Prata",Georgia,serif;font-weight:400;font-size:1.3rem;line-height:1.25;color:#F4EBD9}' +
    '.zd-consent__body{margin:0 0 1.15rem;font-size:.84rem;line-height:1.6;color:rgba(244,235,217,.82)}' +
    '.zd-consent__body a{color:#F4EBD9;text-decoration:underline;text-decoration-color:#C85A32;text-underline-offset:3px}' +
    '.zd-consent__body a:hover{color:#C85A32}' +
    '.zd-consent__actions{display:flex;gap:.65rem}' +
    '.zd-consent__btn{flex:1 1 0;padding:.8rem 1rem;border:0;border-radius:8px;cursor:pointer;font-family:"Montserrat",-apple-system,sans-serif;font-weight:800;font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;transition:transform .2s ease,opacity .2s ease}' +
    '.zd-consent__btn:hover{opacity:.92;transform:translateY(-2px)}' +
    '.zd-consent__btn:focus-visible{outline:2px solid #F4EBD9;outline-offset:2px}' +
    '.zd-consent__btn--accept{background:#C85A32;color:#F4EBD9}' +
    '.zd-consent__btn--reject{background:#F4EBD9;color:#1A1817}' +
    '@media (max-width:560px){.zd-consent{left:.75rem;right:.75rem;bottom:.75rem;width:auto;max-width:none;padding:1.35rem 1.25rem 1.2rem}.zd-consent__title{font-size:1.18rem}}' +
    '@media (prefers-reduced-motion:reduce){.zd-consent,.zd-consent.is-open{transition:none;transform:none}.zd-consent__btn:hover{transform:none}}';

  var banner = null;
  var analyticsLoaded = false;

  function readChoice() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function saveChoice(value) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* sin almacenamiento: se pedirá de nuevo */ }
  }

  function currentLang() {
    var l = (document.documentElement.lang || 'es').toLowerCase().slice(0, 2);
    return TEXTS[l] ? l : 'es';
  }

  function loadAnalytics() {
    if (analyticsLoaded) { return; }
    analyticsLoaded = true;
    var s = document.createElement('script');
    s.defer = true;
    s.src = CF_SRC;
    s.setAttribute('data-cf-beacon', '{"token": "' + CF_TOKEN + '"}');
    document.head.appendChild(s);
  }

  function privacyHref() {
    return 'privacidad.html';
  }

  function render() {
    var t = TEXTS[currentLang()];
    if (banner) {
      banner.setAttribute('aria-label', t.label);
      banner.querySelector('.zd-consent__eyebrow').textContent = t.eyebrow;
      banner.querySelector('.zd-consent__title').textContent = t.title;
      banner.querySelector('.zd-consent__body-text').textContent = t.body + ' ';
      banner.querySelector('.zd-consent__more').textContent = t.more;
      banner.querySelector('.zd-consent__btn--accept').textContent = t.accept;
      banner.querySelector('.zd-consent__btn--reject').textContent = t.reject;
    }
    var links = document.querySelectorAll('[data-cookie-settings]');
    for (var i = 0; i < links.length; i++) { links[i].textContent = t.settings; }
  }

  function open() {
    if (!banner) { return; }
    banner.classList.add('is-open');
  }

  function close() {
    if (!banner) { return; }
    banner.classList.remove('is-open');
  }

  function decide(value) {
    var wasGranted = readChoice() === 'granted';
    saveChoice(value);
    close();
    if (value === 'granted') {
      loadAnalytics();
    } else if (wasGranted && analyticsLoaded) {
      // Si ya se había cargado en esta página, se recarga para que deje de ejecutarse.
      window.location.reload();
    }
  }

  function build() {
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    banner = document.createElement('div');
    banner.className = 'zd-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.innerHTML =
      '<img class="zd-consent__stamp" src="sello-zero-drama-Oat-Cream-256px.png" alt="" width="46" height="46">' +
      '<span class="zd-consent__eyebrow"></span>' +
      '<p class="zd-consent__title"></p>' +
      '<p class="zd-consent__body"><span class="zd-consent__body-text"></span><a class="zd-consent__more" href="' + privacyHref() + '"></a></p>' +
      '<div class="zd-consent__actions">' +
        '<button type="button" class="zd-consent__btn zd-consent__btn--reject"></button>' +
        '<button type="button" class="zd-consent__btn zd-consent__btn--accept"></button>' +
      '</div>';
    document.body.appendChild(banner);

    banner.querySelector('.zd-consent__btn--accept').addEventListener('click', function () { decide('granted'); });
    banner.querySelector('.zd-consent__btn--reject').addEventListener('click', function () { decide('denied'); });
  }

  function init() {
    build();
    render();

    // Sigue el idioma de la página cuando la persona lo cambia.
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    var links = document.querySelectorAll('[data-cookie-settings]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (ev) { ev.preventDefault(); open(); });
    }

    var choice = readChoice();
    if (choice === 'granted') {
      loadAnalytics();
    } else if (choice !== 'denied') {
      // Pequeña pausa para que el aviso entre con la página ya pintada.
      window.setTimeout(open, 700);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
