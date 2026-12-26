/* ZOE_COMMON_NAV_V1_1 */
(function () {
  if (window.__ZOE_COMMON_NAV_V1_1__) return;
  window.__ZOE_COMMON_NAV_V1_1__ = true;

  var path = (location.pathname || '').toLowerCase();
  var isLocal = /^(127\.0\.0\.1|localhost)$/i.test(location.hostname || '');
  var isPlannerRepo = /\/zoe-planner-pro(\/|$)/.test(path);

  var baseCarnet = isLocal ? 'http://127.0.0.1:8888/' : 'https://luckystar26-zoe.github.io/carnet-zoe/';
  var basePlanner = isLocal ? 'http://127.0.0.1:8888/zoe-planner-pro/' : 'https://luckystar26-zoe.github.io/zoe-planner-pro/';

  var ITEMS = [
    { label: 'Carnet Zoé',   href: baseCarnet + 'carnet.html',   match: /carnet\.html/ },
    { label: 'Planner Pro',  href: basePlanner,                  match: /zoe-planner-pro|02_pwa_zoe_planner_pro/ },
    { label: 'Widgets',      href: baseCarnet + 'widgets.html',  match: /widgets\.html/ },
    { label: 'Multitool',    href: baseCarnet + 'multitool.html',match: /multitool\.html/ },
    { label: 'Éditeur',      href: baseCarnet + 'editeur.html',  match: /editeur\.html/ }
  ];

  function buildBar() {
    if (document.getElementById('zoe-common-nav')) return;

    var nav = document.createElement('nav');
    nav.id = 'zoe-common-nav';
    nav.setAttribute('aria-label', 'Navigation commune Zoé');
    nav.style.cssText = [
      'display:flex;flex-wrap:wrap;align-items:center;gap:6px;',
      'padding:8px 12px;margin:0 0 10px 0;',
      'background:rgba(15,23,42,.88);border-bottom:1px solid rgba(148,163,184,.25);',
      'font-family:inherit;font-size:12px;'
    ].join('');

    ITEMS.forEach(function (it) {
      var a = document.createElement('a');
      a.href = it.href;
      a.textContent = it.label;
      var active = it.match.test(path) || (!isPlannerRepo && it.label === 'Carnet Zoé' && path === '/');
      a.style.cssText = [
        'text-decoration:none;padding:5px 10px;border-radius:8px;font-weight:600;',
        'border:1px solid ' + (active ? 'rgba(56,189,248,.65)' : 'rgba(148,163,184,.25)'),
        'background:' + (active ? 'rgba(56,189,248,.18)' : 'rgba(30,41,59,.65)'),
        'color:' + (active ? '#7dd3fc' : '#e2e8f0')
      ].join('');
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
