/* ZOE_OPERATOR_BADGES_V1_3_DEDUP_SHAPE */
(function () {
  if (window.__ZOE_OPERATOR_BADGES_V1_3__) return;
  window.__ZOE_OPERATOR_BADGES_V1_3__ = true;

  var path = (location.pathname || '').toLowerCase();
  if (/widgets\.html|multitool\.html|editeur\.html/.test(path)) return;

  var VER = '20261226';

  // Forme imposée par type : 'rect' (lieux/enseignes) | 'square' (opérateurs de charge)
  var OPS = [
    { key: 'lidl',        shape: 'rect',   label: 'Lidl',        file: 'lidl.svg',        re: /\blidl\b/i },
    { key: 'intermarche', shape: 'rect',   label: 'Intermarché', file: 'intermarche.png', re: /\bintermarch[eé]\b/i },
    { key: 'carrefour',   shape: 'rect',   label: 'Carrefour',   file: 'carrefour.svg',   re: /\bcarrefour\b/i },
    { key: 'auchan',      shape: 'rect',   label: 'Auchan',      file: 'auchan.svg',      re: /\bauchan\b/i },
    { key: 'leclerc',     shape: 'rect',   label: 'E.Leclerc',   file: 'leclerc.svg',     re: /\bleclerc\b/i },
    { key: 'charge-elec', shape: 'rect',   label: 'Charge E-Lec',file: 'charge-elec.png', re: /charge-elec|charge\s*e-?lec/i },
    { key: 'superu',      shape: 'rect',   label: 'Super U',     file: 'superu.svg',      re: /\bsuper\s*u\b/i },
    { key: 'mairie',      shape: 'rect',   label: 'Mairie',      file: 'mairie.svg',      re: /\bmairie\b/i },
    { key: 'alpine',      shape: 'rect',   label: 'Alpine',      file: 'alpine.svg',      re: /\balpine\b/i },
    { key: 'renault',     shape: 'rect',   label: 'Renault',     file: 'renault.svg',     re: /\brenault\b/i },
    { key: 'leplein',     shape: 'rect',   label: 'Le Plein',    file: 'leplein.svg',     re: /\ble\s*plein\b/i },

    { key: 'atlante',     shape: 'square', label: 'Atlante',     file: 'atlante.svg',     re: /\batlante\b/i },
    { key: 'powerdot',    shape: 'square', label: 'Powerdot',    file: 'powerdot.png',    re: /\bpowerdot\b/i },
    { key: 'fastned',     shape: 'square', label: 'Fastned',     file: 'fastned.png',     re: /\bfastned\b/i },
    { key: 'izivia',      shape: 'square', label: 'Izivia',      file: 'izivia.svg',      re: /\bizivia\b/i },
    { key: 'tesla',       shape: 'square', label: 'Tesla',       file: 'tesla.png',       re: /\btesla\b|supercharge/i },
    { key: 'freshmile',   shape: 'square', label: 'Freshmile',   file: 'freshmile.svg',   re: /\bfreshmile\b/i },
    { key: 'sowatt',      shape: 'square', label: 'SoWatt',      file: 'sowatt.png',      re: /\bsowatt\b/i },
    { key: 'pluginn',     shape: 'square', label: 'Plug Inn',    file: 'pluginn.png',     re: /\bplug\s*inn\b/i },
    { key: 'chargepoint', shape: 'square', label: 'ChargePoint', file: 'chargepoint.png', re: /\bchargepoint\b/i }
  ];

  var BY_KEY = {};
  OPS.forEach(function (o) { BY_KEY[o.key] = o; });

  function canonicalKey(str) {
    var s = (str || '').toLowerCase();
    for (var i = 0; i < OPS.length; i++) {
      if (s.indexOf(OPS[i].key) !== -1) return OPS[i].key;
    }
    if (/plug[-_]?inn/.test(s)) return 'pluginn';
    if (/super[-_]?u/.test(s)) return 'superu';
    if (/intermarch/.test(s)) return 'intermarche';
    if (/charge[-_]?elec/.test(s)) return 'charge-elec';
    return '';
  }

  function dedupRowBadges(row) {
    var seen = {};
    var nodes = Array.from(row.querySelectorAll('.zoe-badge-op, .zoe-badge-enseigne, .zoe-badge-fusion'));
    nodes.forEach(function (el) {
      if (el.classList.contains('zoe-badge-fusion')) {
        var innerSeen = {};
        Array.from(el.querySelectorAll('.zoe-badge-op, .zoe-badge-enseigne')).forEach(function (child) {
          var img = child.querySelector('img');
          var k = child.getAttribute('data-logo') || canonicalKey((img && (img.getAttribute('src') || img.getAttribute('alt'))) || child.className);
          if (!k || innerSeen[k] || seen[k]) {
            child.remove();
            return;
          }
          innerSeen[k] = true;
          seen[k] = true;
          applyShape(child, BY_KEY[k]);
        });
        if (!el.querySelector('img')) el.remove();
        return;
      }
      var img = el.querySelector('img');
      var k = el.getAttribute('data-logo') || canonicalKey((img && (img.getAttribute('src') || img.getAttribute('alt'))) || el.className);
      if (!k || seen[k]) {
        el.remove();
        return;
      }
      seen[k] = true;
      applyShape(el, BY_KEY[k]);
    });
    return seen;
  }

  function applyShape(badge, op) {
    if (!op) return;
    badge.setAttribute('data-logo', op.key);
    badge.setAttribute('data-shape', op.shape);
    badge.classList.remove('zoe-shape-rect', 'zoe-shape-square');
    badge.classList.add(op.shape === 'rect' ? 'zoe-shape-rect' : 'zoe-shape-square');
    var img = badge.querySelector('img');
    if (img) {
      var expected = './logos/' + op.file + '?v=' + VER;
      if ((img.getAttribute('src') || '').indexOf(op.file) === -1) {
        img.src = expected;
      }
      img.alt = op.label;
      img.style.filter = 'none';
      img.style.webkitFilter = 'none';
      img.style.opacity = '1';
      img.onerror = function () {
        if (badge.parentNode) badge.parentNode.removeChild(badge);
      };
    }
  }

  function applyBadges() {
    document.querySelectorAll('#listIt table tbody tr, table tbody tr').forEach(function (row) {
      if (row.closest('#v-rg, .rules-box, [id*="tarif"]')) return;
      var seen = dedupRowBadges(row);

      var cell = row.querySelector('td:nth-child(2)') || row.querySelector('td');
      if (!cell) return;
      var txt = (cell.textContent || '').trim();
      var hits = OPS.filter(function (o) { return !seen[o.key] && o.re.test(txt); });
      if (!hits.length) return;

      var wrap = row.querySelector('.zoe-step-l1 .zoe-badge-fusion, .zoe-badge-fusion') || document.createElement('span');
      if (!wrap.parentNode) {
        wrap.className = hits.length > 1 ? 'zoe-badge-fusion' : 'zoe-badge-op';
        wrap.style.marginRight = '6px';
        cell.prepend(wrap);
      }

      hits.slice(0, 3).forEach(function (op) {
        if (seen[op.key]) return;
        seen[op.key] = true;
        var b = document.createElement('span');
        b.className = 'zoe-badge-enseigne zoe-badge-' + op.key;
        b.title = op.label;
        var img = document.createElement('img');
        img.loading = 'lazy';
        b.appendChild(img);
        applyShape(b, op);
        wrap.appendChild(b);
      });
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
