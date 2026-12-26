/* ZOE_ROW_LAYOUT_V1 */
(function () {
  if (window.__ZOE_ROW_LAYOUT_V1__) return;
  window.__ZOE_ROW_LAYOUT_V1__ = true;

  var path = (location.pathname || '').toLowerCase();
  if (/widgets\.html|multitool\.html|editeur\.html/.test(path)) return;

  var SEP_RE = /\s*[·•|]\s*/g;
  var LEAD_RE = /^[\s\-–—·•|,:;()]+/;
  var TRAIL_RE = /[\s\-–—·•|,:;()]+$/;

  function cleanEdge(s) {
    return (s || '').replace(LEAD_RE, '').replace(TRAIL_RE, '').replace(/\s{2,}/g, ' ').trim();
  }

  function splitLine1Line2(rawText) {
    var txt = (rawText || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
    if (!txt) return ['', ''];

    // Coupe sur le premier séparateur ' — ' ou ' - ' si suivi d'une adresse/voie/CP
    var m = txt.match(/^(.*?)\s+(?:—|–|-)\s+((?:\d+\s+|place\b|rue\b|avenue\b|av\b|route\b|rte\b|boulevard\b|bd\b|chemin\b|impasse\b|all[eé]e\b|cours\b|quai\b|rond-point\b|zi\b|za\b|parking\b|centre\b|\d{5}\b).*)$/i);
    if (m) {
      return [cleanEdge(m[1]), cleanEdge(m[2])];
    }

    // Sinon coupe avant un code postal à 5 chiffres
    var cp = txt.match(/^(.*?)\s*[·•—–-]?\s*(\d{5}\s+.*)$/);
    if (cp && cp[1].trim()) {
      var leftParts = cp[1].split(SEP_RE).map(cleanEdge).filter(Boolean);
      var line1 = leftParts.length ? leftParts[0] : '';
      var addrPrefix = leftParts.length > 1 ? leftParts.slice(1).join(', ') + ', ' : '';
      return [line1, cleanEdge(addrPrefix + cp[2])];
    }

    var parts = txt.split(SEP_RE).map(cleanEdge).filter(Boolean);
    if (parts.length >= 2) {
      return [parts[0], parts.slice(1).join(' · ')];
    }
    return [cleanEdge(txt), ''];
  }

  function normalizeCell(cell) {
    if (!cell || cell.dataset.zoe2lDone === '1') return;
    if (cell.closest('#v-rg, .rules-box, [id*="tarif"]')) return;

    var badges = Array.from(cell.querySelectorAll('.zoe-badge-op, .zoe-badge-enseigne, .zoe-planner-badges, .zoe-badge-fusion'));
    var clonedBadges = badges.map(function (b) {
      var c = b.cloneNode(true);
      c.style.marginRight = '6px';
      c.style.verticalAlign = 'middle';
      return c;
    });

    // Retire les noeuds textuels/éléments parasites vides en début/fin
    var work = cell.cloneNode(true);
    work.querySelectorAll('.zoe-badge-op, .zoe-badge-enseigne, .zoe-planner-badges, .zoe-badge-fusion, img, svg').forEach(function (n) {
      n.remove();
    });

    var split = splitLine1Line2(work.textContent || '');
    var l1 = split[0];
    var l2 = split[1];

    // Nettoie un éventuel '()' vide résiduel après un logo (ex. 'Lidl ()')
    l1 = l1.replace(/\(\s*\)/g, '').replace(SEP_RE, ' ').replace(/\s{2,}/g, ' ').trim();
    l1 = cleanEdge(l1);
    l2 = cleanEdge(l2);

    if (!l1 && !l2 && !clonedBadges.length) return;

    var wrap = document.createElement('div');
    wrap.className = 'zoe-step-2l';

    var row1 = document.createElement('div');
    row1.className = 'zoe-step-l1';
    clonedBadges.forEach(function (b) { row1.appendChild(b); });
    if (l1) {
      var span1 = document.createElement('span');
      span1.className = 'zoe-step-title';
      span1.textContent = l1;
      row1.appendChild(span1);
    }
    wrap.appendChild(row1);

    if (l2) {
      var row2 = document.createElement('div');
      row2.className = 'zoe-step-l2';
      row2.textContent = l2;
      wrap.appendChild(row2);
    }

    cell.innerHTML = '';
    cell.appendChild(wrap);
    cell.dataset.zoe2lDone = '1';
  }

  function run() {
    document.querySelectorAll('#listIt table tbody tr td:nth-child(2), table tbody tr td:nth-child(2)').forEach(normalizeCell);
  }

  var timer = null;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(run, 120);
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
