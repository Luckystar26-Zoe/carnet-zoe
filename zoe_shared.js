
/* ZOE_KILL_LEGACY_NAV_IMMEDIATE */
(() => {
  const drop = () => {
    document.querySelectorAll('#zoe-nav-st, #zoe-unified-topbar, #zoe-top-bar, #zoe-common-nav, .zoe-top-links, nav.zoe-top-links, header.zoe-topbar').forEach((el) => {
      if (!el.closest('#zoe-topbar-slot')) el.remove();
    });
  };
  drop();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', drop, { once: true });
  }
})();

/* ZOE_SHARED_SAFE_V1 */
if (window.__ZOE_SHARED_SAFE_V1__) { /* skip duplicate shared init */ } else {
window.__ZOE_SHARED_SAFE_V1__ = true;
window.ZOE_AVAILABLE_LOGOS = {"alpine": "alpine.png", "charge-elec": "charge-elec.png", "chargepoint": "chargepoint.png", "fastned": "fastned.png", "intermarche": "intermarche.png", "ionity": "ionity.png", "leplein": "leplein.png", "lidl": "lidl.png", "pluginn": "pluginn.png", "powerdot": "powerdot.png", "renault": "renault.png", "sowatt": "sowatt.png", "tesla": "tesla.png", "aire": "aire.svg", "atlante": "atlante.svg", "auchan": "auchan.svg", "borne": "borne.svg", "carrefour": "carrefour.svg", "commerce": "commerce.svg", "domicile": "domicile.svg", "freshmile": "freshmile.svg", "izivia": "izivia.svg", "leclerc": "leclerc.svg", "mairie": "mairie.svg", "restaurant": "restaurant.svg", "superu": "superu.svg"};
(() => {
  const MAP = window.ZOE_AVAILABLE_LOGOS || {};
  const RULES = [
    [/domicile/i, 'domicile'],
    [/mairie/i, 'mairie'],
    [/lidl/i, 'lidl'],
    [/intermarch/i, 'intermarche'],
    [/sowatt/i, 'sowatt'],
    [/restaurant|pétrin|petrin/i, 'restaurant'],
    [/tesla/i, 'tesla'],
    [/alpine/i, 'alpine'],
    [/le\s*plein|decathlon/i, 'leplein'],
    [/pluginn|plug\s*inn/i, 'pluginn'],
    [/powerdot/i, 'powerdot'],
    [/freshmile/i, 'freshmile'],
    [/izivia/i, 'izivia'],
    [/atlante/i, 'atlante'],
    [/renault/i, 'renault'],
  ];
  function hydrate() {
    document.querySelectorAll('table tbody tr').forEach((tr) => {
      const cell = tr.children[1] || tr.querySelector('td');
      if (!cell || cell.querySelector('.zoe-logos-strip')) return;
      const txt = (cell.textContent || '').trim();
      const hits = [];
      for (const [re, key] of RULES) {
        if (re.test(txt) && MAP[key]) hits.push(MAP[key]);
      }
      if (!hits.length) return;
      const strip = document.createElement('span');
      strip.className = 'zoe-logos-strip';
      hits.forEach((fname) => {
        const img = document.createElement('img');
        img.src = './logos/' + fname;
        img.alt = fname;
        img.addEventListener('error', () => img.remove(), { once: true });
        strip.appendChild(img);
      });
      cell.appendChild(strip);
    });
  }
  const run = () => { hydrate(); setTimeout(hydrate, 120); setTimeout(hydrate, 400); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
  document.addEventListener('change', (e) => { if (e.target && e.target.tagName === 'SELECT') run(); });
})();

/* ZOE_SHARED_LOCAL_LOGOS_V1 */
window.ZOE_AVAILABLE_LOGOS = {"alpine": "alpine.png", "charge-elec": "charge-elec.png", "chargepoint": "chargepoint.png", "fastned": "fastned.png", "intermarche": "intermarche.png", "ionity": "ionity.png", "leplein": "leplein.png", "lidl": "lidl.png", "pluginn": "pluginn.png", "powerdot": "powerdot.png", "renault": "renault.png", "sowatt": "sowatt.png", "tesla": "tesla.png", "aire": "aire.svg", "atlante": "atlante.svg", "auchan": "auchan.svg", "borne": "borne.svg", "carrefour": "carrefour.svg", "commerce": "commerce.svg", "domicile": "domicile.svg", "freshmile": "freshmile.svg", "izivia": "izivia.svg", "leclerc": "leclerc.svg", "mairie": "mairie.svg", "restaurant": "restaurant.svg", "superu": "superu.svg"};
(() => {
  const MAP = window.ZOE_AVAILABLE_LOGOS || {};
  const RULES = [
    [/domicile/i, 'domicile'],
    [/mairie/i, 'mairie'],
    [/lidl/i, 'lidl'],
    [/intermarch/i, 'intermarche'],
    [/sowatt/i, 'sowatt'],
    [/restaurant|pétrin|petrin/i, 'restaurant'],
    [/tesla|supercharger/i, 'tesla'],
    [/alpine/i, 'alpine'],
    [/le\s*plein|decathlon/i, 'leplein'],
    [/pluginn|plug\s*inn/i, 'pluginn'],
    [/powerdot/i, 'powerdot'],
    [/freshmile/i, 'freshmile'],
    [/izivia/i, 'izivia'],
    [/atlante/i, 'atlante'],
    [/renault/i, 'renault'],
  ];
  function hydrateAllTrips() {
    document.querySelectorAll('table tbody tr').forEach((tr) => {
      const cell = tr.children[1] || tr.querySelector('td');
      if (!cell || cell.querySelector('.zoe-logos-strip')) return;
      const txt = (cell.textContent || '').trim();
      const hits = [];
      for (const [re, key] of RULES) {
        if (re.test(txt) && MAP[key] && !hits.includes(MAP[key])) hits.push(MAP[key]);
      }
      if (!hits.length) return;
      const strip = document.createElement('span');
      strip.className = 'zoe-logos-strip';
      strip.style.cssText = 'display:inline-flex;align-items:center;gap:6px;background:#fff;padding:2px 6px;margin-left:8px;vertical-align:middle;';
      hits.forEach((fname) => {
        const img = document.createElement('img');
        img.src = './logos/' + fname;
        img.alt = fname;
        img.style.cssText = 'height:20px;width:auto;max-width:none;object-fit:contain;border:0;box-shadow:none;';
        img.addEventListener('error', () => img.remove(), { once: true });
        strip.appendChild(img);
      });
      cell.appendChild(strip);
    });
  }
  const schedule = () => { hydrateAllTrips(); setTimeout(hydrateAllTrips, 120); setTimeout(hydrateAllTrips, 400); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule, { once: true });
  else schedule();
  document.addEventListener('change', (e) => { if (e.target && e.target.tagName === 'SELECT') schedule(); });
})();
/* END_ZOE_SHARED_LOCAL_LOGOS_V1 */

/* ZOE_ABRP_GUARD_V1 */
(function(){
  if (window.__ZOE_ABRP_GUARD_V1__) return; window.__ZOE_ABRP_GUARD_V1__ = true;
  window.ZOE_SAFE_SOC = function(v){
    var n = Number(v), prev = Number(localStorage.getItem('zoe_last_valid_soc')||0);
    if (Number.isFinite(n) && n > 0){ localStorage.setItem('zoe_last_valid_soc', String(n)); return n; }
    return prev > 0 ? prev : null;
  };
  var el = document.getElementById('zoe-nav-st');
  if (el && /0\s*%/.test(el.textContent||'')){ var s = window.ZOE_SAFE_SOC(0); if (s) el.textContent = el.textContent.replace(/0\s*%/, s+'%'); }
})();

/* ZOE_UI_CONTROLS_V3 */
(function () {
  try {
    if (window.__ZOE_UI_CONTROLS_V3__) return;
    window.__ZOE_UI_CONTROLS_V3__ = true;
    window.__ZOE_UI_CONTROLS_V2__ = true;

    function readTheme() {
      try { return localStorage.getItem("zoe_theme") || "auto"; } catch (_) { return "auto"; }
    }
    function applyTheme(mode) {
      var m = (mode === "light" || mode === "dark") ? mode : "auto";
      try { localStorage.setItem("zoe_theme", m); } catch (_) {}
      var eff = m === "auto"
        ? (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark")
        : m;
      document.documentElement.dataset.theme = eff;
      document.documentElement.style.colorScheme = eff;
    }
    function findTopBar() {
      var cands = []; // disabled by ZOE_DISABLE_LEGACY_BAR_IN_SHARED
      for (var i = 0; i < cands.length; i++) {
        var el = cands[i];
        var r = el.getBoundingClientRect();
        if (r.height > 0 && r.height < 140 && r.y < 180) return el;
      }
      return null;
    }
    function mount() {
      applyTheme(readTheme());
      var host = findTopBar();
      if (!host) return;

      var wrap = document.getElementById("zoe-ui-controls");
      if (!wrap) {
        wrap = document.createElement("div");
        wrap.id = "zoe-ui-controls";
        wrap.style.cssText = "display:inline-flex;align-items:center;gap:8px;margin-left:auto;flex-shrink:0;";
      }

      var sel = document.getElementById("zoe-th-sel");
      if (!sel) {
        sel = document.createElement("select");
        sel.id = "zoe-th-sel";
        sel.setAttribute("aria-label", "Mode d affichage");
        [["auto", "Auto"], ["light", "Clair"], ["dark", "Sombre"]].forEach(function (o) {
          var opt = document.createElement("option");
          opt.value = o[0];
          opt.textContent = o[1];
          sel.appendChild(opt);
        });
        sel.addEventListener("change", function () { applyTheme(sel.value); });
      }
      sel.value = readTheme();

      var btn = document.getElementById("zoe-cap-btn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.id = "zoe-cap-btn";
        btn.textContent = "Capture";
        btn.addEventListener("click", function () {
          if (typeof window.html2canvas === "function") {
            window.html2canvas(document.body).then(function (c) {
              var a = document.createElement("a");
              a.download = "zoe-capture.png";
              a.href = c.toDataURL();
              a.click();
            });
          } else {
            /* print désactivé pour Capture */
          }
        });
      }

      var st = document.getElementById("zoe-nav-st");
      if (!st) {
        st = document.createElement("span");
        st.id = "zoe-nav-st";
      }
      st.style.cssText = "white-space:nowrap;flex-shrink:0;max-width:none;overflow:visible;font-size:12px;";
      function renderAbrp(socVal, sohVal, odoVal) {
        var parts = [];
        var s = Number(socVal);
        if (Number.isFinite(s) && s > 0) parts.push(Math.round(s) + "%");
        else parts.push("--%");
        var soh = (sohVal != null && sohVal !== "") ? sohVal : 81;
        parts.push("SOH " + soh + "%");
        var odo = (odoVal != null && odoVal !== "") ? Number(odoVal) : 162259;
        if (Number.isFinite(odo) && odo > 0) parts.push(odo.toLocaleString("fr-FR") + " km");
        st.textContent = parts.join(" · ");
      }
      var soc = null;
      try { soc = localStorage.getItem("zoe_last_valid_soc"); } catch (_) {}
      renderAbrp(soc, 81, 162259);
      fetch("./etat_vehicule.json", { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d || typeof d !== "object") return;
          var s = Number(d.soc != null ? d.soc : d.soc_pct);
          if (Number.isFinite(s) && s > 0) {
            try { localStorage.setItem("zoe_last_valid_soc", String(s)); } catch (_) {}
            soc = s;
          }
          var soh = d.soh != null ? d.soh : d.soh_pct;
          var odo = d.odometre_km != null ? d.odometre_km : (d.odometer_km != null ? d.odometer_km : d.km);
          renderAbrp(soc, soh, odo);
        })
        .catch(function () {});

      var refBtn = document.getElementById("zoe-refresh-btn");
      if (!refBtn) {
        refBtn = document.createElement("button");
        refBtn.type = "button";
        refBtn.id = "zoe-refresh-btn";
        refBtn.textContent = "Actualiser";
        refBtn.style.cssText = "white-space:nowrap;flex-shrink:0;cursor:pointer;";
        refBtn.addEventListener("click", function () {
          (async function () {
            try {
              if ("serviceWorker" in navigator) {
                var regs = await navigator.serviceWorker.getRegistrations();
                await Promise.all(regs.map(function (r) { return r.unregister(); }));
              }
              if ("caches" in window) {
                var keys = await caches.keys();
                await Promise.all(keys.map(function (k) { return caches.delete(k); }));
              }
            } catch (_) {}
            var u = new URL(location.href);
            u.searchParams.set("v", String(Date.now()));
            location.replace(u.toString());
          })();
        });
      }
      wrap.append(refBtn, sel, btn, st);
      if (wrap.parentElement !== host) host.appendChild(wrap);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mount, { once: true });
    } else {
      mount();
    }
    window.addEventListener("load", mount, { once: true });
  } catch (e) {
    window.__ZOE_LAST_ERR__ = String(e);
  }
})();

/* ZOE_CAPTURE_PNG_V10 */
(function () {
  if (window.__ZOE_CAPTURE_PNG_V10__) return;
  window.__ZOE_CAPTURE_PNG_V10__ = true;

  function zoeStampCet() {
    try {
      const parts = new Intl.DateTimeFormat("sv-SE", {
        timeZone: "Europe/Paris",
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit",
        hour12: false
      }).formatToParts(new Date());
      const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
      return `${map.year}-${map.month}-${map.day}-${map.hour}-${map.minute}-${map.second}`;
    } catch (_) {
      return new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
    }
  }

  function loadHtml2Canvas() {
    if (typeof window.html2canvas === "function") return Promise.resolve(window.html2canvas);
    return new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = "./html2canvas.min.js";
      s.onload = () => resolve(typeof window.html2canvas === "function" ? window.html2canvas : null);
      s.onerror = () => resolve(null);
      document.head.appendChild(s);
    });
  }

  async function runCapture(btn) {
  if (typeof window.html2canvas !== 'function') {
    console.warn('[ZOE_CAPTURE] html2canvas non chargé (404 ou absent).');
    if (btn) { const prev = btn.textContent; btn.textContent = '⚠ Capture indisponible'; setTimeout(() => { btn.textContent = prev; }, 2200); }
    return;
  }

    const oldText = btn ? btn.textContent : "📸 Capture";
    const bar = document.getElementById("zoe-top-bar") || document.getElementById("zoe-ui-controls") || document.querySelector(".topbar");
    const prevVis = bar ? bar.style.visibility : "";
    if (bar) bar.style.visibility = "hidden";
    if (btn) btn.textContent = "⏳ Capture...";

    try {
      const h2c = await loadHtml2Canvas();
      if (typeof h2c !== "function") {
        if (bar) bar.style.visibility = prevVis;
        if (btn) btn.textContent = oldText;
        return;
      }
      const target = document.getElementById("capture-root") || document.querySelector("main, .wrap, body");
      const bg = getComputedStyle(document.body).backgroundColor || "#0b111a";
      const cv = await h2c(target, {
        backgroundColor: bg,
        useCORS: true,
        allowTaint: false,
        scale: Math.min(window.devicePixelRatio || 1, 2),
        scrollX: 0,
        scrollY: 0,
        windowWidth: document.documentElement.scrollWidth,
        windowHeight: document.documentElement.scrollHeight,
        ignoreElements: (n) => n === bar || (n && n.tagName === "IFRAME")
      });
      await new Promise((resolve) => {
        cv.toBlob(async (blob) => {
          if (blob) {
            try {
              if (navigator.clipboard && window.ClipboardItem) {
                await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
              }
            } catch (_) {}
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = `ZOE_Capture_${zoeStampCet()}.png`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 3000);
          }
          resolve();
        }, "image/png");
      });
      if (btn) btn.textContent = "✅ Capture OK";
    } catch (e) {
      console.warn("ZOE_CAPTURE_PNG_V10:", e);
      if (btn) btn.textContent = "❌ Erreur";
    } finally {
      if (bar) bar.style.visibility = prevVis;
      setTimeout(() => { if (btn) btn.textContent = oldText; }, 1800);
    }
  }

  function bindCaptureButton() {
    const candidates = Array.from(document.querySelectorAll("#zoe-cap-btn, #zoe-btn-capture, #btn-capture, [data-zoe-capture]"));
  document.querySelectorAll("header button, nav button, .topbar button, .navbar button").forEach((b) => {
    if (b.closest("#zoe-multitool-locked-dock")) return;
    if ((b.textContent || "").trim().toLowerCase() === "capture" && !candidates.includes(b)) candidates.push(b);
  });
    candidates.forEach((orig) => {
      if (!orig || !orig.parentNode) return;
      const clone = orig.cloneNode(true);
      orig.parentNode.replaceChild(clone, orig);
      clone.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        runCapture(clone);
      }, true);
    });
  }

  window.zoeNativeScrollCapture = () => {
    const btn = document.getElementById("zoe-btn-shot") || document.getElementById("zoe-cap-btn") || document.getElementById("btn-capture");
    if (btn) btn.click();
    else runCapture(null);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindCaptureButton, { once: true });
  } else {
    bindCaptureButton();
  }
  window.addEventListener("load", bindCaptureButton, { once: true });
})();

