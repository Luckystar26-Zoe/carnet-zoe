/* ZOE_CAPTURE_LOCAL_V1_5 */
(function () {
  if (window.__ZOE_CAPTURE_LOCAL_V1_5__) return;
  window.__ZOE_CAPTURE_LOCAL_V1_5__ = true;

  var isLocal = /^(127\.0\.0\.1|localhost)$/i.test(location.hostname || '');
  if (!isLocal) return;

  var BG = '#0b1220';
  var FG = '#e2e8f0';

  function saveDataUrl(dataUrl) {
    var a = document.createElement('a');
    a.download = 'zoe_capture_' + Date.now() + '.png';
    a.href = dataUrl;
    a.click();
  }

  function imgToDataUrl(img) {
    try {
      if (!img.complete || !img.naturalWidth || !img.naturalHeight) return null;
      var c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      var ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0);
      return c.toDataURL('image/png');
    } catch (e) {
      return null;
    }
  }

  function inlineCloneImages(origRoot, cloneRoot) {
    var origImgs = Array.from(origRoot.querySelectorAll('img'));
    var cloneImgs = Array.from(cloneRoot.querySelectorAll('img'));
    cloneImgs.forEach(function (cImg, idx) {
      var oImg = origImgs[idx];
      var dataUrl = oImg ? imgToDataUrl(oImg) : null;
      if (dataUrl) {
        cImg.setAttribute('src', dataUrl);
        cImg.style.setProperty('max-height', '22px', 'important');
        cImg.style.setProperty('width', 'auto', 'important');
        cImg.style.setProperty('display', 'inline-block', 'important');
        cImg.style.setProperty('background', 'transparent', 'important');
        cImg.style.setProperty('border', 'none', 'important');
      } else {
        var wrap = cImg.closest('.zoe-badge-op');
        cImg.remove();
        if (wrap && !wrap.textContent.trim()) wrap.remove();
      }
    });
  }

  function sanitizeClone(origTarget, clone) {
    clone.querySelectorAll('script, iframe, noscript, #zoe-btn-capture, #zoe-fbar').forEach(function (n) {
      n.remove();
    });

    inlineCloneImages(origTarget, clone);

    clone.querySelectorAll('span, div').forEach(function (el) {
      if (el.querySelector('img, svg, input, select, button, table')) return;
      var txt = (el.textContent || '').replace(/\s+/g, '');
      var cs = getComputedStyle(el);
      var hasBorder = parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0;
      if (!txt && hasBorder) el.remove();
    });

    clone.style.setProperty('background', BG, 'important');
    clone.style.setProperty('background-color', BG, 'important');
    clone.style.setProperty('color', FG, 'important');
    clone.querySelectorAll('*').forEach(function (el) {
      if (el.tagName === 'IMG') return;
      if (el.classList && (el.classList.contains('badge') || /charge/i.test(el.textContent || ''))) return;
      var cs = getComputedStyle(el);
      if (cs.backgroundColor === 'rgb(255, 255, 255)' || cs.backgroundColor === 'rgba(0, 0, 0, 0)') {
        el.style.setProperty('background-color', 'transparent', 'important');
      }
      if (cs.color === 'rgb(0, 0, 0)') {
        el.style.setProperty('color', FG, 'important');
      }
    });
  }

  function captureFallbackSvg(target) {
    var rect = target.getBoundingClientRect();
    var w = Math.max(1, Math.min(Math.round(rect.width || document.documentElement.clientWidth || 1280), 2400));
    var h = Math.max(1, Math.min(Math.round(target.scrollHeight || rect.height || 800), 4000));

    var clone = target.cloneNode(true);
    sanitizeClone(target, clone);

    var xhtml = new XMLSerializer().serializeToString(clone);
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '">' +
      '<foreignObject width="100%" height="100%">' +
      '<div xmlns="http://www.w3.org/1999/xhtml" style="background:' + BG + ';color:' + FG + ';width:' + w + 'px;height:' + h + 'px;padding:12px;box-sizing:border-box;">' +
      xhtml +
      '</div></foreignObject></svg>';

    var url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    var img = new Image();
    img.onload = function () {
      try {
        var canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = BG;
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0);
        saveDataUrl(canvas.toDataURL('image/png'));
      } catch (e) {
        window.print();
      }
    };
    img.onerror = function () { window.print(); };
    img.src = url;
  }

  function triggerCapture(ev) {
    if (ev) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
    }
    var target = document.querySelector('main, .wrap, .card, body') || document.body;

    if (typeof window.html2canvas === 'function') {
      window.html2canvas(target, {
        useCORS: true,
        allowTaint: false,
        backgroundColor: BG,
        scale: 1,
        ignoreElements: function (node) {
          return Boolean(node && node.tagName === 'IFRAME');
        }
      }).then(function (canvas) {
        saveDataUrl(canvas.toDataURL('image/png'));
      }).catch(function () {
        captureFallbackSvg(target);
      });
      return;
    }

    captureFallbackSvg(target);
  }

  function ensureButton() {
    var existing = Array.from(document.querySelectorAll('button, a')).find(function (el) {
      return el.id !== 'zoe-btn-capture' && /capture/i.test((el.textContent || '').trim());
    });
    if (existing) {
      if (!existing.dataset.zoeCapBound) {
        existing.dataset.zoeCapBound = '1';
        existing.addEventListener('click', triggerCapture, true);
      }
      return;
    }

    if (document.getElementById('zoe-btn-capture')) return;

    var btn = document.createElement('button');
    btn.id = 'zoe-btn-capture';
    btn.type = 'button';
    btn.textContent = '📸 Capture';
    btn.title = 'Capture locale PNG';
    btn.addEventListener('click', triggerCapture, true);

    var bar = document.querySelector('header, nav, .zoe-topbar, .topbar, .nav-bar');
    if (bar) {
      btn.style.cssText = 'margin-left:auto;padding:6px 10px;border-radius:8px;border:1px solid rgba(148,163,184,.35);background:rgba(15,23,42,.75);color:inherit;font-size:12px;font-weight:600;cursor:pointer;';
      bar.appendChild(btn);
    } else if (document.body) {
      btn.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:9999;padding:8px 12px;border-radius:10px;border:1px solid rgba(148,163,184,.4);background:rgba(15,23,42,.92);color:#f8fafc;font-size:12px;font-weight:600;cursor:pointer;';
      document.body.appendChild(btn);
    }
  }

  var timer = null;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(ensureButton, 120);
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
