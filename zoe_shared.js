window.ZOE_SHARED = Object.assign(window.ZOE_SHARED || {}, {
  snap: async function(btn, targetSel) {
    const old = btn ? btn.textContent : '';
    if (btn) btn.textContent = '⏳ Capture...';
    try {
      window.scrollTo(0, 0);
      if (typeof html2canvas === 'undefined') {
        await new Promise((res, rej) => {
          const s = document.createElement('script');
          s.src = ['https:/', 'cdn.jsdelivr.net', 'npm', 'html2canvas@1.4.1', 'dist', 'html2canvas.min.js'].join('/');
          s.onload = res; s.onerror = rej; document.head.appendChild(s);
        });
      }
      const ifr = document.querySelector('iframe');
      const el = (ifr && ifr.contentDocument && ifr.contentDocument.body) ? ifr.contentDocument.body : (document.querySelector(targetSel || '#cap-zone') || document.body);
      const h = el.scrollHeight, w = el.scrollWidth;
      const cv = await html2canvas(el, { backgroundColor: '#0f172a', scale: 2, useCORS: true, scrollX: 0, scrollY: 0, width: w, height: h, windowWidth: w, windowHeight: h });
      const fn = 'ZOE_Capture_' + new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-') + '.png';
      cv.toBlob(async b => {
        const f = new File([b], fn, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f], title: fn });
        else { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = fn; a.click(); }
      });
    } catch (_) { window.print(); }
    finally { if (btn) btn.textContent = old; }
  }
});

document.addEventListener('click', function(e) {
  const btn = e.target.closest('button');
  if (btn && btn.textContent.includes('Capture')) {
    e.preventDefault();
    e.stopImmediatePropagation();
    window.ZOE_SHARED.snap(btn);
  }
}, true);
