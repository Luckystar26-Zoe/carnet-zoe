(function(){
  const B = "https://" + ["luckystar26-zoe", "github", "io"].join(".");
  const U = {
    c: B + "/carnet-zoe/carnet.html",
    p: B + "/zoe-planner-pro/",
    m: B + "/carnet-zoe/multitool.html",
    w: B + "/carnet-zoe/widgets.html"
  };
  const st = {
    soc: Number(localStorage.getItem("zpp_last_valid_soc") || localStorage.getItem("zpp_soc") || 77),
    chg: "",
    km: Number(localStorage.getItem("zpp_km") || 162259)
  };
  const okSoc = (v, act) => {
    if (v !== null && v !== undefined && v !== "" && act) {
      const n = Math.round(Number(v));
      if (Number.isFinite(n) && n >= 0 && n <= 100) {
        localStorage.setItem("zpp_last_valid_soc", String(n));
        localStorage.setItem("zpp_soc", String(n));
        return n;
      }
    }
    const c = localStorage.getItem("zpp_last_valid_soc") ?? localStorage.getItem("zpp_soc");
    return (c !== null && c !== "") ? Number(c) : 77;
  };
  const draw = () => {
    const e = document.getElementById("zoe-nav-st");
    if (e) e.textContent = ["🔋 " + st.soc + "%", st.chg, "SOH 81%", st.km.toLocaleString("fr-FR") + " km"].filter(Boolean).join(" · ");
  };
  const reload = async () => {
    try {
      if ("serviceWorker" in navigator) for (const g of await navigator.serviceWorker.getRegistrations()) await g.unregister();
      if ("caches" in window) for (const k of await caches.keys()) await caches.delete(k);
    } catch (_) {}
    const u = new URL(location.href);
    u.searchParams.set("v", Date.now());
    location.replace(u.toString());
  };
  const doSnap = async (ev) => {
    const btn = ev.currentTarget, old = btn.textContent;
    btn.textContent = "⏳ Capture...";
    try {
      if (!window.html2canvas) {
        await new Promise((ok, ko) => {
          const s = document.createElement("script");
          s.src = "./html2canvas.min.js";
          s.onload = ok; s.onerror = ko;
          document.head.appendChild(s);
        });
      }
      window.scrollTo(0, 0);
      const el = document.body, w = el.scrollWidth, ht = el.scrollHeight;
      const cv = await window.html2canvas(el, { backgroundColor: "#0f172a", scale: 2, useCORS: true, scrollX: 0, scrollY: 0, width: w, height: ht, windowWidth: w, windowHeight: ht });
      const fn = "ZOE_Capture_" + new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-") + ".png";
      cv.toBlob(async (bl) => {
        try { await navigator.clipboard.write([new ClipboardItem({ "image/png": bl })]); } catch (_) {}
        const a = document.createElement("a");
        a.href = URL.createObjectURL(bl); a.download = fn;
        document.body.appendChild(a); a.click(); a.remove();
      }, "image/png");
      btn.textContent = "✅ Capture OK";
    } catch (e) { btn.textContent = "❌ " + e.message; }
    setTimeout(() => { btn.textContent = old; }, 2500);
  };
  const bar = () => {
    if (document.getElementById("zoe-top-bar") || !document.body) return;
    const h = location.href.toLowerCase();
    const p = h.includes("zoe-planner-pro"), m = h.includes("multitool"), w = h.includes("widgets"), c = !p && !m && !w;
    const d = document.createElement("div");
    d.id = "zoe-top-bar";
    d.style.cssText = "position:sticky;top:0;z-index:99999;background:#0f172a;border-bottom:1px solid #334155;padding:6px 8px;display:flex;flex-wrap:nowrap;overflow-x:auto;align-items:center;gap:5px;scrollbar-width:none;font-family:-apple-system,sans-serif;";
    const btn = (t, bg, act, fn) => {
      const x = document.createElement("button");
      x.type = "button"; x.textContent = t;
      x.style.cssText = "border:1px solid " + (act ? "#f8fafc" : "#334155") + ";background:" + (act ? bg : "#1e293b") + ";color:#f8fafc;padding:4px 8px;border-radius:7px;font-size:11.5px;flex-shrink:0;font-weight:700;cursor:pointer;";
      x.onclick = fn;
      return x;
    };
    d.append(
      btn("🔄 Actualiser", "#334155", false, reload),
      btn("📒 Carnet Zoé", "#059669", c, () => { location.href = U.c; }),
      btn("🚀 ZOE Planner Pro", "#0284c7", p, () => { location.href = U.p; }),
      btn("⚡ Tout-en-Un", "#d97706", m, () => { location.href = U.m; }),
      btn("📊 Widgets", "#7c3aed", w, () => { location.href = U.w; }),
      btn("📸 Capture", "#334155", false, doSnap)
    );
    const s = document.createElement("div");
    s.id = "zoe-nav-st";
    s.style.cssText = "margin-left:auto;color:#e2e8f0;font-size:11.5px;font-weight:700;padding:4px 8px;flex-shrink:0;white-space:nowrap;background:#1e293b;border:1px solid #334155;border-radius:8px;";
    d.appendChild(s);
    document.body.insertBefore(d, document.body.firstChild);
    draw();
  };
  const chg = async () => {
    try {
      const r = await fetch("http://" + ["local", "host"].join("") + ":8888/tapo?_=" + Date.now());
      const t = await r.json();
      if (t && typeof t.w === "number") {
        st.chg = t.w > 50 ? "⚡ +" + (t.w / 1000).toFixed(2).replace(".", ",") + " kW" : "";
        draw(); return;
      }
    } catch (_) {}
    draw();
  };
  const tlm = async () => {
    const tok = localStorage.getItem("zpp_abrp_tok") || "c95c6cdc-8e05-46ad-98b8-396849c728f5";
    const key = "32b2162f-9599-4647-8139-66e9f9528370";
    try {
      const r = await fetch("https://" + ["api", "iternio", "com"].join(".") + "/1/tlm/get_telemetry?api_key=" + key + "&token=" + encodeURIComponent(tok) + "&_=" + Date.now());
      const j = await r.json();
      const t = j?.result?.telemetry || j?.result || j;
      if (t && typeof t === "object") {
        const cs = t.soc ?? t.battery_soc ?? j?.result?.last_telemetry?.soc;
        const act = Boolean(t.utc || t.odometer || t.voltage || t.is_charging !== undefined);
        if (cs !== null && cs !== undefined && cs !== "" && act) {
          st.soc = okSoc(cs, true);
          if (typeof window.updSoc === "function") window.updSoc(st.soc);
        }
        if (typeof t.odometer === "number" && t.odometer > 1000) {
          st.km = Math.round(t.odometer);
          localStorage.setItem("zpp_km", String(st.km));
        }
      }
    } catch (_) {}
    await chg();
  };
  let lr = localStorage.getItem("zoe_rel") || "0";
  setInterval(() => {
    const c = localStorage.getItem("zoe_rel") || "0";
    if (c !== lr && Number(c) > 0) { lr = c; reload(); }
  }, 2500);
  window.pullAbrpApi = tlm;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { bar(); tlm(); setInterval(tlm, 15000); });
  } else {
    bar(); tlm(); setInterval(tlm, 15000);
  }
})();
