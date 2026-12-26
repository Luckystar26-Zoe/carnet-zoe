/* ZOE_OPERATOR_BADGES_V1_1 */
(function () {
  if (window.__ZOE_OPERATOR_BADGES_V1_1__) return;
  window.__ZOE_OPERATOR_BADGES_V1_1__ = true;

  var AVAILABLE_LOGOS = ['alpine.png', 'alpine.svg', 'atlante.png', 'atlante.svg', 'auchan.svg', 'carrefour.svg', 'charge-elec.png', 'chargepoint.png', 'fastned.png', 'freshmile.png', 'freshmile.svg', 'intermarche.png', 'izivia.svg', 'leclerc.svg', 'leplein.png', 'leplein.svg', 'lidl.svg', 'mairie.svg', 'pluginn.png', 'powerdot.png', 'renault.png', 'renault.svg', 'sowatt.png', 'superu.svg', 'tesla.png'];
  var OPS = [
    { key: 'atlante',    label: 'Atlante',     re: /\batlante\b/i },
    { key: 'powerdot',   label: 'Powerdot',    re: /\bpowerdot\b/i },
    { key: 'ionity',     label: 'Ionity',      re: /\bionity\b/i },
    { key: 'fastned',    label: 'Fastned',     re: /\bfastned\b/i },
    { key: 'izivia',     label: 'Izivia',      re: /\bizivia\b/i },
    { key: 'tesla',      label: 'Tesla',       re: /\btesla\b|supercharge/i },
    { key: 'freshmile',  label: 'Freshmile',   re: /\bfreshmile\b/i },
    { key: 'sowatt',     label: 'SoWatt',      re: /\bsowatt\b/i },
    { key: 'plug-inn',   label: 'Plug Inn',    re: /\bplug\s*inn\b/i },
    { key: 'lidl',       label: 'Lidl',        re: /\blidl\b/i },
    { key: 'carrefour',  label: 'Carrefour',   re: /\bcarrefour\b/i },
    { key: 'intermarche',label: 'Intermarché', re: /\bintermarch[eé]\b/i },
    { key: 'super-u',    label: 'Super U',     re: /\bsuper\s*u\b/i }
  ];

  function findLogo(key) {
    for (var i = 0; i < AVAILABLE_LOGOS.length; i++) {
      var f = AVAILABLE_LOGOS[i];
      if (f.indexOf(key) === 0 && /\.(svg|png|webp|jpg|jpeg)$/i.test(f)) return f;
    }
    return null;
  }

  function detectOp(text) {
    var t = text || '';
    for (var i = 0; i < OPS.length; i++) {
      if (OPS[i].re.test(t)) return OPS[i];
    }
    return null;
  }

  function applyBadges() {
    document.querySelectorAll('.zoe-badge-op img, img[alt="Atlante"]').forEach(function (img) {
      img.style.filter = 'none';
      img.style.webkitFilter = 'none';
      img.style.opacity = '1';
    });

    document.querySelectorAll('table tbody tr, .step-row').forEach(function (row) {
      if (row.dataset.zoeOpBadged === '1') return;
      if (row.querySelector('.zoe-badge-op')) {
        row.dataset.zoeOpBadged = '1';
        return;
      }
      var cell = row.querySelector('td:nth-child(2)') || row.querySelector('td') || row;
      var op = detectOp((cell.textContent || '').trim());
      if (!op) return;

      var file = findLogo(op.key);
      var badge = document.createElement('span');
      badge.className = 'zoe-badge-op zoe-op-' + op.key;
      badge.title = op.label;

      if (file) {
        var img = document.createElement('img');
        img.alt = op.label;
        img.src = './logos/' + file;
        img.loading = 'lazy';
        img.style.cssText = 'height:16px;width:auto;vertical-align:middle;margin-right:6px;filter:none;-webkit-filter:none;opacity:1;';
        img.onerror = function () { if (img.parentNode) img.parentNode.removeChild(img); };
        badge.appendChild(img);
      } else {
        badge.textContent = op.label;
        badge.style.cssText = 'display:inline-flex;align-items:center;padding:1px 6px;margin-right:6px;border-radius:6px;font-size:11px;font-weight:600;border:1px solid rgba(255,255,255,.18);opacity:.92;';
      }

      cell.prepend(badge);
      row.dataset.zoeOpBadged = '1';
    });
  }

  var timer = null;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(applyBadges, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', schedule, { once: true });
  } else {
    schedule();
  }

  if (typeof MutationObserver === 'function' && document.documentElement) {
    new MutationObserver(schedule).observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }
})();

/* ZOE_CLEAN_EMPTY_BADGES */
(function(){
  function pruneEmpty(){
    document.querySelectorAll('.zoe-badge-op').forEach(function(b){
      var img = b.querySelector('img');
      if (img && (!img.complete || img.naturalWidth === 0)) {
        b.remove();
      } else if (!b.textContent.trim() && !img) {
        b.remove();
      }
    });
  }
  setTimeout(pruneEmpty, 300);
})();

/* ZOE_PURGE_BROKEN_IMG_V2 */
(function(){
  function cleanBrokenMedia(){
    var rootEl = document.querySelector('#listIt, table, main, body') || document.body;
    if (!rootEl) return;
    rootEl.querySelectorAll('img').forEach(function(img){
      var src = (img.getAttribute('src') || '').trim();
      var broken = !src || (img.complete && img.naturalWidth === 0);
      if (broken) {
        var wrap = img.closest('.zoe-badge-op, .logo, .op-badge, [class*="logo"], [class*="badge"]');
        img.remove();
        if (wrap && !wrap.textContent.trim() && !wrap.querySelector('img, svg')) {
          wrap.remove();
        }
      }
    });
    rootEl.querySelectorAll('tbody tr td').forEach(function(td){
      td.querySelectorAll('span, div').forEach(function(el){
        if (el.id === 'zoe-fbar' || el.closest('#zoe-fbar')) return;
        var r = el.getBoundingClientRect();
        if (!el.textContent.trim() && !el.querySelector('img, svg, input, select, button') && (r.width > 0 || r.height > 0)) {
          el.remove();
        }
      });
    });
  }
  [150, 500, 1200].forEach(function(ms){ setTimeout(cleanBrokenMedia, ms); });
  if (typeof MutationObserver === 'function' && document.documentElement) {
    var t = null;
    new MutationObserver(function(){
      clearTimeout(t);
      t = setTimeout(cleanBrokenMedia, 150);
    }).observe(document.documentElement, { childList:true, subtree:true });
  }
})();
