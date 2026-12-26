/* ZOE_ROW_LAYOUT_V1_3_ADDR_ALNUM */
(function () {
  if (window.__ZOE_ROW_LAYOUT_V1_3__) return;
  window.__ZOE_ROW_LAYOUT_V1_3__ = true;

  var path = (location.pathname || '').toLowerCase();
  if (/widgets\.html|multitool\.html|editeur\.html/.test(path)) return;

  var busy = false;
  var SEP_RE = /\s*[·•|]\s*/g;
  var LEAD_NON_ALNUM = /^[^A-Za-zÀ-ÿ0-9]+/;
  var TRAIL_NON_ALNUM = /[^A-Za-zÀ-ÿ0-9)\]]+$/;

  function cleanEdge(s) {
    return (s || '')
      .replace(/\u00a0/g, ' ')
      .replace(/\(\s*\)/g, '')
      .replace(LEAD_NON_ALNUM, '')
      .replace(TRAIL_NON_ALNUM, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function forceAddrStartsAlnum(addr) {
    var s = (addr || '').replace(/\u00a0/g, ' ').trim();
    // Si motif '- Ville - 12 rue ...', retire le préfixe encadré
    s = s.replace(/^[-–—·•|]+\s*[A-Za-zÀ-ÿ' -]{2,30}\s*[-–—·•|]+\s*/, '');
    s = s.replace(LEAD_NON_ALNUM, '').replace(/\s{2,}/g, ' ').trim();
    return s;
  }

  function splitLine1Line2(rawText) {
    var txt = (rawText || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
    if (!txt) return ['', ''];

    var m = txt.match(/^(.*?)\s+(?:—|–|-)\s+((?:\d+\s+|place\b|rue\b|avenue\b|av\b|route\b|rte\b|boulevard\b|bd\b|chemin\b|impasse\b|all[eé]e\b|cours\b|quai\b|rond-point\b|zi\b|za\b|parking\b|centre\b|\d{5}\b).*)$/i);
    if (m) {
      return [cleanEdge(m[1]), forceAddrStartsAlnum(m[2])];
    }

    var cp = txt.match(/^(.*?)\s*[·•—–-]?\s*(\d{5}\s+.*)$/);
    if (cp && cp[1].trim()) {
      var leftParts = cp[1].split(SEP_RE).map(cleanEdge).filter(Boolean);
      var line1 = leftParts.length ? leftParts[0] : '';
      var addrPrefix = leftParts.length > 1 ? leftParts.slice(1).join(', ') + ', ' : '';
      return [line1, forceAddrStartsAlnum(addrPrefix + cp[2])];
    }

    var parts = txt.split(SEP_RE).map(cleanEdge).filter(Boolean);
    if (parts.length >= 2) {
      return [parts[0], forceAddrStartsAlnum(parts.slice(1).join(', '))];
    }
    return [cleanEdge(txt), ''];
  }

  function sanitizeExistingL2(cell) {
    cell.querySelectorAll('.zoe-step-l2').forEach(function (l2) {
      var fixed = forceAddrStartsAlnum(l2.textContent || '');
      if (fixed !== (l2.textContent || '').trim()) {
        l2.textContent = fixed;
      }
    });
  }

  function normalizeCell(cell) {
    if (!cell || cell.closest('#v-rg, .rules-box, [id*="tarif"]')) return;

    var existing2l = cell.querySelector('.zoe-step-2l');
    if (existing2l) {
      var l1 = existing2l.querySelector('.zoe-step-l1');
      if (l1) {
        cell.querySelectorAll('.zoe-badge-op, .zoe-badge-enseigne, .zoe-badge-fusion, .zoe-tag-chip').forEach(function (el) {
          if (el.parentElement !== l1 && !l1.contains(el)) l1.prepend(el);
        });
      }
      sanitizeExistingL2(existing2l);
      return;
    }

    var badges = Array.from(cell.querySelectorAll('.zoe-badge-op, .zoe-badge-enseigne, .zoe-planner-badges, .zoe-badge-fusion'));
    var chips = Array.from(cell.querySelectorAll('.zoe-tag-chip'));

    var work = cell.cloneNode(true);
    work.querySelectorAll('.zoe-badge-op, .zoe-badge-enseigne, .zoe-planner-badges, .zoe-badge-fusion, .zoe-tag-chip, img, svg').forEach(function (n) {
      n.remove();
    });

    var split = splitLine1Line2(work.textContent || '');
    var l1Text = cleanEdge(split[0].replace(SEP_RE, ' '));
    var l2Text = forceAddrStartsAlnum(split[1]);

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
