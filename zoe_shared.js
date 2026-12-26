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

/* ZOE_PDC_COMPACT_2L_JS */
(function(){
  if (window.__ZOE_PDC_2L_READY__) return;
  window.__ZOE_PDC_2L_READY__ = true;
  var RE_FULL = /^\s*([🟢🟠🔴⚪⚫•●]?\s*\d+\s*\/\s*\d+\s+T2[SA])\s*[·•\-]?\s*(\d+\s*kW)\s*$/i;
  var RE_BARE = /^\s*PDC\s+(T2[SA])\s*$/i;
  function kwForRow(row){
    var t = (row ? row.textContent : '').toLowerCase();
    if (/t2a|tossiat|pont d'ain/.test(t)) return '4 kW';
    return '22 kW';
  }
  function renderTwoLines(){
    var rootBox = document.getElementById('listIt') || document.body;
    if (!rootBox) return;
    var walker = document.createTreeWalker(rootBox, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentElement;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(p.tagName)) continue;
      if (p.closest('.zoe-pdc-2l, #v-rg')) continue;
      var v = (n.nodeValue || '').trim().replace(/\s+/g, ' ');
      var topTxt = '', kwTxt = '';
      var m = RE_FULL.exec(v);
      if (m) {
        topTxt = m[1].trim();
        kwTxt = m[2].trim();
      } else {
        var b = RE_BARE.exec(v);
        if (!b) continue;
        var row = p.closest('tr') || p.parentElement;
        var rtxt = (row ? row.textContent : '').toLowerCase();
        var ratio = (rtxt.indexOf('powerdot') !== -1 || rtxt.indexOf('super u') !== -1) ? '4/4' : '2/2';
        topTxt = ratio + ' ' + b[1].toUpperCase();
        kwTxt = kwForRow(row);
      }
      var wrap = document.createElement('span');
      wrap.className = 'zoe-pdc-2l';
      var top = document.createElement('span');
      top.className = 'zoe-pdc-top';
      top.textContent = topTxt;
      var kw = document.createElement('span');
      kw.className = 'zoe-pdc-kw';
      kw.textContent = kwTxt;
      wrap.appendChild(top);
      wrap.appendChild(kw);
      p.replaceChild(wrap, n);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderTwoLines);
  else renderTwoLines();
  var box = document.getElementById('listIt') || document.body;
  if (box) new MutationObserver(renderTwoLines).observe(box, { childList:true, subtree:true });
})();
/* END_ZOE_PDC_COMPACT_2L_JS */
