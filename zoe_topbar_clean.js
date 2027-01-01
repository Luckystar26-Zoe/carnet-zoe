(() => {
  if (window.__ZOE_TOPBAR_UNIFIED_V5__) return;
  window.__ZOE_TOPBAR_UNIFIED_V5__ = true;

  const TELEMETRY_KEY = "zoe_last_valid_telemetry_v1";
  const THEME_KEY = "zoe_theme";
  const DEFAULTS = Object.freeze({ soc: 100, soh: 81, odo: 162259 });
  const REPO = "carnet-zoe";

  const isLocal = ["127.0.0.1", "localhost"].includes(location.hostname);
  const carnetBase = isLocal && REPO === "carnet-zoe" ? "./" : "./";
  const plannerBase = isLocal && REPO === "zoe-planner-pro" ? "./" : "https://luckystar26-zoe.github.io/zoe-planner-pro/";

  const LINKS = [
    { label: "Template", href: carnetBase + "template.html" },
    { label: "Planner", href: carnetBase + "index.html" },
    { label: "Carnet", href: carnetBase + "carnet.html" },
    { label: "Éditeur", href: plannerBase + "editeur.html" },
    { label: "Widgets", href: carnetBase + "widgets.html" },
    { label: "Multitool", href: plannerBase + "multitool-host.html" }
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
      host.id = "zoe-topbar-slot";
      document.body.prepend(host);
    }
    document.querySelectorAll("#zoe-topbar-slot").forEach((el, i) => { if (i > 0) el.remove(); });

    const currentFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const t = readTelemetry();
    const savedMode = (() => { try { return localStorage.getItem(THEME_KEY) || "auto"; } catch (_) { return "auto"; } })();

    host.innerHTML = `
      <header class="zoe-topbar">
        <nav class="zoe-nav" aria-label="Navigation principale">
          ${LINKS.map((l) => {
            const targetFile = l.href.split("/").pop().toLowerCase();
            const active = targetFile === currentFile && (isLocal || l.href.startsWith(REPO === "carnet-zoe" ? "https://luckystar26-zoe.github.io/carnet-zoe/" : "https://luckystar26-zoe.github.io/zoe-planner-pro/"));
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

(() => {
  if (document.querySelector('script[src*=zoe_capture_png]')) return;
  const s = document.createElement('script');
  s.src = './zoe_capture_png.js';
  document.head.appendChild(s);
})();
