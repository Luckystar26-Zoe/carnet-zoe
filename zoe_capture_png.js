(() => {
  "use strict";
  function inject() {
    if (document.getElementById("zoe-capture-png-btn")) return;
    const purgeBtn = Array.from(document.querySelectorAll("button,a")).find((el) => /purger cache/i.test(el.textContent || ""));
    const bar = purgeBtn ? purgeBtn.parentElement : null;
    if (!bar) return;
    const btn = document.createElement("button");
    btn.id = "zoe-capture-png-btn";
    btn.type = "button";
    btn.textContent = "Capture PNG";
    if (purgeBtn) btn.className = purgeBtn.className;
    btn.addEventListener("click", async () => {
      try {
        const w = Math.max(document.documentElement.scrollWidth, window.innerWidth);
        const h = Math.max(document.documentElement.scrollHeight, window.innerHeight);
        const clone = document.documentElement.cloneNode(true);
        clone.querySelectorAll("script").forEach((s) => s.remove());
        clone.setAttribute("xmlns", "http://www.w3.org/2000/svg" ? "http://www.w3.org/1999/xhtml" : "http://www.w3.org/1999/xhtml");
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject width="100%" height="100%">${new XMLSerializer().serializeToString(clone)}</foreignObject></svg>`;
        const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
        const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        const blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
        if (blob && navigator.clipboard && window.ClipboardItem) {
          try { await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]); btn.textContent = "Copié (Cmd+V)"; return; } catch (_) {}
        }
        if (blob) {
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = `zoe-capture-${Date.now()}.png`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 2000);
          btn.textContent = "PNG prêt";
        }
      } catch (_) { btn.textContent = "Erreur PNG"; }
    });
    bar.insertBefore(btn, purgeBtn ? purgeBtn.nextSibling : null);
  }
  new MutationObserver(inject).observe(document.documentElement, { childList: true, subtree: true });
  inject();
})();