/* ZOE_REFRESH_PURGE_ALL_V1 */
(function () {
  if (window.__ZOE_REFRESH_PURGE_ALL_V1__) return;
  window.__ZOE_REFRESH_PURGE_ALL_V1__ = true;

  var PRESERVE_KEYS = {
    zoe_theme: 1,
    zoe_last_valid_soc: 1,
    zoe_unified_data_v1: 1
  };

  async function purgeServiceWorkersAndCaches() {
    var tasks = [];
    if (navigator.serviceWorker && typeof navigator.serviceWorker.getRegistrations === "function") {
      tasks.push(
        navigator.serviceWorker.getRegistrations().then(function (regs) {
          return Promise.all(regs.map(function (r) { return r.unregister().catch(function () {}); }));
        }).catch(function () {})
      );
    }
    if (window.caches && typeof window.caches.keys === "function") {
      tasks.push(
        window.caches.keys().then(function (keys) {
          return Promise.all(keys.map(function (k) { return window.caches.delete(k).catch(function () {}); }));
        }).catch(function () {})
      );
    }
    try {
      if (window.sessionStorage) window.sessionStorage.clear();
    } catch (_) {}
    try {
      if (window.localStorage) {
        var toDel = [];
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && !PRESERVE_KEYS[k] && /^(zoe_|sw_|cache_|workbox)/i.test(k)) toDel.push(k);
        }
        toDel.forEach(function (k) { localStorage.removeItem(k); });
      }
    } catch (_) {}
    await Promise.all(tasks);
  }

  async function refreshDataSources() {
    var files = [
      "etat_vehicule.json",
      "zoe_full_data.json",
      "trips_zoe.json",
      "recharges_certifiees.json",
      "data.json"
    ];
    var ts = Date.now();
    await Promise.all(files.map(function (fn) {
      return fetch(fn + "?_zoe_bust=" + ts, { cache: "reload" }).catch(function () {});
    }));
    try {
      var bus = typeof BroadcastChannel === "function" ? new BroadcastChannel("zoe_pwa_bus") : null;
      if (bus) {
        bus.postMessage({ type: "ZOE_FORCE_REFRESH", ts: ts });
        bus.close();
      }
    } catch (_) {}
  }

  async function fullRefreshAndPurge(btn) {
    var oldText = btn ? btn.textContent : "Actualiser";
    if (btn) btn.textContent = "⏳ Nettoyage...";
    try {
      await purgeServiceWorkersAndCaches();
      await refreshDataSources();
    } catch (_) {}
    var url = new URL(location.href);
    url.searchParams.set("_zoe_refresh", String(Date.now()));
    location.replace(url.toString());
  }

  function bindRefreshButtons() {
    var nodes = Array.from(document.querySelectorAll(
      "#btn-refresh, #zoe-refresh-btn, #zoe-btn-refresh, [data-zoe-refresh], button, a"
    )).filter(function (el) {
      if (!el || !el.matches) return false;
      if (el.matches("#btn-refresh, #zoe-refresh-btn, #zoe-btn-refresh, [data-zoe-refresh]")) return true;
      return /^(🔄\s*)?(actualiser|rafraîchir|purger\s*cache.*|sync\s*&\s*purge)$/i.test((el.textContent || "").trim());
    });

    nodes.forEach(function (orig) {
      if (!orig || !orig.parentNode) return;
      var clone = orig.cloneNode(true);
      orig.parentNode.replaceChild(clone, orig);
      clone.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        fullRefreshAndPurge(clone);
      }, true);
    });
  }

  window.zoeFullRefreshAndPurge = function () { return fullRefreshAndPurge(null); };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindRefreshButtons, { once: true });
  } else {
    bindRefreshButtons();
  }
  window.addEventListener("load", bindRefreshButtons, { once: true });
})();

