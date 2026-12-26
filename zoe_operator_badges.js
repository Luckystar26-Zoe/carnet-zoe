/* ZOE_OPERATOR_BADGES_V1_2 */
(function () {
  if (window.__ZOE_OPERATOR_BADGES_V1_2__) return;
  window.__ZOE_OPERATOR_BADGES_V1_2__ = true;

  var path = (location.pathname || '').toLowerCase();
  if (/widgets\.html|multitool\.html|editeur\.html/.test(path)) return;

  var OPS = [
    { key: 'atlante',     label: 'Atlante',     file: 'atlante.svg',     re: /\batlante\b/i },
    { key: 'powerdot',    label: 'Powerdot',    file: 'powerdot.png',    re: /\bpowerdot\b/i },
    { key: 'fastned',     label: 'Fastned',     file: 'fastned.png',     re: /\bfastned\b/i },
    { key: 'izivia',      label: 'Izivia',      file: 'izivia.svg',      re: /\bizivia\b/i },
    { key: 'tesla',       label: 'Tesla',       file: 'tesla.png',       re: /\btesla\b|supercharge/i },
    { key: 'freshmile',   label: 'Freshmile',   file: 'freshmile.svg',   re: /\bfreshmile\b/i },
    { key: 'sowatt',      label: 'SoWatt',      file: 'sowatt.png',      re: /\bsowatt\b/i },
    { key: 'pluginn',     label: 'Plug Inn',    file: 'pluginn.png',     re: /\bplug\s*inn\b/i },
    { key: 'lidl',        label: 'Lidl',        file: 'lidl.svg',        re: /\blidl\b/i },
    { key: 'carrefour',   label: 'Carrefour',   file: 'carrefour.svg',   re: /\bcarrefour\b/i },
    { key: 'intermarche', label: 'Intermarché', file: 'intermarche.png', re: /\bintermarch[eé]\b/i },
    { key: 'superu',      label: 'Super U',     file: 'superu.svg',      re: /\bsuper\s*u\b/i },
    { key: 'leclerc',     label: 'E.Leclerc',   file: 'leclerc.svg',     re: /\bleclerc\b/i },
    { key: 'charge-elec', label: 'Charge E-Lec',file: 'charge-elec.png', re: /charge-elec|charge\s*e-?lec/i },
    { key: 'auchan',      label: 'Auchan',      file: 'auchan.svg',      re: /\bauchan\b/i },
    { key: 'alpine',      label: 'Alpine',      file: 'alpine.svg',      re: /\balpine\b/i },
    { key: 'renault',     label: 'Renault',     file: 'renault.svg',     re: /\brenault\b/i },
    { key: 'leplein',     label: 'Le Plein',    file: 'leplein.svg',     re: /\ble\s*plein\b/i },
    { key: 'mairie',      label: 'Mairie',      file: 'mairie.svg',      re: /\bmairie\b/i },
    { key: 'chargepoint', label: 'ChargePoint', file: 'chargepoint.png', re: /\bchargepoint\b/i }
  ];

  var ver = '20261226';

  function applyBadges() {
    document.querySelectorAll('.zoe-badge-op img, .zoe-badge-enseigne img').forEach(function (img) {
      img.style.filter = 'none';
      img.style.webkitFilter = 'none';
      img.style.opacity = '1';
      img.onerror = function () {
        var wrap = img.closest('.zoe-badge-op, .zoe-badge-enseigne');
        if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap);
      };
    });

    document.querySelectorAll('#listIt table tbody tr, table tbody tr').forEach(function (row) {
      if (row.closest('#v-rg, .rules-box, [id*="tarif"]')) return;
      if (row.dataset.zoeOpBadged === '1') return;
      if (row.querySelector('.zoe-badge-op, .zoe-badge-enseigne')) {
        row.dataset.zoeOpBadged = '1';
        return;
      }
      var cell = row.querySelector('td:nth-child(2)') || row.querySelector('td');
      if (!cell) return;
      var txt = (cell.textContent || '').trim();
      var hits = OPS.filter(function (o) { return o.re.test(txt); });
      if (!hits.length) return;

      var wrap = document.createElement('span');
      wrap.className = hits.length > 1 ? 'zoe-badge-fusion' : 'zoe-badge-op';
      wrap.style.marginRight = '6px';

      hits.slice(0, 3).forEach(function (op) {
        var b = document.createElement('span');
        b.className = 'zoe-badge-enseigne zoe-badge-' + op.key;
        b.setAttribute('data-logo', op.key);
        b.title = op.label;

        var img = document.createElement('img');
        img.alt = op.label;
        img.src = './logos/' + op.file + '?v=' + ver;
        img.loading = 'lazy';
        img.onerror = function () {
          if (b.parentNode) b.parentNode.removeChild(b);
        };
        b.appendChild(img);
        wrap.appendChild(b);
      });

      cell.prepend(wrap);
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
