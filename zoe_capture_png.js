(() => {
  "use strict";

  
async function zoeInlineImagesForCapture(root) {
  if (!root) return;
  const imgs = Array.from(root.querySelectorAll("img"));
  await Promise.all(imgs.map(async (img) => {
    try {
      const u = new URL(img.getAttribute("src") || "", window.location.href);
      if (u.protocol === "data:") return;
      if (!img.crossOrigin && u.origin !== window.location.origin) {
        img.crossOrigin = "anonymous";
      }
      const res = await fetch(u.href, { mode: "cors", cache: "no-store" });
      if (!res.ok) return;
      const blob = await res.blob();
      const dataUrl = await new Promise((resolve, reject) => {
        const fr = new FileReader();
        fr.onload = () => resolve(fr.result);
        fr.onerror = reject;
        fr.readAsDataURL(blob);
      });
      if (typeof dataUrl === "string" && dataUrl.startsWith("data:")) {
        img.src = dataUrl;
      }
    } catch (_) {
      // Garde l'URL d'origine si fetch/CORS échoue
    }
  }));
}

async function zoeSafeInlineImgs(root) {
  if (!root) return;
  const imgs = Array.from(root.querySelectorAll('img'));
  await Promise.all(imgs.map(async (img) => {
    try {
      const rawSrc = img.getAttribute('src') || '';
      if (!rawSrc || rawSrc.startsWith('data:')) return;
      const url = new URL(rawSrc, window.location.href).href;
      const resp = await fetch(url, { mode: 'cors', cache: 'no-store' });
      if (!resp.ok) return;
      const blob = await resp.blob();
      const dataUrl = await new Promise((res, rej) => {
        const fr = new FileReader();
        fr.onload = () => res(fr.result);
        fr.onerror = rej;
        fr.readAsDataURL(blob);
      });
      if (typeof dataUrl === 'string' && dataUrl.startsWith('data:')) {
        img.setAttribute('src', dataUrl);
      }
    } catch (_) {}
  }));
}

async function captureTargetPng() {
  try { await zoeSafeInlineImgs(document.querySelector('main, .zoe-capture-target, #capture-target, body')); } catch (_) {}
  try { await zoeInlineImagesForCapture(document.querySelector('main, .zoe-capture-target, #capture-target, body')); } catch (_) {}
    const target = document.querySelector("main, .zoe-container, .container") || document.body;
    const width = Math.max(target.scrollWidth || 0, window.innerWidth);
    const height = Math.min(Math.max(target.scrollHeight || 0, window.innerHeight), 8192);

    const clone = target.cloneNode(true);
    clone.querySelectorAll("script, style[data-no-capture]").forEach((n) => n.remove());
    clone.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");

    const xhtml = new XMLSerializer().serializeToString(clone);
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">` +
      `<foreignObject width="100%" height="100%">${xhtml}</foreignObject></svg>`;

    const svgUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
    try {
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.decoding = "async";
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("SVG foreignObject bloqué par Safari"));
        el.src = svgUrl;
      });

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = getComputedStyle(document.body).backgroundColor || "#0b1118";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

      const blob = await await new Promise((resolve, reject) => {
    try {
      (() => { try { return canvas.toBlob((blob, 'image/png'); } catch (_) { try { const u = canvas.toDataURL('image/png'); const a = document.createElement('a'); a.href = u; a.download = 'carnet-zoe.png'; document.body.appendChild(a); a.click(); a.remove(); if (typeof (blob === 'function') (blob(null); } catch (e2) { throw e2; } } })() => {
        if (blob) return resolve(blob);
        reject(new Error('toBlob returned null'));
      }, 'image/png');
    } catch (e) {
      try {
        const dataUrl = canvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = 'carnet-zoe.png';
        document.body.appendChild(a);
        a.click();
        a.remove();
        resolve(null);
      } catch (_) {
        reject(e);
      }
    }
  });

      if (navigator.clipboard && window.ClipboardItem) {
        try {
          await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
          return "copied";
        } catch (_) {}
      }

      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `zoe-capture-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      return "downloaded";
    } finally {
      URL.revokeObjectURL(svgUrl);
    }
  }

  function injectCaptureButton() {
    if (document.getElementById("zoe-capture-png-btn")) return;
    const purgeBtn = Array.from(document.querySelectorAll("button,a")).find(
      (el) => /purger cache/i.test(el.textContent || "")
    );
    const bar = purgeBtn ? purgeBtn.parentElement : null;
    if (!bar) return;

    const btn = document.createElement("button");
    btn.id = "zoe-capture-png-btn";
    btn.type = "button";
    btn.textContent = "Capture PNG";
    if (purgeBtn) btn.className = purgeBtn.className;

    btn.addEventListener("click", async () => {
      const prev = "Capture PNG";
      btn.disabled = true;
      btn.textContent = "Capture…";
      try {
        const mode = await captureTargetPng();
        btn.textContent = mode === "copied" ? "Copié (Cmd+V)" : (mode === "downloaded" ? "PNG téléchargé" : "PNG prêt");
      } catch (err) {
        console.warn("[zoe_capture_png]", err);
        btn.textContent = "Erreur PNG";
      } finally {
        setTimeout(() => {
          btn.textContent = prev;
          btn.disabled = false;
        }, 2000);
      }
    });

    bar.insertBefore(btn, purgeBtn ? purgeBtn.nextSibling : null);
  }

  new MutationObserver(injectCaptureButton).observe(document.documentElement, { childList: true, subtree: true });
  injectCaptureButton();
})();
