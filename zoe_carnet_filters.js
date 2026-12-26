/* ZOE_CARNET_FILTERS_V1 */
(function () {
  if (window.__ZOE_CARNET_FILTERS_V1__) return;
  window.__ZOE_CARNET_FILTERS_V1__ = true;

  var path = (location.pathname || '').toLowerCase();
  var isCarnet = path.endsWith('/carnet.html') || path.endsWith('carnet.html') || Boolean(document.getElementById('listIt'));
  if (!isCarnet) return;

  var RE_LIEU = /\b(intermarch[eé]|lidl|carrefour|auchan|leclerc|super\s*u|monoprix|casino|mairie|restaurant|boulangerie|magasin|commerce|alpine|renault|lounge)\b/i;
  var RE_BORNE = /\b(borne|recharge|supercharge|tesla|ionity|fastned|izivia|atlante|powerdot|freshmile|sowatt|plug\s*inn|chargepoint|kw|t2s|t2a)\b/i;
  var RE_WC_PMR = /\b(wc|toilettes?|sanitaires?)\b.*\b(pmr|handicap[eé]|accessibl[eé])\b|\b(pmr|handicap[eé])\b.*\b(wc|toilettes?|sanitaires?)\b/i;

  var state = { lieu: false, bornes: false, wcPmr: false };
  var busy = false;

  function textOf(el) {
    return (el.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function isRulesBox(tr) {
    return Boolean(tr.closest('.rules, .zoe-rules, [data-rules]'));
  }

  function ensureStyle() {
    if (document.getElementById('zoe-fbar-style')) return;
    var st = document.createElement('style');
    st.id = 'zoe-fbar-style';
    st.textContent = [
      '#zoe-fbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 12px;}',
      '#zoe-fbar button{appearance:none;border:1px solid rgba(148,163,184,.35);background:rgba(15,23,42,.65);color:inherit;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;}',
      '#zoe-fbar button.is-active{background:#0ea5e9;border-color:#0ea5e9;color:#06121f;}',
      'tr.zoe-f-hide{display:none !important;}'
    ].join('');
    document.head.appendChild(st);
  }

  function apply() {
    if (busy) return;
    busy = true;
    try {
      var active = state.lieu || state.bornes || state.wcPmr;
      var rows = Array.from(document.querySelectorAll('#listIt table tbody tr, table tbody tr'));
      rows.forEach(function (tr) {
        if (tr.closest('#zoe-fbar') || isRulesBox(tr)) {
          tr.classList.remove('zoe-f-hide');
          return;
        }
        if (!active) {
          tr.classList.remove('zoe-f-hide');
          return;
        }
        var txt = textOf(tr);
        var ok =
          (!state.lieu || RE_LIEU.test(txt)) &&
          (!state.bornes || RE_BORNE.test(txt)) &&
          (!state.wcPmr || tr.dataset.wcPmr === '1' || RE_WC_PMR.test(txt));
        tr.classList.toggle('zoe-f-hide', !ok);
      });
    } finally {
      busy = false;
    }
  }

  function mount() {
    if (document.getElementById('zoe-fbar')) return;
    var host = document.querySelector('#listIt') || document.querySelector('.filters, .filter-bar, .zoe-filters, main');
    if (!host) return;
    ensureStyle();

    var bar = document.createElement('div');
    bar.id = 'zoe-fbar';
    bar.className = 'zoe-fbar';

    var defs = [
      ['Lieux', 'lieu'],
      ['Bornes de recharge', 'bornes'],
      ['WC PMR', 'wcPmr']
    ];

    var btns = defs.map(function (pair) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = pair[0];
      b.addEventListener('click', function () {
        state[pair[1]] = !state[pair[1]];
        b.classList.toggle('is-active', state[pair[1]]);
        apply();
      });
      bar.appendChild(b);
      return b;
    });

    var reset = document.createElement('button');
    reset.type = 'button';
    reset.textContent = 'Tous';
    reset.addEventListener('click', function () {
      state.lieu = state.bornes = state.wcPmr = false;
      btns.forEach(function (b) { b.classList.remove('is-active'); });
      apply();
    });
    bar.appendChild(reset);

    host.prepend(bar);
  }

  var timer = null;
  function boot() {
    mount();
    apply();
  }
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(boot, 120);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }

  if (typeof MutationObserver === 'function' && document.documentElement) {
    new MutationObserver(schedule).observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }
})();
