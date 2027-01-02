(() => {
  if (window.__ZOE_TOPBAR_UNIFIED_V5__) return;
  window.__ZOE_TOPBAR_UNIFIED_V5__ = true;

  const TELEMETRY_KEY = "zoe_last_valid_telemetry_v1";
  const THEME_KEY = "zoe_theme";
  const DEFAULTS = Object.freeze({ soc: 100, soh: 81, odo: 162259 });

  const LINKS = [
    { label: "Template", href: "template.html" },
    { label: "Planner", href: "index.html" },
    { label: "Carnet", href: "carnet.html" },
    { label: "Éditeur", href: "editeur.html" },
    { label: "Widgets", href: "widgets.html" },
    { label: "Multitool", href: "./multitool-inline.html" }
  ];

  const toNum = (v, min, max) => {
    if (v === null || v === undefined || v === "") return null;
    const n = Number(String(v).replace(",", ".").replace(/\s+/g, ""));
    return Number.isFinite(n) && n >= min && n <= max ? n : null;
  };

  function readTelemetry() {
    try {
      const raw = JSON.parse(localStorage.getItem(TELEMETRY_KEY) || "{}");
      return {
        soc: toNum(raw.soc, 0, 100) ?? DEFAULTS.soc,
        soh: toNum(raw.soh, 1, 100) ?? DEFAULTS.soh,
        odo: toNum(raw.odo ?? raw.odometre_km, 0, 999999) ?? DEFAULTS.odo
      };
    } catch (_) {
      return { ...DEFAULTS };
    }
  }

  function resolveTheme(mode) {
    if (mode === "light" || mode === "dark") return mode;
    try { return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"; }
    catch (_) { return "dark"; }
  }

  function applyTheme(mode) {
    const val = ["auto", "light", "dark"].includes(mode) ? mode : "auto";
    try { localStorage.setItem(THEME_KEY, val); } catch (_) {}
    const eff = resolveTheme(val);
    document.documentElement.dataset.theme = eff;
    document.documentElement.dataset.zoeThemeMode = val;
    document.documentElement.style.colorScheme = eff;
    const sel = document.getElementById("zoe-theme-select");
    if (sel && sel.value !== val) sel.value = val;
  }

  async function purgeCacheAndReload() {
    try {
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ("serviceWorker" in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
    } catch (_) {}
    const u = new URL(location.href);
    u.searchParams.set("_zoe_purge", String(Date.now()));
    location.replace(u.toString());
  }

  function render() {
    let host = document.getElementById("zoe-topbar-slot");
    if (!host) {
      host = document.createElement("div");
      host.id = "zoe-topbar-slot"; host.removeAttribute("hidden"); host.removeAttribute("aria-hidden"); host.style.display = "";
      document.body.prepend(host);
    }
    document.querySelectorAll("#zoe-topbar-slot").forEach((el, i) => { if (i > 0) el.remove(); });

    const current = (location.pathname.split("/").pop() || "template.html").toLowerCase();
    const t = readTelemetry();
    const savedMode = (() => { try { return localStorage.getItem(THEME_KEY) || "auto"; } catch (_) { return "auto"; } })();

    host.innerHTML = `
      <header class="zoe-topbar">
        <nav class="zoe-nav" aria-label="Navigation principale">
          ${LINKS.map((l) => {
            const active = l.href.toLowerCase() === current;
            return `<a href="${l.href}" ${active ? 'aria-current="page"' : ""}>${l.label}</a>`;
          }).join("")}
        </nav>
        <div class="zoe-actions">
          <button type="button" class="zoe-btn" id="zoe-btn-refresh">Actualiser</button>
          <select id="zoe-theme-select" class="zoe-select" aria-label="Thème">
            <option value="auto">Auto</option>
            <option value="dark">Sombre</option>
            <option value="light">Clair</option>
          </select>
          <button type="button" class="zoe-btn zoe-btn-warn" id="zoe-btn-purge">Purger Cache</button>
          <span class="zoe-pill" id="zoe-telemetry-pill">${Math.round(t.soc)}% · SOH ${Math.round(t.soh)}% · ${Math.round(t.odo).toLocaleString("fr-FR")} km</span>
        </div>
      </header>
    `;

    applyTheme(savedMode);
    document.getElementById("zoe-btn-refresh")?.addEventListener("click", () => location.reload());
    document.getElementById("zoe-btn-purge")?.addEventListener("click", purgeCacheAndReload);
    document.getElementById("zoe-theme-select")?.addEventListener("change", (e) => applyTheme(e.target.value));
  }

  window.ZoeTopbar = {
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
      return next;
    }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render, { once: true });
  else render();
})();
/* zoe-topbar-clean-css */
(() => {
  if (document.getElementById("zoe-topbar-clean-css")) return;
  const st = document.createElement("style");
  st.id = "zoe-topbar-clean-css";
  st.textContent = `
    #zoe-topbar-slot { display: block !important; width: 100% !important; min-height: 52px !important; }
    header.zoe-topbar { display: flex !important; align-items: center !important; justify-content: space-between !important; flex-wrap: wrap !important; gap: 10px 16px !important; min-height: 52px !important; padding: 6px 14px !important; box-sizing: border-box !important; }
    header.zoe-topbar .zoe-nav { display: flex !important; align-items: center !important; flex-wrap: wrap !important; gap: 8px 14px !important; }
    header.zoe-topbar .zoe-nav a, header.zoe-topbar a { display: inline-flex !important; align-items: center !important; padding: 4px 8px !important; text-decoration: none !important; white-space: nowrap !important; }
    header.zoe-topbar .zoe-actions { display: flex !important; align-items: center !important; flex-wrap: wrap !important; gap: 8px !important; }
  `;
  (document.head || document.documentElement).appendChild(st);
})();