/* ZOE_REFRESH_CORE_V2 */
(function () {
  if (window.__ZOE_REFRESH_CORE_V2__) return;
  window.__ZOE_REFRESH_CORE_V2__ = true;

  var KEEP = { zoe_theme: 1, zoe_last_valid_soc: 1, zoe_unified_data_v1: 1 };

  async function zoePurgeAll() {
    var tasks = [];
    if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
      tasks.push(
        navigator.serviceWorker.getRegistrations().then(function (rs) {
          return Promise.all(rs.map(function (r) { return r.unregister().catch(function () {}); }));
        }).catch(function () {})
      );
    }
    if (window.caches && caches.keys) {
      tasks.push(
        caches.keys().then(function (ks) {
          return Promise.all(ks.map(function (k) { return caches.delete(k).catch(function () {}); }));
        }).catch(function () {})
      );
    }
    try { sessionStorage.clear(); } catch (_) {}
    try {
      var del = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && !KEEP[k] && /^(zoe_|sw_|cache_|workbox)/i.test(k)) del.push(k);
      }
      del.forEach(function (k) { localStorage.removeItem(k); });
    } catch (_) {}
    await Promise.all(tasks);
  }

  async function zoeBustJson() {
    var ts = Date.now();
    var files = ["etat_vehicule.json", "zoe_full_data.json", "trips_zoe.json", "recharges_certifiees.json", "data.json"];
    await Promise.all(files.map(function (f) {
      return fetch(f + "?_zoe_bust=" + ts, { cache: "reload" }).catch(function () {});
    }));
    try {
      var ch = typeof BroadcastChannel === "function" ? new BroadcastChannel("zoe_pwa_bus") : null;
      if (ch) { ch.postMessage({ type: "ZOE_PURGE_RELOAD", ts: ts }); ch.close(); }
    } catch (_) {}
  }

  async function zoeHardRefresh(btn, opts) {
    opts = opts || {};
    var oldTxt = btn ? btn.textContent : "";
    if (btn) btn.textContent = "⏳ Purge...";
    try {
      await zoePurgeAll();
      await zoeBustJson();
      if (opts.iframeId) {
        var ifr = document.getElementById(opts.iframeId);
        if (ifr && ifr.src) {
          var iu = new URL(ifr.src, location.href);
          iu.searchParams.set("_zoe_refresh", String(Date.now()));
          ifr.src = iu.toString();
        }
      }
    } catch (_) {}
    if (opts.reload !== false) {
      var u = new URL(location.href);
      u.searchParams.set("_zoe_refresh", String(Date.now()));
      location.replace(u.toString());
    } else if (btn) {
      btn.textContent = oldTxt || "Actualiser";
    }
  }

  window.zoePurgeAll = zoePurgeAll;
  window.zoeHardRefresh = zoeHardRefresh;

  function wireButtons() {
    var els = Array.from(document.querySelectorAll(
      "#btn-refresh, #zoe-refresh-btn, #zoe-btn-refresh, #zoe-purge-btn, [data-zoe-refresh], button, a"
    )).filter(function (el) {
      if (!el || !el.matches) return false;
      if (el.matches("#btn-refresh, #zoe-refresh-btn, #zoe-btn-refresh, #zoe-purge-btn, [data-zoe-refresh]")) return true;
      return /^(🔄\s*)?(actualiser|rafraîchir|purger\s*cache.*|sync\s*&\s*purge)$/i.test((el.textContent || "").trim());
    });
    els.forEach(function (orig) {
      if (!orig || !orig.parentNode || orig.dataset.zoeRefreshWired) return;
      orig.dataset.zoeRefreshWired = "1";
      orig.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        var frame = document.querySelector("iframe[id*='cap'], iframe[id*='frame'], #zoe-cap-frame");
        zoeHardRefresh(orig, { iframeId: frame ? frame.id : null });
      }, true);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wireButtons, { once: true });
  } else {
    wireButtons();
  }
  window.addEventListener("load", wireButtons, { once: true });
})();

