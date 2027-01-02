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
      host.id = "zoe-topbar-slot";
      document.body.prepend(host);
    }
    document.querySelectorAll("#zoe-topbar-slot").forEach((el, i) => { if (i > 0) el.remove(); });

    const current = (location.pathname.split("/").pop() || "template.html").toLowerCase();
    const t = readTelemetry();
    const savedMode = (() => { try { return localStorage.getItem(THEME_KEY) || "auto"; } catch (_) { return "auto"; } })();

    host.innerHTML = `
      <header class="zoe-topbar">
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
/* zoe-topbar-inline-style */
(() => {
  if (document.getElementById("zoe-topbar-inline-style")) return;
  const st = document.createElement("style");
  st.id = "zoe-topbar-inline-style";
  st.textContent = `
    #zoe-topbar-slot { display: block !important; width: 100% !important; min-height: 52px !important; }
    header.zoe-topbar { display: flex !important; align-items: center !important; justify-content: space-between !important; flex-wrap: wrap !important; gap: 10px 16px !important; min-height: 52px !important; padding: 6px 14px !important; box-sizing: border-box !important; }
    header.zoe-topbar .zoe-nav { display: flex !important; align-items: center !important; flex-wrap: wrap !important; gap: 8px 14px !important; }
    header.zoe-topbar .zoe-nav a, header.zoe-topbar a { display: inline-flex !important; align-items: center !important; padding: 4px 8px !important; text-decoration: none !important; white-space: nowrap !important; }
    header.zoe-topbar .zoe-actions { display: flex !important; align-items: center !important; flex-wrap: wrap !important; gap: 8px !important; }
  `;
  (document.head || document.documentElement).appendChild(st);
})();


/* ZOE_ABRP_SECURE_IMPORT */
(() => {
  const STORAGE_KEY = "zoe_abrp_creds_v1";

  function parseCreds(rawText) {
    const out = { apiKey: "", userToken: "" };
    const txt = String(rawText || "").trim();
    if (!txt) return out;

    try {
      const obj = JSON.parse(txt);
      out.apiKey = String(obj.apiKey || obj.api_key || obj.ABRP_API_KEY || "").trim();
      out.userToken = String(obj.userToken || obj.user_token || obj.token || obj.ABRP_USER_TOKEN || "").trim();
      return out;
    } catch (_) {}

    for (const line of txt.split(/\r?\n/)) {
      const clean = line.replace(/^export\s+/, "").trim();
      if (!clean || clean.startsWith("#")) continue;
      const m = clean.match(/^([A-Za-z0-9_]+)\s*=\s*(.+)$/);
      if (m) {
        const k = m[1].toLowerCase();
        const v = m[2].trim().replace(/^["']|["']$/g, "");
        if (k.includes("api") && k.includes("key")) out.apiKey = v;
        if (k.includes("token")) out.userToken = v;
      } else if (!out.userToken) {
        out.userToken = clean.replace(/^["']|["']$/g, "");
      }
    }
    return out;
  }

  function saveCreds({ apiKey, userToken }, persist = false) {
    const payload = JSON.stringify({
      apiKey: String(apiKey || "").trim(),
      userToken: String(userToken || "").trim()
    });
    sessionStorage.setItem(STORAGE_KEY, payload);
    if (persist) {
      localStorage.setItem(STORAGE_KEY, payload);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  function loadCreds() {
    const raw = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY) || "";
    if (!raw) return { apiKey: "", userToken: "" };
    try {
      return parseCreds(raw);
    } catch (_) {
      return { apiKey: "", userToken: "" };
    }
  }

  function clearCreds() {
    sessionStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_KEY);
  }

  function openSecureImportModal() {
    if (document.getElementById("zoe-abrp-modal")) return;
    const current = loadCreds();

    const backdrop = document.createElement("div");
    backdrop.id = "zoe-abrp-modal";
    backdrop.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px;";
    backdrop.innerHTML = `
      <div style="width:100%;max-width:440px;background:#0f172a;color:#e5e7eb;border:1px solid #334155;border-radius:12px;padding:18px;font-family:system-ui,-apple-system,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.5)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <strong style="font-size:15px">Import sécurisé ABRP</strong>
          <button type="button" id="abrp-close" style="background:none;border:none;color:#94a3b8;font-size:18px;cursor:pointer">×</button>
        </div>
        <p style="margin:0 0 12px;font-size:12px;color:#94a3b8">
          Stockage local uniquement (jamais envoyé sur GitHub). Choisis un fichier .env/.json/.txt ou saisis tes clés.
        </p>
        <label style="display:block;font-size:12px;margin-bottom:6px">Fichier local (.env, .json, .txt)</label>
        <input type="file" id="abrp-file" accept=".env,.json,.txt,text/plain" style="width:100%;margin-bottom:12px;font-size:12px">
        <label style="display:block;font-size:12px;margin-bottom:4px">API Key</label>
        <input type="password" id="abrp-api" autocomplete="off" spellcheck="false" value="${current.apiKey.replace(/"/g, "&quot;")}" style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;margin-bottom:10px">
        <label style="display:block;font-size:12px;margin-bottom:4px">User Token</label>
        <input type="password" id="abrp-tok" autocomplete="off" spellcheck="false" value="${current.userToken.replace(/"/g, "&quot;")}" style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;margin-bottom:12px">
        <label style="display:flex;align-items:center;gap:8px;font-size:12px;margin-bottom:14px;cursor:pointer">
          <input type="checkbox" id="abrp-persist" ${localStorage.getItem(STORAGE_KEY) ? "checked" : ""}>
          Mémoriser dans ce navigateur (sinon session uniquement)
        </label>
        <div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap">
          <button type="button" id="abrp-clear" style="padding:8px 12px;border-radius:8px;border:1px solid #7f1d1d;background:#450a0a;color:#fecaca;cursor:pointer">Effacer</button>
          <div style="display:flex;gap:8px">
            <button type="button" id="abrp-save" style="padding:8px 14px;border-radius:8px;border:none;background:#2563eb;color:#fff;font-weight:600;cursor:pointer">Importer</button>
          </div>
        </div>
      </div>
    `;

    const close = () => backdrop.remove();
    backdrop.querySelector("#abrp-close").onclick = close;
    backdrop.onclick = (e) => { if (e.target === backdrop) close(); };

    backdrop.querySelector("#abrp-file").onchange = async (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const parsed = parseCreds(await f.text());
      if (parsed.apiKey) backdrop.querySelector("#abrp-api").value = parsed.apiKey;
      if (parsed.userToken) backdrop.querySelector("#abrp-tok").value = parsed.userToken;
    };

    backdrop.querySelector("#abrp-save").onclick = () => {
      saveCreds({
        apiKey: backdrop.querySelector("#abrp-api").value,
        userToken: backdrop.querySelector("#abrp-tok").value
      }, backdrop.querySelector("#abrp-persist").checked);
      window.dispatchEvent(new CustomEvent("zoe:abrp-creds-updated", { detail: loadCreds() }));
      close();
    };

    backdrop.querySelector("#abrp-clear").onclick = () => {
      clearCreds();
      window.dispatchEvent(new CustomEvent("zoe:abrp-creds-updated", { detail: { apiKey: "", userToken: "" } }));
      close();
    };

    document.body.appendChild(backdrop);
  }

  function injectTopbarButton() {
    const slot = document.getElementById("zoe-topbar-slot") || document.querySelector("header, nav");
    if (!slot || document.getElementById("zoe-abrp-import-btn")) return;
    const btn = document.createElement("button");
    btn.id = "zoe-abrp-import-btn";
    btn.type = "button";
    btn.textContent = "Clés ABRP";
    btn.title = "Importer ou effacer API Key et Token ABRP localement";
    btn.style.cssText = "margin-left:8px;padding:4px 10px;border-radius:6px;border:1px solid #3b82f6;background:#1e3a8a;color:#eff6ff;font-size:12px;cursor:pointer;";
    btn.onclick = openSecureImportModal;
    slot.appendChild(btn);
  }

  window.ZOE_ABRP_AUTH = {
    get: loadCreds,
    set: saveCreds,
    clear: clearCreds,
    parse: parseCreds,
    openModal: openSecureImportModal
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectTopbarButton);
  } else {
    injectTopbarButton();
  }
  new MutationObserver(injectTopbarButton).observe(document.documentElement, { childList: true, subtree: true });
})();
