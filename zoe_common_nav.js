/* ZOE_COMMON_NAV_V1_2_PRO */
(function () {
  if (window.__ZOE_COMMON_NAV_V1_2_PRO__) return;
  window.__ZOE_COMMON_NAV_V1_2_PRO__ = true;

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

  function buildBar() {
    var existing = document.getElementById('zoe-common-nav');
    if (existing) existing.remove();

    var nav = document.createElement('nav');
    nav.id = 'zoe-common-nav';
    nav.setAttribute('aria-label', 'Navigation commune Zoé');
    nav.style.cssText = [
      'display:flex;flex-wrap:wrap;align-items:center;gap:6px;',
      'padding:10px 16px;margin:0 0 12px 0;',
      'background:linear-gradient(180deg,rgba(15,23,42,.96),rgba(11,18,32,.94));',
      'border-bottom:1px solid rgba(148,163,184,.16);',
      'box-shadow:0 4px 16px rgba(0,0,0,.22);',
      'backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);',
      'font-family:var(--zoe-font,-apple-system,BlinkMacSystemFont,"SF Pro Text",system-ui,sans-serif);',
      'font-size:12.5px;letter-spacing:.01em;'
    ].join('');

    ITEMS.forEach(function (it) {
      var a = document.createElement('a');
      a.href = it.href;
      a.textContent = it.label;
      var active = it.match.test(path) || (!isPlannerRepo && it.label === 'Carnet Zoé' && path === '/');
      a.style.cssText = [
        'text-decoration:none;padding:6px 12px;border-radius:999px;font-weight:600;',
        'transition:background .15s ease,border-color .15s ease,color .15s ease;',
        'border:1px solid ' + (active ? 'rgba(56,189,248,.45)' : 'rgba(148,163,184,.14)'),
        'background:' + (active ? 'rgba(56,189,248,.14)' : 'rgba(255,255,255,.03)'),
        'color:' + (active ? '#7dd3fc' : '#cbd5e1')
      ].join('');
      a.addEventListener('mouseenter', function () {
        if (!active) {
          a.style.background = 'rgba(255,255,255,.08)';
          a.style.color = '#f8fafc';
        }
      });
      a.addEventListener('mouseleave', function () {
        if (!active) {
          a.style.background = 'rgba(255,255,255,.03)';
          a.style.color = '#cbd5e1';
        }
      });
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