/* ZOE_UNIFIED_TOP_MENU_V1 */
(function () {
  if (window.__ZOE_UNIFIED_TOP_MENU_V1__) return;
  window.__ZOE_UNIFIED_TOP_MENU_V1__ = true;

  var ITEMS = [
    { key: "hub", label: "Hub", file: "template.html" },
    { key: "carnet", label: "Carnet Zoé", file: "carnet.html" },
    { key: "planner", label: "Planner Pro", file: "index.html" },
    { key: "widgets", label: "Widgets", file: "widgets.html" },
    { key: "editeur", label: "Éditeur", file: "editeur.html" },
    { key: "multitool", label: "Multitool", file: "multitool-inline.html", gated: true }
  ];

  function isMultitoolCompatible() {
    var host = (location.hostname || "").toLowerCase();
    var isLocalHost = host === "127.0.0.1" || host === "localhost" || location.protocol === "file:";
    var isTouchMobile = /iphone|ipad|ipod|android/i.test(navigator.userAgent || "") && !isLocalHost;
    return isLocalHost && !isTouchMobile;
  }

  function currentKey() {
    var p = (location.pathname || "").toLowerCase();
    if (p.endsWith("/multitool-inline.html")) return "multitool";
    if (p.endsWith("/widgets.html")) return "widgets";
    if (p.endsWith("/editeur.html")) return "editeur";
    if (p.endsWith("/carnet.html")) return "carnet";
    if (p.endsWith("/template.html")) return "hub";
    return "planner";
  }

  function injectStyle() {
    if (document.getElementById("zoe-unified-menu-style")) return;
    var st = document.createElement("style");
    st.id = "zoe-unified-menu-style";
    st.textContent = [
      "#zoe-unified-nav{display:flex;align-items:center;gap:6px;flex-wrap:wrap;overflow-x:clip;scrollbar-width:none;max-width:100%;padding:6px 10px}",
      "#zoe-unified-nav::-webkit-scrollbar{display:none}",
      "#zoe-unified-nav .zoe-nav-btn{flex:0 1 auto;display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:8px;border:1px solid rgba(148,163,184,.28);background:rgba(15,23,42,.65);color:inherit;font-size:12px;font-weight:600;text-decoration:none;white-space:nowrap;cursor:pointer}",
      "#zoe-unified-nav .zoe-nav-btn.is-active{border-color:#3b82f6;box-shadow:inset 0 0 0 1px rgba(59,130,246,.5)}",
      "#zoe-unified-nav .zoe-nav-btn[aria-disabled='true']{opacity:.48;cursor:not-allowed;filter:grayscale(.35)}"
    ].join("");
    document.head.appendChild(st);
  }

  function renderUnifiedMenu() {
    injectStyle();
    /* zoe_shared duplicate nav injection guarded */
    if (document.querySelector("header.topbar nav.nav")) return;
    var hostBar = document.getElementById("zoe-unified-nav") ||
      document.getElementById("zoe-top-bar") ||
      document.querySelector("header nav, .zoe-topbar, .topbar, header");
    if (!hostBar) return;

    var nav = hostBar.id === "zoe-unified-nav" ? hostBar : document.getElementById("zoe-unified-nav");
    if (!nav) {
      nav = document.createElement("nav");
      nav.id = "zoe-unified-nav";
      nav.setAttribute("aria-label", "Navigation principale Zoé");
      hostBar.prepend(nav);
    }

    var active = currentKey();
    var mtOk = isMultitoolCompatible();
    var frag = document.createDocumentFragment();

    ITEMS.forEach(function (it) {
      var el = document.createElement(it.gated && !mtOk ? "button" : "a");
      el.className = "zoe-nav-btn" + (it.key === active ? " is-active" : "");
      el.textContent = it.label;

      if (it.gated && !mtOk) {
        el.type = "button";
        el.disabled = true;
        el.setAttribute("aria-disabled", "true");
        el.title = "Multitool indisponible sur cet appareil (réservé au poste local 127.0.0.1 / ordinateur)";
      } else {
        el.href = "./" + it.file;
        if (it.key === active) el.setAttribute("aria-current", "page");
      }
      frag.appendChild(el);
    });

    var existingLinks = Array.from(nav.querySelectorAll(".zoe-nav-btn"));
    if (existingLinks.length !== ITEMS.length) {
      nav.innerHTML = "";
      nav.appendChild(frag);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderUnifiedMenu, { once: true });
  } else {
    renderUnifiedMenu();
  }
  window.addEventListener("load", renderUnifiedMenu, { once: true });
})();

