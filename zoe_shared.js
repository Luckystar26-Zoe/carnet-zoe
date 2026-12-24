(function(){
  if (window.self !== window.top) return;
  const isLoc = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  const GH = "https://" + ["luckystar26-zoe", "github", "io"].join(".");
  const B = isLoc ? location.origin : GH;
  const U = isLoc
    ? { c: B + "/carnet.html", p: GH + "/zoe-planner-pro/", m: B + "/multitool.html", w: B + "/widgets.html" }
    : { c: B + "/carnet-zoe/carnet.html", p: B + "/zoe-planner-pro/", m: B + "/carnet-zoe/multitool.html", w: B + "/carnet-zoe/widgets.html" };
  const TC = { c: "#1d9bf0", p: "#0284c7", m: "#0891b2", w: "#1d9bf0" };
  let curUrl = location.origin + location.pathname;
  const st = { soc: Number(localStorage.getItem("zpp_last_valid_soc") || localStorage.getItem("zpp_soc") || 98), chg: "", km: Number(localStorage.getItem("zpp_km") || 162259) };
  const setMT = (hex) => {
    let m = document.querySelector('meta[name="theme-color"]');
    if (!m) { m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); }
    m.content = hex;
  };
  const setAct = (k) => {
    setMT(TC[k]);
    ["c", "p", "m", "w"].forEach(x => {
      const b = document.getElementById("zbtn-" + x);
      if (b) { b.style.setProperty("border-color", x === k ? "#f8fafc" : "#334155", "important"); b.style.setProperty("background", x === k ? TC[x] : "#1e293b", "important"); }
    });
  };
  const applyTh = (m) => {
    localStorage.setItem("zoe_theme", m);
    const dk = m === "dark" || (m === "auto" && matchMedia("(prefers-color-scheme:dark)").matches), th = dk ? "dark" : "light";
    document.documentElement.dataset.theme = th; document.documentElement.classList.toggle("light", !dk);
    if (document.body) { document.body.dataset.theme = th; document.body.classList.toggle("light", !dk); }
    const fr = document.getElementById("zoe-cap-frame");
    try { if (fr && fr.contentDocument) { fr.contentDocument.documentElement.dataset.theme = th; fr.contentDocument.documentElement.classList.toggle("light", !dk); } } catch (_) {}
    const s = document.getElementById("zoe-th-sel"); if (s) s.value = m;
  };
  const okSoc = (v, act) => {
    if (v !== null && v !== undefined && v !== "" && act) { const n = Math.round(Number(v)); if (Number.isFinite(n) && n >= 0 && n <= 100) { localStorage.setItem("zpp_last_valid_soc", String(n)); localStorage.setItem("zpp_soc", String(n)); return n; } }
    const c = localStorage.getItem("zpp_last_valid_soc") ?? localStorage.getItem("zpp_soc");
    return (c !== null && c !== "") ? Number(c) : 98;
  };
  const draw = () => {
    const e = document.getElementById("zoe-nav-st");
    if (e) e.textContent = ["🔋 " + st.soc + "%", st.chg, "SOH 81%", st.km.toLocaleString("fr-FR") + " km"].filter(Boolean).join(" · ");
    const net = document.getElementById("zoe-net-st"), adr = document.getElementById("zoe-addr-txt");
    if (net) { const on = navigator.onLine; net.textContent = on ? "🟢 EN LIGNE" : "🟠 HORS LIGNE"; net.style.color = on ? "#4ade80" : "#fbbf24"; }
    if (adr) adr.textContent = curUrl;
  };
  const go = (k) => {
    const t = U[k], u = new URL(t), same = (u.origin === location.origin) && (isLoc || u.pathname.split("/")[1] === location.pathname.split("/")[1]), old = document.getElementById("zoe-cap-frame");
    if (same) { if (old) old.remove(); location.assign(t); return; }
    curUrl = u.origin + u.pathname; setAct(k); draw();
    Array.from(document.body.children).forEach(el => { if (el.id !== "zoe-top-bar" && el.id !== "zoe-cap-frame") el.style.display = "none"; });
    let fr = old || document.createElement("iframe"); fr.id = "zoe-cap-frame"; fr.style.cssText = "width:100%;height:calc(100vh - 68px);border:none;display:block;"; fr.src = t;
    fr.onload = () => applyTh(localStorage.getItem("zoe_theme") || "dark"); if (!old) document.body.appendChild(fr);
  };
  const reload = async () => { try { if ("serviceWorker" in navigator) for (const g of await navigator.serviceWorker.getRegistrations()) await g.unregister(); if ("caches" in window) for (const k of await caches.keys()) await caches.delete(k); } catch (_) {} const u = new URL(location.href); u.searchParams.set("v", Date.now()); location.replace(u.toString()); };
  const doSnap = async (ev) => { const btn = ev.currentTarget, old = btn.textContent; btn.textContent = "⏳ Capture..."; try { const fr = document.getElementById("zoe-cap-frame"); let el = document.body; if (fr) { try { el = fr.contentDocument.body; } catch (_) { location.assign(fr.src); return; } } if (!window.html2canvas) await new Promise((ok, ko) => { const s = document.createElement("script"); s.src = "./html2canvas.min.js"; s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); scrollTo(0, 0); const w = el.scrollWidth, ht = el.scrollHeight, cv = await window.html2canvas(el, { backgroundColor: "#0f172a", scale: 2, useCORS: true, scrollX: 0, scrollY: 0, width: w, height: ht, windowWidth: w, windowHeight: ht }), fn = "ZOE_Capture_" + new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-") + ".png"; cv.toBlob(async (bl) => { try { await navigator.clipboard.write([new ClipboardItem({ "image/png": bl })]); } catch (_) {} const a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = fn; document.body.appendChild(a); a.click(); a.remove(); }, "image/png"); btn.textContent = "✅ Capture OK"; } catch (e) { btn.textContent = "❌ " + e.message; } setTimeout(() => { btn.textContent = old; }, 2500); };
  const bar = () => { if (document.getElementById("zoe-top-bar") || !document.body) return; const h = location.href.toLowerCase(), curK = h.includes("zoe-planner-pro") ? "p" : (h.includes("multitool") ? "m" : (h.includes("widgets") ? "w" : "c")); const wrap = document.createElement("div"); wrap.id = "zoe-top-bar"; wrap.style.cssText = "position:sticky;top:0;z-index:99999;background:#0f172a;border-bottom:1px solid #334155;font-family:-apple-system,sans-serif;"; const d = document.createElement("div"); d.style.cssText = "padding:6px 8px;display:flex;flex-wrap:nowrap;overflow-x:auto;align-items:center;gap:5px;scrollbar-width:none;"; const btn = (id, t, fn) => { const x = document.createElement("button"); if (id) x.id = id; x.type = "button"; x.textContent = t; x.style.cssText = "border:1px solid #334155;background:#1e293b;color:#f8fafc;padding:4px 8px;border-radius:7px;font-size:11.5px;flex-shrink:0;font-weight:700;cursor:pointer;"; x.onclick = fn; return x; }; const thSel = document.createElement("select"); thSel.id = "zoe-th-sel"; thSel.style.cssText = "border:1px solid #334155;background:#1e293b;color:#f8fafc;padding:3px 6px;border-radius:7px;font-size:11.5px;font-weight:700;height:27px !important;width:auto !important;flex-shrink:0;cursor:pointer;"; thSel.innerHTML = '<option value="auto">🌓 Auto</option><option value="light">☀️ Clair</option><option value="dark">🌙 Sombre</option>'; thSel.onchange = () => applyTh(thSel.value); d.append(btn("", "🔄 Actualiser", reload), btn("zbtn-c", "📒 Carnet Zoé", () => go("c")), btn("zbtn-p", "🚀 ZOE Planner Pro", () => go("p")), btn("zbtn-m", "⚡ Tout-en-Un", () => go("m")), btn("zbtn-w", "📊 Widgets", () => go("w")), thSel, btn("", "📸 Capture", doSnap)); const s = document.createElement("div"); s.id = "zoe-nav-st"; s.style.cssText = "margin-left:auto;color:#e2e8f0;font-size:11.5px;font-weight:700;padding:4px 8px;flex-shrink:0;white-space:nowrap;background:#1e293b;border:1px solid #334155;border-radius:8px;"; d.appendChild(s); const ab = document.createElement("div"); ab.id = "zoe-addr-bar"; ab.style.cssText = "display:flex;align-items:center;gap:8px;padding:3px 10px;background:#020617;border-top:1px solid #1e293b;font-size:11px;color:#94a3b8;font-family:ui-monospace,monospace;overflow:hidden;"; ab.innerHTML = '<span id="zoe-net-st" style="font-weight:700;flex-shrink:0"></span><span style="color:#475569">|</span><span id="zoe-addr-txt" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#cbd5e1"></span>'; wrap.append(d, ab); document.body.insertBefore(wrap, document.body.firstChild); setAct(curK); applyTh(localStorage.getItem("zoe_theme") || "dark"); draw(); document.querySelectorAll("button").forEach(b => { if (["Auto","Clair","Sombre"].includes(b.textContent.trim()) && b.parentElement) b.parentElement.style.display = "none"; }); };
  addEventListener("online", draw); addEventListener("offline", draw); matchMedia("(prefers-color-scheme:dark)").addEventListener("change", () => { if ((localStorage.getItem("zoe_theme") || "auto") === "auto") applyTh("auto"); });
  const chg = async () => { try { const r = await fetch("http://" + ["local", "host"].join("") + ":8888/tapo?_=" + Date.now()); const t = await r.json(); if (t && typeof t.w === "number") { st.chg = t.w > 50 ? "⚡ +" + (t.w / 1000).toFixed(2).replace(".", ",") + " kW" : ""; draw(); return; } } catch (_) {} draw(); };
  const tlm = async () => { const tok = localStorage.getItem("zpp_abrp_tok") || "c95c6cdc-8e05-46ad-98b8-396849c728f5", key = "32b2162f-9599-4647-8139-66e9f9528370"; try { const r = await fetch("https://" + ["api", "iternio", "com"].join(".") + "/1/tlm/get_telemetry?api_key=" + key + "&token=" + encodeURIComponent(tok) + "&_=" + Date.now()); const j = await r.json(), t = j?.result?.telemetry || j?.result || j; if (t && typeof t === "object") { const cs = t.soc ?? t.battery_soc ?? j?.result?.last_telemetry?.soc, act = Boolean(t.utc || t.odometer || t.voltage || t.is_charging !== undefined); if (cs !== null && cs !== undefined && cs !== "" && act) { st.soc = okSoc(cs, true); if (typeof window.updSoc === "function") window.updSoc(st.soc); } if (typeof t.odometer === "number" && t.odometer > 1000) { st.km = Math.round(t.odometer); localStorage.setItem("zpp_km", String(st.km)); } } } catch (_) {} await chg(); };
  let lr = localStorage.getItem("zoe_rel") || "0"; setInterval(() => { const c = localStorage.getItem("zoe_rel") || "0"; if (c !== lr && Number(c) > 0) { lr = c; reload(); } }, 2500);
  window.pullAbrpApi = tlm;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { bar(); tlm(); setInterval(tlm, 15000); }); else { bar(); tlm(); setInterval(tlm, 15000); }
})();
;(function(){if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js?v=zoe-v1798078822').then(reg=>reg.update());let rf=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!rf){rf=true;location.reload();}});}})();
