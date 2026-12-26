/* ZOE_COMMON_NAV_V1_3_UNIFIED */
(function () {
  if (window.__ZOE_COMMON_NAV_V1_3_UNIFIED__) return;
  window.__ZOE_COMMON_NAV_V1_3_UNIFIED__ = true;

  var path = (location.pathname || '').toLowerCase();
  var isLocal = /^(127\.0\.0\.1|localhost)$/i.test(location.hostname || '');
  var isPlannerRepo = /\/zoe-planner-pro(\/|$)/.test(path);

  var baseCarnet = isLocal ? 'http://127.0.0.1:8888/' : 'https://luckystar26-zoe.github.io/carnet-zoe/';
  var basePlanner = isLocal ? 'http://127.0.0.1:8888/zoe-planner-pro/' : 'https://luckystar26-zoe.github.io/zoe-planner-pro/';

  var ITEMS = [
    { label: 'Carnet Zoé',   href: baseCarnet + 'carnet.html',    match: /carnet\.html/ },
    { label: 'Planner Pro',  href: basePlanner,                   match: /zoe-planner-pro|02_pwa_zoe_planner_pro/ },
    { label: 'Widgets',      href: baseCarnet + 'widgets.html',   match: /widgets\.html/ },
    { label: 'Multitool',    href: baseCarnet + 'multitool.html', match: /multitool\.html/ },
    { label: 'Éditeur',      href: baseCarnet + 'editeur.html',   match: /editeur\.html/ }
  ];

  function tagBodyPage() {
    if (!document.body) return;
    if (/widgets\.html/.test(path)) document.body.dataset.page = 'widgets';
    else if (/multitool\.html/.test(path)) document.body.dataset.page = 'multitool';
    else if (/editeur\.html/.test(path)) document.body.dataset.page = 'editeur';
    else if (isPlannerRepo) document.body.dataset.page = 'planner';
    else document.body.dataset.page = 'carnet';
  }

  function buildBar() {
    tagBodyPage();
    var existing = document.getElementById('zoe-common-nav');
    if (existing) existing.remove();

    var nav = document.createElement('nav');
    nav.id = 'zoe-common-nav';
    nav.setAttribute('aria-label', 'Navigation commune Zoé');

    ITEMS.forEach(function (it) {
      var a = document.createElement('a');
      a.href = it.href;
      a.textContent = it.label;
      var active = it.match.test(path) || (!isPlannerRepo && it.label === 'Carnet Zoé' && path === '/');
      if (active) {
        a.className = 'is-active';
        a.setAttribute('aria-current', 'page');
      }
      nav.appendChild(a);
    });

    var anchor = document.querySelector('header, .topbar, .zoe-topbar, main, .wrap') || document.body;
    if (anchor && anchor.parentNode && anchor !== document.body) {
      anchor.parentNode.insertBefore(nav, anchor);
    } else if (document.body) {
      document.body.prepend(nav);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildBar, { once: true });
  } else {
    buildBar();
  }
})();