/* ZOE_FORCE_MENU_ORDER_V2 */
(function () {
  if (window.__ZOE_FORCE_MENU_ORDER_V2__) return;
  window.__ZOE_FORCE_MENU_ORDER_V2__ = true;

  var ORDER = [
    { key: "hub", label: "Hub", file: "template.html" },
    { key: "carnet", label: "Carnet Zoé", file: "carnet.html" },
    { key: "planner", label: "Planner Pro", file: "index.html" },
    { key: "widgets", label: "Widgets", file: "widgets.html" },
    { key: "editeur", label: "Éditeur", file: "editeur.html" },
    { key: "multitool", label: "Multitool", file: "multitool-inline.html", gated: true }
  ];

  function mtAllowed() {
    var h = (location.hostname || "").toLowerCase();
    var local = h === "127.0.0.1" || h === "localhost" || location.protocol === "file:";
    var mobile = /iphone|ipad|ipod|android/i.test(navigator.userAgent || "") && !local;
    return local && !mobile;
  }

  function activeKey() {
    var p = (location.pathname || "").toLowerCase();
    if (p.endsWith("/multitool-inline.html")) return "multitool";
    if (p.endsWith("/widgets.html")) return "widgets";
    if (p.endsWith("/editeur.html")) return "editeur";
    if (p.endsWith("/carnet.html")) return "carnet";
    if (p.endsWith("/template.html")) return "hub";
    return "planner";
  }

  function applyOrder() {
    var nav = document.getElementById("zoe-unified-nav") || document.querySelector("header.topbar nav.nav");
    if (!nav) return;

    var cur = activeKey();
    var okMt = mtAllowed();
    var frag = document.createDocumentFragment();

    ORDER.forEach(function (it) {
      var el = document.createElement(it.gated && !okMt ? "button" : "a");
      el.className = "zoe-nav-btn" + (it.key === cur ? " is-active" : "");
      el.textContent = it.label;
      if (it.gated && !okMt) {
        el.type = "button";
        el.disabled = true;
        el.setAttribute("aria-disabled", "true");
        el.title = "Multitool réservé au poste local (127.0.0.1)";
      } else {
        el.href = "./" + it.file;
        if (it.key === cur) el.setAttribute("aria-current", "page");
      }
      frag.appendChild(el);
    });

    var currentLabels = Array.from(nav.querySelectorAll("a, button"))
      .map(function (n) { return (n.textContent || "").trim(); })
      .filter(function (t) { return ORDER.some(function (o) { return o.label === t; }); });

    var targetLabels = ORDER.map(function (o) { return o.label; });
    if (currentLabels.join("|") !== targetLabels.join("|")) {
      nav.innerHTML = "";
      nav.appendChild(frag);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyOrder, { once: true });
  } else {
    applyOrder();
  }
  window.addEventListener("load", applyOrder, { once: true });
})();

