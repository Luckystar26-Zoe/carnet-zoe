/* ZOE_CAPTURE_LOCAL_V1_2 */
(function () {
  if (window.__ZOE_CAPTURE_LOCAL_V1_2__) return;
  window.__ZOE_CAPTURE_LOCAL_V1_2__ = true;

  var isLocal = /^(127\.0\.0\.1|localhost)$/i.test(location.hostname || '');
  if (!isLocal) return;

  function triggerCapture(ev) {
    if (ev) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
    }
    if (typeof window.html2canvas !== 'function') {
      window.print();
      return;
    }
    var target = document.querySelector('main, .wrap, .card, body');
    var bg = getComputedStyle(document.body).backgroundColor || '#0b1220';

    window.html2canvas(target, {
      useCORS: true,
      allowTaint: false,
      backgroundColor: bg,
      scale: 1,
      ignoreElements: function (node) {
        return Boolean(node && node.tagName === 'IFRAME');
      }
    }).then(function (canvas) {
      var a = document.createElement('a');
      a.download = 'zoe_capture_' + Date.now() + '.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
    }).catch(function (err) {
      console.warn('Capture locale : repli impression :', err);
      window.print();
    });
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
