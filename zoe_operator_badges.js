/* ZOE_OPERATOR_BADGES_V1 */
(function () {
  if (window.__ZOE_OPERATOR_BADGES_V1__) return;
  window.__ZOE_OPERATOR_BADGES_V1__ = true;

  var OPS = [
    { key: 'atlante',   label: 'Atlante',   file: 'atlante.svg',   re: /\batlante\b/i },
    { key: 'powerdot',  label: 'Powerdot',  file: 'powerdot.svg',  re: /\bpowerdot\b/i },
    { key: 'ionity',    label: 'Ionity',    file: 'ionity.svg',    re: /\bionity\b/i },
    { key: 'fastned',   label: 'Fastned',   file: 'fastned.svg',   re: /\bfastned\b/i },
    { key: 'izivia',    label: 'Izivia',    file: 'izivia.svg',    re: /\bizivia\b/i },
    { key: 'tesla',     label: 'Tesla',     file: 'tesla.svg',     re: /\btesla\b|supercharge/i },
    { key: 'freshmile', label: 'Freshmile', file: 'freshmile.svg', re: /\bfreshmile\b/i },
    { key: 'sowatt',    label: 'SoWatt',    file: 'sowatt.svg',    re: /\bsowatt\b/i },
    { key: 'plug-inn',  label: 'Plug Inn',  file: 'plug-inn.svg',  re: /\bplug\s*inn\b/i },
    { key: 'lidl',      label: 'Lidl',      file: 'lidl.svg',      re: /\blidl\b/i },
    { key: 'carrefour', label: 'Carrefour', file: 'carrefour.svg', re: /\bcarrefour\b/i },
    { key: 'intermarche',label:'Intermarché',file:'intermarche.svg',re: /\bintermarch[eé]\b/i },
    { key: 'super-u',   label: 'Super U',   file: 'super-u.svg',   re: /\bsuper\s*u\b/i }
  ];

  var ver = String(Date.now()).slice(-8);

  function detectOp(text) {
    var t = text || '';
    for (var i = 0; i < OPS.length; i++) {
      if (OPS[i].re.test(t)) return OPS[i];
    }
    return null;
  }

  function applyBadges() {
    // 1. Force l'SVG propre sur les badges opérateurs existants (dont Atlante)
    document.querySelectorAll('.zoe-badge-op img, img[alt="Atlante"]').forEach(function (img) {
      var alt = (img.getAttribute('alt') || '').toLowerCase();
      var src = (img.getAttribute('src') || '').toLowerCase();
      var op = OPS.find(function (o) {
        return alt.indexOf(o.key) !== -1 || src.indexOf(o.key) !== -1;
      });
      if (op && src.indexOf(op.file) === -1) {
        img.src = './logos/' + op.file + '?v=' + ver;
      }
      img.style.filter = 'none';
      img.style.webkitFilter = 'none';
      img.style.opacity = '1';
    });

    // 2. Ajoute un badge discret sur les lignes de tableau qui mentionnent un opérateur sans badge
    document.querySelectorAll('table tbody tr, .step-row').forEach(function (row) {
      if (row.dataset.zoeOpBadged === '1') return;
      if (row.querySelector('.zoe-badge-op')) {
        row.dataset.zoeOpBadged = '1';
        return;
      }
      var cell = row.querySelector('td:nth-child(2)') || row.querySelector('td') || row;
      var txt = (cell.textContent || '').trim();
      var op = detectOp(txt);
      if (!op) return;

      var badge = document.createElement('span');
      badge.className = 'zoe-badge-op zoe-op-' + op.key;
      badge.title = op.label;

      var img = document.createElement('img');
      img.alt = op.label;
      img.src = './logos/' + op.file + '?v=' + ver;
      img.loading = 'lazy';
      img.style.height = '16px';
      img.style.width = 'auto';
      img.style.verticalAlign = 'middle';
      img.style.marginRight = '6px';
      img.style.filter = 'none';
      img.style.webkitFilter = 'none';
      img.style.opacity = '1';
      img.onerror = function () {
        if (img.parentNode) img.parentNode.removeChild(img);
      };

      badge.appendChild(img);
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
