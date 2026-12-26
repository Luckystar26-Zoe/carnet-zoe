/* ZOE_SHARED_V1_CLEAN */
(function () {
  if (window.__ZOE_SHARED_V1__) return;
  window.__ZOE_SHARED_V1__ = true;

  var RE_PDC = /^\s*([🟢🟠🔴⚪⚫•●]?\s*\d+\s*\/\s*\d+\s+T2[SA])\s*(?:[·•\-]|\s+)\s*(\d+\s*kW)\s*$/;

  function cleanTextNodes(rootEl) {
    if (!rootEl) return;
    var walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentElement;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(p.tagName)) continue;
      var v = n.nodeValue || '';
      var nv = v
        .replace(/(\d+\s*kW)Étape/g, '$1 ')
        .replace(/(?:·\s*)?\bÉtape\s*(\(\d+\s*%\))/g, '$1')
        .replace(/\s*[·•]\s*(?=\d+\s*kW\b)/g, ' ');
      if (nv !== v) n.nodeValue = nv;

      if (!p.closest('.zoe-pdc-2l')) {
        var m = RE_PDC.exec((n.nodeValue || '').trim());
        if (m) {
          var wrap = document.createElement('span');
          wrap.className = 'zoe-pdc-2l';
          var top = document.createElement('span');
          top.className = 'zoe-pdc-top';
          top.textContent = m[1].trim();
          var kw = document.createElement('span');
          kw.className = 'zoe-pdc-kw';
          kw.textContent = m[2].trim();
          wrap.appendChild(top);
          wrap.appendChild(kw);
          p.replaceChild(wrap, n);
        }
      }
    }
  }

  var timer = null;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(function () { cleanTextNodes(document.body); }, 80);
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
