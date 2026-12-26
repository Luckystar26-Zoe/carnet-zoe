/* ZOE_ROW_LAYOUT_V1_2_RESTORE */
(function () {
  if (window.__ZOE_ROW_LAYOUT_V1_2__) return;
  window.__ZOE_ROW_LAYOUT_V1_2__ = true;

  var path = (location.pathname || '').toLowerCase();
  if (/widgets\.html|multitool\.html|editeur\.html/.test(path)) return;

  var busy = false;
  var SEP_RE = /\s*[·•|]\s*/g;
  var LEAD_RE = /^[\s\-–—·•|,:;()]+/;
  var TRAIL_RE = /[\s\-–—·•|,:;()]+$/;

  function cleanEdge(s) {
    return (s || '').replace(LEAD_RE, '').replace(TRAIL_RE, '').replace(/\s{2,}/g, ' ').trim();
  }

  function splitLine1Line2(rawText) {
    var txt = (rawText || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
    if (!txt) return ['', ''];

    // Coupe sur le premier séparateur ' — ' / ' - ' si suivi d'une voie, d'un lieu-dit ou d'un CP
    var m = txt.match(/^(.*?)\s+(?:—|–|-)\s+((?:\d+\s+|place\b|rue\b|avenue\b|av\b|route\b|rte\b|boulevard\b|bd\b|chemin\b|impasse\b|all[eé]e\b|cours\b|quai\b|rond-point\b|zi\b|za\b|parking\b|centre\b|\d{5}\b).*)$/i);
    if (m) {
      return [cleanEdge(m[1]), cleanEdge(m[2])];
    }

    // Coupe avant un code postal à 5 chiffres
    var cp = txt.match(/^(.*?)\s*[·•—–-]?\s*(\d{5}\s+.*)$/);
    if (cp && cp[1].trim()) {
      var leftParts = cp[1].split(SEP_RE).map(cleanEdge).filter(Boolean);
      var line1 = leftParts.length ? leftParts[0] : '';
      var addrPrefix = leftParts.length > 1 ? leftParts.slice(1).join(', ') + ', ' : '';
      return [line1, cleanEdge(addrPrefix + cp[2])];
    }

    var parts = txt.split(SEP_RE).map(cleanEdge).filter(Boolean);
    if (parts.length >= 2) {
      return [parts[0], cleanEdge(parts.slice(1).join(', '))];
    }
    return [cleanEdge(txt), ''];
  }

  function normalizeCell(cell) {
    if (!cell || cell.closest('#v-rg, .rules-box, [id*="tarif"]')) return;

    // Si déjà en 2 lignes, s'assure que badges et chips sont en .zoe-step-l1 et nettoie .zoe-step-l2
    var existing2l = cell.querySelector('.zoe-step-2l');
    if (existing2l) {
      var l1 = existing2l.querySelector('.zoe-step-l1');
      var l2 = existing2l.querySelector('.zoe-step-l2');
      if (l1) {
        cell.querySelectorAll('.zoe-badge-op, .zoe-badge-enseigne, .zoe-badge-fusion, .zoe-tag-chip').forEach(function (el) {
          if (el.parentElement !== l1 && !l1.contains(el)) l1.prepend(el);
        });
      }
      if (l2) {
        var cleanedL2 = cleanEdge((l2.textContent || '').replace(/\(\s*\)/g, ''));
        if (cleanedL2 !== l2.textContent) l2.textContent = cleanedL2;
      }
      return;
    }

    var badges = Array.from(cell.querySelectorAll('.zoe-badge-op, .zoe-badge-enseigne, .zoe-planner-badges, .zoe-badge-fusion'));
    var chips = Array.from(cell.querySelectorAll('.zoe-tag-chip'));

    var work = cell.cloneNode(true);
    work.querySelectorAll('.zoe-badge-op, .zoe-badge-enseigne, .zoe-planner-badges, .zoe-badge-fusion, .zoe-tag-chip, img, svg').forEach(function (n) {
      n.remove();
    });

    var split = splitLine1Line2(work.textContent || '');
    var l1Text = cleanEdge(split[0].replace(/\(\s*\)/g, '').replace(SEP_RE, ' '));
    var l2Text = cleanEdge(split[1].replace(/\(\s*\)/g, ''));

    if (!l1Text && !l2Text && !badges.length && !chips.length) return;

    var wrap = document.createElement('div');
    wrap.className = 'zoe-step-2l';

    var row1 = document.createElement('div');
    row1.className = 'zoe-step-l1';
    badges.forEach(function (b) { row1.appendChild(b); });
    if (l1Text) {
      var span1 = document.createElement('span');
      span1.className = 'zoe-step-title';
      span1.textContent = l1Text;
      row1.appendChild(span1);
    }
    chips.forEach(function (c) { row1.appendChild(c); });
    wrap.appendChild(row1);

    if (l2Text) {
      var row2 = document.createElement('div');
      row2.className = 'zoe-step-l2';
      row2.textContent = l2Text;
      wrap.appendChild(row2);
    }

    cell.innerHTML = '';
    cell.appendChild(wrap);
  }

  function run() {
    if (busy) return;
    busy = true;
    try {
      document.querySelectorAll('#listIt table tbody tr td:nth-child(2), table tbody tr td:nth-child(2)').forEach(normalizeCell);
    } finally {
      busy = false;
    }
  }

  var timer = null;
  function schedule() {
    if (busy) return;
    clearTimeout(timer);
    timer = setTimeout(run, 130);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', schedule, { once: true });
  } else {
    schedule();
  }

  if (typeof MutationObserver === 'function' && document.documentElement) {
    new MutationObserver(function (muts) {
      if (busy) return;
      var hit = muts.some(function (m) {
        var t = m.target;
        return t && t.closest && !t.closest('.zoe-step-2l, #v-rg');
      });
      if (hit) schedule();
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
