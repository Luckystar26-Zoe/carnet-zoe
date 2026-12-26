/* ZOE_CAPTURE_LOCAL_V1 */
(function () {
  if (window.__ZOE_CAPTURE_LOCAL_V1__) return;
  window.__ZOE_CAPTURE_LOCAL_V1__ = true;

  var isLocal = /^(127\.0\.0\.1|localhost)$/i.test(location.hostname || '');
  if (!isLocal) return;

  function bindCaptureButtons() {
    document.querySelectorAll('button, a').forEach(function (el) {
      var txt = (el.textContent || '').trim();
      if (!/capture/i.test(txt) || el.dataset.zoeCapV1) return;
      el.dataset.zoeCapV1 = '1';

      el.addEventListener('click', function (ev) {
        if (typeof window.html2canvas !== 'function') {
          console.warn('Capture locale : html2canvas indisponible sur cette page.');
          return;
        }
        ev.preventDefault();
        ev.stopImmediatePropagation();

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
          console.warn('Capture locale : échec export PNG :', err);
        });
      }, true);
    });
  }

  var timer = null;
  function scheduleBind() {
    clearTimeout(timer);
    timer = setTimeout(bindCaptureButtons, 120);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleBind, { once: true });
  } else {
    scheduleBind();
  }

  if (typeof MutationObserver === 'function' && document.documentElement) {
    new MutationObserver(scheduleBind).observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }
})();
