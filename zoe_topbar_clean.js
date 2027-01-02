(() => {
  if (window.__ZOE_TOPBAR_CLEAN_V2__) return;
  window.__ZOE_TOPBAR_CLEAN_V2__ = true;

  const TELEMETRY_KEY = "zoe_last_valid_telemetry_v1";
  const THEME_KEY = "zoe_theme";
  const DEFAULTS = Object.freeze({ soc: 99, soh: 81, odo: 162259 });

  const LINKS = Object.freeze([
    { label: "Template", href: "./template.html" },
    { label: "Planner", href: "./index.html" },
    { label: "Carnet", href: "./carnet.html" },
    { label: "Éditeur", href: "./editeur.html" },
    { label: "Widgets", href: "./widgets.html" },
    { label: "Multitool", href: "./multitool-inline.html" }
  ]);

  const LEGACY_SELECTORS = "#zoe-unified-topbar, #zoe-top-bar, #zoe-common-nav, .zoe-topbar, .zoe-top-links, header.topbar, nav.zoe-nav";

  const toNum = (v, min, max) => {
    const n = Number(v);
    return Number.isFinite(n) && n >= min && n <= max ? n : null;
  };

  const readTelemetry = () => {
    try {
      const d = JSON.parse(localStorage.getItem(TELEMETRY_KEY) || "{}");
      return {
        soc: toNum(d.soc, 0, 100) ?? DEFAULTS.soc,
        soh: toNum(d.soh, 1, 100) ?? DEFAULTS.soh,
        odo: toNum(d.odo ?? d.odometre_km, 0, 999999) ?? DEFAULTS.odo
      };
    } catch (_) {
      return { ...DEFAULTS };
    }
  };

  const resolveTheme = (mode) => {
    if (mode === "light" || mode === "dark") return mode;
    try {
      return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    } catch (_) {
      return "dark";
    }
  };

  const applyTheme = (mode) => {
    const val = ["auto", "light", "dark"].includes(mode) ? mode : "auto";
    try { localStorage.setItem(THEME_KEY, val); } catch (_) {}
    const eff = resolveTheme(val);
    document.documentElement.dataset.theme = eff;
    document.documentElement.dataset.zoeThemeMode = val;
    document.documentElement.style.colorScheme = eff;
    const sel = document.getElementById("zoe-theme-select");
    if (sel && sel.value !== val) sel.value = val;
  };

  const purgeKeepCore = async () => {
    try {
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ("serviceWorker" in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
      sessionStorage.clear();
      const keep = new Set(["zoe_theme", "zoe_last_valid_soc", "zoe_unified_data_v1", TELEMETRY_KEY]);
      Object.keys(localStorage).forEach((k) => {
        if (/^(zoe_|sw_|cache_|workbox)/i.test(k) && !keep.has(k)) localStorage.removeItem(k);
      });
    } catch (_) {}
    const u = new URL(location.href);
    u.searchParams.set("_zoe_refresh", String(Date.now()).slice(-6));
    location.replace(u.toString());
  };

  const captureView = () => {
    const bar = document.getElementById("zoe-topbar-clean");
    if (typeof window.html2canvas === "function") {
      window.html2canvas(document.body, {
        ignoreElements: (el) => el === bar || el.tagName === "IFRAME"
      }).then((canvas) => {
        canvas.toBlob((blob) => {
          if (!blob) return;
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = `ZOE_${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}.png`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        }, "image/png");
      }).catch(() => window.print());
      return;
    }
    window.print();
  };

  const dedupSlotsAndLegacy = (keepHost) => {
    document.querySelectorAll("#zoe-topbar-slot").forEach((el) => {
      if (el !== keepHost) el.remove();
    });
    document.querySelectorAll(LEGACY_SELECTORS).forEach((el) => {
      if (keepHost && keepHost.contains(el)) return;
      el.remove();
    });
  };

  const guard = window.zoeCreateGuard
    ? window.zoeCreateGuard(() => renderBar(), { debounceMs: 220, maxAttempts: 6 })
    : { schedule: () => renderBar() };

  const renderBar = () => {
    if (!document.body) return;
    let host = document.getElementById("zoe-topbar-slot");
    if (!host) {
      host = document.createElement("div");
      host.id = "zoe-topbar-slot";
      (document.querySelector(".wrap") || document.body).prepend(host);
    }
    host.removeAttribute("hidden");
    host.style.display = "block";
    dedupSlotsAndLegacy(host);

    const existingNav = host.querySelector("#zoe-topbar-clean");
    if (existingNav && existingNav.querySelectorAll("a").length === LINKS.length) return;

    const current = (location.pathname.split("/").pop() || "template.html").toLowerCase();
    const hash = location.hash || "";
    const t = readTelemetry();
    let savedMode = "auto";
    try { savedMode = localStorage.getItem(THEME_KEY) || "auto"; } catch (_) {}

    host.innerHTML = `
      <nav id="zoe-topbar-clean" aria-label="Navigation principale" style="position:sticky;top:0;z-index:50;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;margin-bottom:14px;border:1px solid var(--zoe-border);border-radius:var(--zoe-radius);background:var(--zoe-surface);">
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${LINKS.map((l) => {
            const active = l.href.slice(2).toLowerCase() === current;
            const target = l.href + hash;
            return `<a href="${target}" ${active ? 'aria-current="page"' : ""} style="padding:5px 9px;border-radius:var(--zoe-radius);text-decoration:none;font-size:12px;font-weight:600;border:1px solid var(--zoe-border);background:${active ? "var(--zoe-accent)" : "var(--zoe-surface-2)"};color:${active ? "#fff" : "var(--zoe-text)"};">${l.label}</a>`;
          }).join("")}
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
          <span id="zoe-telemetry-pill" style="font-size:12px;font-weight:600;padding:4px 8px;border-radius:var(--zoe-radius);background:var(--zoe-surface-2);border:1px solid var(--zoe-border);">${Math.round(t.soc)}% · SOH ${Math.round(t.soh)}% · ${Math.round(t.odo).toLocaleString("fr-FR")} km</span>
          <select id="zoe-theme-select" aria-label="Mode d'affichage" style="padding:5px 8px;border-radius:var(--zoe-radius);border:1px solid var(--zoe-border);background:var(--zoe-surface-2);color:var(--zoe-text);font-size:12px;">
            <option value="auto">Auto</option>
            <option value="light">Jour</option>
            <option value="dark">Nuit</option>
          </select>
          <button type="button" id="zoe-btn-capture" style="padding:5px 9px;border-radius:var(--zoe-radius);border:1px solid var(--zoe-border);background:var(--zoe-surface-2);color:var(--zoe-text);font-size:12px;cursor:pointer;">Capture</button>
          <button type="button" id="zoe-btn-reload" style="padding:5px 9px;border-radius:var(--zoe-radius);border:1px solid var(--zoe-border);background:var(--zoe-surface-2);color:var(--zoe-text);font-size:12px;cursor:pointer;">Actualiser</button>
          <button type="button" id="zoe-btn-purge" style="padding:5px 9px;border-radius:var(--zoe-radius);border:1px solid var(--zoe-border);background:var(--zoe-surface-2);color:var(--zoe-text);font-size:12px;cursor:pointer;">Purger cache</button>
        </div>
      </nav>
    `;

    const sel = document.getElementById("zoe-theme-select");
    sel.value = savedMode;
    sel.addEventListener("change", () => applyTheme(sel.value));
    document.getElementById("zoe-btn-capture").addEventListener("click", captureView);
    document.getElementById("zoe-btn-reload").addEventListener("click", () => location.reload());
    document.getElementById("zoe-btn-purge").addEventListener("click", purgeKeepCore);
    applyTheme(savedMode);
  };

  window.ZoeTopbarClean = {
    setTelemetry(payload = {}) {
      const prev = readTelemetry();
      const next = {
        soc: toNum(payload.soc, 0, 100) ?? prev.soc,
        soh: toNum(payload.soh, 1, 100) ?? prev.soh,
        odo: toNum(payload.odo ?? payload.odometre_km, 0, 999999) ?? prev.odo
      };
      try { localStorage.setItem(TELEMETRY_KEY, JSON.stringify(next)); } catch (_) {}
      const pill = document.getElementById("zoe-telemetry-pill");
      if (pill) pill.textContent = `${Math.round(next.soc)}% · SOH ${Math.round(next.soh)}% · ${Math.round(next.odo).toLocaleString("fr-FR")} km`;
    }
  };

  const boot = () => {
    renderBar();
    const obs = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const n of m.removedNodes) {
          if (n.nodeType === 1 && (n.id === "zoe-topbar-slot" || n.id === "zoe-topbar-clean")) {
            guard.schedule(180);
            return;
          }
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();


/* ZOE_TOPBAR_SWEEP_V1 */
(() => {
  let passes = 0;
  const sweep = () => {
    passes += 1;
    const keep = document.getElementById("zoe-topbar-slot");
    document.querySelectorAll("#zoe-nav-st, #zoe-unified-topbar, #zoe-top-bar, #zoe-common-nav, .zoe-top-links, nav.zoe-top-links, .zoe-topbar").forEach((el) => {
      if (keep && keep.contains(el)) return;
      el.remove();
    });
    if (passes < 8) setTimeout(sweep, 400);
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(sweep, 150), { once: true });
  } else {
    setTimeout(sweep, 150);
  }
})();