/* ZOE_DEDUP_NAV_V2 */
(function () {
  if (window.__ZOE_DEDUP_NAV_V2__) return;
  window.__ZOE_DEDUP_NAV_V2__ = true;
  function dedupNavs() {
    var seen = Object.create(null);
    var navs = Array.from(document.querySelectorAll("nav, #zoe-unified-nav, .zoe-nav, .nav-links"));
    navs.forEach(function (el) {
      if (!el || !el.parentNode || el.closest("header.topbar")) return;
      var labels = Array.from(el.querySelectorAll("a, button"))
        .map(function (n) { return (n.textContent || "").trim().toLowerCase(); })
        .filter(function (t) { return /^(hub|carnet zoé|planner pro|widgets|éditeur|multitool)$/.test(t); });
      if (labels.length < 4) return;
      var sig = labels.join("|");
      if (seen[sig]) el.remove();
      else seen[sig] = el;
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", dedupNavs, { once: true });
  } else {
    dedupNavs();
  }
})();
/* ZOE_SINGLE_BAR_ENFORCER_V1 */
(function () {
  if (window.__ZOE_SINGLE_BAR_ENFORCER__) return;
  window.__ZOE_SINGLE_BAR_ENFORCER__ = true;
  function enforce() {
    var hdr = document.querySelector("header.topbar");
    document.querySelectorAll("header.topbar").forEach(function (h, i) { if (i > 0) h.remove(); });
    document.querySelectorAll("nav, #zoe-unified-nav, .zoe-nav").forEach(function (n) {
      if (hdr && hdr.contains(n)) return;
      var txt = (n.textContent || "").toLowerCase();
      if (n.id !== "zoe-unified-nav" && txt.includes("multitool") && txt.includes("widgets")) n.remove();
    });
    if (!hdr) return;
    hdr.querySelectorAll("nav.nav").forEach(function (n, i) { if (i > 0) n.remove(); });
    hdr.querySelectorAll(".tools").forEach(function (t, i) { if (i > 0) t.remove(); });
    var seen = Object.create(null);
    hdr.querySelectorAll("[id]").forEach(function (el) {
      if (seen[el.id]) el.remove();
      else seen[el.id] = true;
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", enforce, { once: true });
  } else {
    enforce();
  }
  setTimeout(enforce, 250);
  setTimeout(enforce, 900);
})();
/* ZOE_HIDE_EXTRA_TOP_NAV_V1 */
(function () {
  if (window.__ZOE_HIDE_EXTRA_TOP_NAV__) return;
  window.__ZOE_HIDE_EXTRA_TOP_NAV__ = true;
  function keepSingleNav() {
    var hdr = document.querySelector("header.topbar");
    if (!hdr) return;
    var mainNav = document.getElementById("zoe-unified-nav") || hdr.querySelector("nav.nav") || hdr.querySelector("nav");
    hdr.querySelectorAll("nav, #zoe-unified-nav, .zoe-top-links, .zoe-nav").forEach(function (n) {
      if (n !== mainNav) n.remove();
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", keepSingleNav, { once: true });
  } else {
    keepSingleNav();
  }
  setTimeout(keepSingleNav, 250);
  setTimeout(keepSingleNav, 900);
})();
/* ZOE_SINGLE_NAV_OBSERVER_V1 */
(function () {
  if (window.__ZOE_SINGLE_NAV_OBS__) return;
  window.__ZOE_SINGLE_NAV_OBS__ = true;
  function dedup() {
    var hdr = document.querySelector("header.topbar");
    if (!hdr) return;
    var navs = Array.from(hdr.querySelectorAll("nav, #zoe-unified-nav"));
    var keep = document.getElementById("zoe-unified-nav") || hdr.querySelector("nav.nav") || navs[0];
    navs.forEach(function (n) {
      if (n && n !== keep) n.remove();
    });
  }
  dedup();
  if (document.body && typeof MutationObserver !== "undefined") {
    var obs = new MutationObserver(dedup);
    obs.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { obs.disconnect(); dedup(); }, 3000);
  }
})();
/* ZOE_ULTIMATE_CORE_V1 */
(() => {
  if (window.__ZOE_ULTIMATE_CORE_V1__) return;
  window.__ZOE_ULTIMATE_CORE_V1__ = true;

  // 1. Persistance trajet actif (localStorage + #t=...)
  const TRIP_KEY = "zoe_active_trip";
  const findTripSelect = () =>
    document.querySelector("select[id*='trajet' i], select[id*='trip' i], #tripSelect, #trajetSelect");

  const persistTrip = (val) => {
    if (!val) return;
    try { localStorage.setItem(TRIP_KEY, val); } catch (_) {}
    const clean = String(val).replace(/^#?t=/i, "");
    if (clean && location.hash !== "#t=" + clean) {
      history.replaceState(null, "", "#t=" + clean);
    }
  };

  const restoreTrip = () => {
    const sel = findTripSelect();
    if (!sel) return;
    const hashMatch = (location.hash || "").match(/^#?t=([^&]+)/i);
    const target = (hashMatch && hashMatch[1]) || (() => { try { return localStorage.getItem(TRIP_KEY); } catch (_) { return null; } })();
    if (!target) return;
    const opt = [...sel.options].find(o => o.value === target || o.value === "t" + target || o.textContent.trim() === target);
    if (opt && sel.value !== opt.value) {
      sel.value = opt.value;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
    }
  };

  document.addEventListener("change", (e) => {
    const sel = e.target && e.target.closest && e.target.closest("select[id*='trajet' i], select[id*='trip' i], #tripSelect, #trajetSelect");
    if (sel) persistTrip(sel.value);
  }, true);

  // 2. UID unique par étape + nettoyage anti-répétition
  const hash32 = (str) => {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h.toString(36);
  };

  const polishSteps = () => {
    const sel = findTripSelect();
    const ctx = `${location.pathname.split("/").pop() || "index"}|${sel ? sel.value : ""}`;
    document.querySelectorAll("table tbody tr, [data-step-row], .editor-step-row").forEach((row, idx) => {
      if (row.closest("#v-rg")) return;
      const cells = [...row.children];
      const km = (cells[0]?.textContent || "").replace(/\s+/g, " ").trim();
      const addrCell = cells[1];
      const addr = (addrCell?.textContent || row.textContent || "").replace(/\s+/g, " ").trim().slice(0, 140);
      const tail = (cells[cells.length - 1]?.textContent || "").replace(/\s+/g, " ").trim();
      const uid = `step_${idx}_${hash32(`${ctx}|${idx}|${km}|${addr}|${tail}`)}`;
      row.dataset.zoeStepUid = uid;
      row.dataset.zoeStepIdx = String(idx);

      // Anti-doublon sur les badges/logos internes d'une même ligne uniquement
      const seen = new Set();
      row.querySelectorAll("img").forEach((img) => {
        const src = (img.getAttribute("src") || "").split("?")[0];
        if (!src) { img.remove(); return; }
        if (seen.has(src)) img.remove();
        else seen.add(src);
      });
    });
  };

  // 3. Sélecteur natif de capture aligné sur #zoe-btn-shot
  const origNative = window.zoeNativeScrollCapture;
  window.zoeNativeScrollCapture = () => {
    const btn = document.getElementById("zoe-btn-shot") || document.getElementById("zoe-cap-btn") || document.getElementById("btn-capture");
    if (btn) { btn.click(); return; }
    if (typeof origNative === "function") return origNative();
  };

  const boot = () => {
    restoreTrip();
    polishSteps();
    setTimeout(restoreTrip, 260);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
  window.addEventListener("load", () => setTimeout(boot, 180), { once: true });
})();

}


/* ZOE_DISABLE_LEGACY_BAR_IN_SHARED */
(() => {
  const kill = () => {
    document.querySelectorAll('#zoe-nav-st, #zoe-unified-topbar, #zoe-top-bar, #zoe-common-nav, .zoe-top-links, nav.zoe-top-links').forEach((el) => {
      if (!el.closest('#zoe-topbar-slot')) el.remove();
    });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', kill, { once: true });
  } else {
    kill();
  }
})();

/* ZOE_ENSURE_TOPBAR_NAV_V1 */
(function () {
  var LINKS = [
    { href: "template.html", label: "Template" },
    { href: "index.html", label: "Planner" },
    { href: "carnet.html", label: "Carnet" },
    { href: "editeur.html", label: "Éditeur" },
    { href: "widgets.html", label: "Widgets" },
    { href: "./multitool-inline.html", label: "Multitool" }
  ];
  function ensureNav() {
    var hdr = document.querySelector("header.zoe-topbar");
    if (!hdr) return;
    if (hdr.querySelector("nav.zoe-nav, #zoe-unified-nav")) return;
    var nav = document.createElement("nav");
    nav.className = "zoe-nav";
    nav.setAttribute("aria-label", "Navigation principale");
    LINKS.forEach(function (item) {
      var a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.label;
      nav.appendChild(a);
    });
    var actions = hdr.querySelector(".zoe-actions");
    if (actions) hdr.insertBefore(nav, actions);
    else hdr.prepend(nav);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensureNav, { once: true });
  } else {
    ensureNav();
  }
  window.addEventListener("load", function () { setTimeout(ensureNav, 220); }, { once: true });
})();


/* ZOE_ASSETS_LOGO_MAP */
window.ZOE_LOGO_BASE = "https://luckystar26-zoe.github.io/zoe-planner-pro/assets/";
window.ZOE_LOGO_FILES = {
  abrp: "ABRP.png",
  aire: "aire.png",
  aire_repos: "aire_de_repos.png",
  allego: "allego.png",
  alpine: "alpine.png",
  atlante: "atlante.png",
  auchan: "auchan.png",
  borne: "borne.png",
  carrefour: "carrefour.png",
  charge_elec: "charge-elec.png",
  chargepoint: "chargepoint.png",
  commerce: "commerce.png",
  domicile: "domicile.png",
  fastned: "fastned.png",
  freshmile: "freshmile.png",
  intermarche: "intermarche.png",
  ionity: "ionity.png",
  izivia: "izivia.png",
  leclerc: "leclerc.png",
  leplein: "leplein.png",
  lidl: "lidl.png",
  lounge: "lounge.png",
  mairie: "mairie.png",
  parking: "parking.png",
  pluginn: "pluginn.png",
  renault: "renault.png",
  restaurant: "restaurant.png",
  sowatt: "sowattsolutions.png",
  supermarche: "supermarche.png",
  superu: "superu.png",
  tesla: "tesla.png",
  wcpmr: "wcpmr.png",
  wcpmr24: "wcpmr24.png"
};
window.resolveZoeLogo = function(text) {
  const s = String(text || "").toLowerCase();
  const rules = [
    ["sowatt", "sowatt"], ["domicile", "domicile"], ["mairie", "mairie"],
    ["lidl", "lidl"], ["intermarch", "intermarche"], ["carrefour", "carrefour"],
    ["leclerc", "leclerc"], ["auchan", "auchan"], ["super u", "superu"], ["superu", "superu"],
    ["tesla", "tesla"], ["ionity", "ionity"], ["fastned", "fastned"],
    ["allego", "allego"], ["atlante", "atlante"], ["izivia", "izivia"],
    ["chargepoint", "chargepoint"], ["charge-elec", "charge_elec"], ["plug inn", "pluginn"], ["pluginn", "pluginn"],
    ["alpine", "alpine"], ["renault", "renault"], ["abrp", "abrp"], ["freshmile", "freshmile"],
    ["restaurant", "restaurant"], ["commerce", "commerce"], ["lounge", "lounge"],
    ["parking", "parking"], ["borne", "borne"], ["wc pmr 24", "wcpmr24"], ["wc pmr", "wcpmr"],
    ["aire de repos", "aire_repos"], ["aire", "aire"]
  ];
  for (const [needle, key] of rules) {
    if (s.includes(needle)) return window.ZOE_LOGO_BASE + window.ZOE_LOGO_FILES[key];
  }
  return null;
};
