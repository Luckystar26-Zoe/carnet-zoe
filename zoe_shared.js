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
      const dataUrl = cv.toDataURL('image/png');
      const fn = 'ZOE_Capture_' + new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-') + '.png';
      document.getElementById('zoe-snap-modal')?.remove();
      const m = document.createElement('div');
      m.id = 'zoe-snap-modal';
      m.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(2,6,23,.96);display:flex;flex-direction:column;padding:12px;overflow:auto';
      m.innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px;position:sticky;top:0;background:#020617;padding:8px;border-radius:8px">
        <button id="zoe-snap-cp" style="padding:8px 12px;border:0;border-radius:8px;background:#2563eb;color:#fff;font-weight:700">📋 Copier l'image</button>
        <button id="zoe-snap-sh" style="padding:8px 12px;border:0;border-radius:8px;background:#059669;color:#fff;font-weight:700">📤 Partager</button>
        <button onclick="document.getElementById('zoe-snap-modal').remove()" style="margin-left:auto;padding:8px 12px;border:0;border-radius:8px;background:#dc2626;color:#fff;font-weight:700">✖ Fermer</button>
      </div><img src="${dataUrl}" style="width:100%;height:auto;border-radius:8px;border:1px solid #334155">`;
      document.body.appendChild(m);
      document.getElementById('zoe-snap-cp').onclick = () => cv.toBlob(async b => {
        const bCp = document.getElementById('zoe-snap-cp');
        try {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': b })]);
          bCp.textContent = '✅ Image copiée !';
          setTimeout(() => bCp.textContent = "📋 Copier l'image", 2000);
        } catch (_) { bCp.textContent = '⚠️ Appui long sur image'; }
      });
      document.getElementById('zoe-snap-sh').onclick = () => cv.toBlob(async b => {
        const f = new File([b], fn, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f], title: fn });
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
