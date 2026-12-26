/* ZOE_BLOCK_LOCAL_TAPO_XHR_V2 */
(function(){
  if (typeof window === "undefined" || window.__zoeBlockLocalTapoV2) return;
  window.__zoeBlockLocalTapoV2 = true;
  const isHttps = typeof location !== "undefined" && location.protocol === "https:";
  const isBlockedLocal = (u) => typeof u === "string" && /^https?:\/\/(?:localhost|127\.0\.0\.1):8888\/tapo\b/i.test(u);
  if (!isHttps) return;

  if (typeof window.fetch === "function") {
    const _fetch = window.fetch.bind(window);
    window.fetch = function(input, init){
      const url = typeof input === "string" ? input : (input && input.url) || "";
      if (isBlockedLocal(url)) {
        return Promise.resolve(new Response("{\"ok\":false,\"local\":true}", {
          status: 200,
          headers: { "Content-Type": "application/json" }
        }));
      }
      return _fetch(input, init);
    };
  }

  if (typeof window.XMLHttpRequest === "function") {
    const _open = XMLHttpRequest.prototype.open;
    const _send = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function(method, url){
      this.__zoeBlocked = isBlockedLocal(String(url || ""));
      if (this.__zoeBlocked) return;
      return _open.apply(this, arguments);
    };
    XMLHttpRequest.prototype.send = function(){
      if (this.__zoeBlocked) return;
      return _send.apply(this, arguments);
    };
  }
})();

/* ZOE_BLOCK_MIXED_LOCALHOST_FETCH */
(function(){
  if (typeof window === 'undefined' || window.__zoeBlockMixedLocalhost) return;
  window.__zoeBlockMixedLocalhost = true;
  const isHttpsPage = (typeof location !== 'undefined' && location.protocol === 'https:');
  const isLocalHttp = (u) => typeof u === 'string' && /^http:\/\/(?:localhost|127\.0\.0\.1):8888\b/i.test(u);

  if (isHttpsPage && typeof window.fetch === 'function') {
    const origFetch = window.fetch.bind(window);
    window.fetch = function(input, init){
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      if (isLocalHttp(url)) {
        return Promise.resolve(new Response('{}', { status: 204, statusText: 'No Content' }));
      }
      return origFetch(input, init);
    };
  }
})();

/* ZOE_MASTER_PDC_START */
(function(){
  const IRVE_CACHE = {};
  const OFFLINE_T2 = {"38230":3,"01500":2,"01250":2,"69400":2,"71680":4,"21200":4,"21210":2,"43100":4,"63500":2,"39600":4,"25400":4,"42300":4,"43700":2,"48000":2,"12740":2,"81000":4,"31770":4,"38270":2,"84200":2,"84120":2,"23200":2,"23000":2,"42600":2,"63300":2,"87200":2,"63200":2,"42152":2,"26240":2,"17250":2};
  const fmt = (tot, conn, kw) => {
    const k = String(kw || '22').replace(/\s*kW$/i, '').trim() || '22';
    const c = String(conn || 'T2S').trim().toUpperCase();
    const dot = !tot ? '🟢' : (Number(tot) <= 0 ? '🔴' : '🟢');
    const top = tot ? (dot + ' ' + tot + '/' + tot + ' ' + c) : (dot + ' PDC ' + c);
    return '<span class="zoe-pdc-2l"><span>' + top + '</span><span class="kw">' + k + ' kW</span></span>';
  };
  window.ZOE_PDC_BADGE = function(step){
    const conn = String((step && step.n) || '').trim().toUpperCase();
    if(conn !== 'T2S' && conn !== 'T2A') return '';
    const m = String((step && step.r) || '').match(/\b(\d{5})\b/);
    const cp = m ? m[1] : '';
    const kwMatch = String((step && step.r) || '').match(/(\d+(?:[.,]\d+)?)\s*kW/i);
    const kw = kwMatch ? kwMatch[1].replace(',', '.') : '22';
    const tip = (conn === 'T2A' ? 'Câble Type 2 attaché à la borne (22 kW AC)' : 'Socle Type 2 avec obturateurs (22 kW AC)') + ' — Cliquer pour ouvrir Chargemap';
    const defTot = OFFLINE_T2[cp] || '';
    const label = fmt(defTot, conn, kw);
    const click = cp ? ' onclick="window.open(\'https://chargemap.com/search?q=' + cp + '\',\'_blank\')"' : '';
    return '<span class="zoe-master-pdc" data-cp="'+cp+'" data-conn="'+conn+'" data-kw="'+kw+'" title="'+tip+'"'+click+' style="background:#064e3b;color:#6ee7b7;border:1px solid #059669;padding:2px 8px;border-radius:10px;font-size:11px;font-weight:800;cursor:pointer">'+label+'</span>';
  };
  window.ZOE_HYDRATE_PDC = function(root){
    const scope = root || document;
    scope.querySelectorAll('.zoe-master-pdc').forEach(async el => {
      const cp = el.dataset.cp, conn = el.dataset.conn, kw = el.dataset.kw || '22';
      if(!cp) return;
      if(!IRVE_CACHE[cp]){
        IRVE_CACHE[cp] = fetch("https://opendatasoft.com" + encodeURIComponent("code_postal='" + cp + "' AND prise_type_2='true'"))
          .then(r => r.ok ? r.json() : null)
          .then(j => {
            const recs = (j && j.results) || [];
            return recs.length ? recs.reduce((a, x) => a + (parseInt(x.nbre_pdc, 10) || 1), 0) : (OFFLINE_T2[cp] || 0);
          }).catch(() => OFFLINE_T2[cp] || 0);
      }
      const tot = await IRVE_CACHE[cp];
      if(tot > 0) el.innerHTML = fmt(tot, conn, kw);
    });
  };
})();
/* ZOE_MASTER_PDC_END */


window.ZOE_SAFE_SOC=function(v){const n=Number(v);if(n>0&&n<=100){try{localStorage.setItem('zoe_soc_ok',String(n));}catch(e){}return n;}const s=Number(localStorage.getItem('zoe_soc_ok')||'0');return(s>0&&s<=100)?s:100;};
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
    if (e) e.textContent = ["🔋 " + window.ZOE_SAFE_SOC(st.soc) + "%", st.chg, "SOH 81%", st.km.toLocaleString("fr-FR") + " km"].filter(Boolean).join(" · ");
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
    fr.onload = () => { try { if (fr.contentDocument) applyTh(localStorage.getItem("zoe_theme") || "dark"); } catch (_) {} }; if (!old) document.body.appendChild(fr);
  };
  const reload = async () => { try { if ("serviceWorker" in navigator) for (const g of await navigator.serviceWorker.getRegistrations()) await g.unregister(); if ("caches" in window) for (const k of await caches.keys()) await caches.delete(k); } catch (_) {} const u = new URL(location.href); u.searchParams.set("v", Date.now()); location.replace(u.toString()); };
  const doSnap = async (ev) => { const btn = ev.currentTarget, old = btn.textContent; btn.textContent = "⏳ Capture..."; try { const fr = document.getElementById("zoe-cap-frame"); let el = document.body; if (fr) { try { if (!fr.contentDocument || !fr.contentDocument.body) throw 1; el = fr.contentDocument.body; } catch (_) { location.assign(fr.src); return; } } if (!window.html2canvas) await new Promise((ok, ko) => { const s = document.createElement("script"); s.src = "./html2canvas.min.js"; s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); scrollTo(0, 0); const w = el.scrollWidth, ht = el.scrollHeight, cv = await window.html2canvas((el || document.querySelector(".wrap, .container, main") || document.body), { backgroundColor: "#0f172a", scale: 2, useCORS: true, scrollX: 0, scrollY: 0, width: w, height: ht, windowWidth: w, windowHeight: ht }), fn = "ZOE_Capture_" + new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-") + ".png"; cv.toBlob(async (bl) => { try { await navigator.clipboard.write([new ClipboardItem({ "image/png": bl })]); } catch (_) {} const a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = fn; document.body.appendChild(a); a.click(); a.remove(); }, "image/png"); btn.textContent = "✅ Capture OK"; } catch (e) { btn.textContent = "❌ " + e.message; } setTimeout(() => { btn.textContent = old; }, 2500); };
  const bar = () => { if (document.getElementById("zoe-top-bar") || !document.body) return; const h = location.href.toLowerCase(), curK = h.includes("zoe-planner-pro") ? "p" : (h.includes("multitool") ? "m" : (h.includes("widgets") ? "w" : "c")); const wrap = document.createElement("div"); wrap.id = "zoe-top-bar"; wrap.style.cssText = "position:sticky;top:0;z-index:99999;background:#0f172a;border-bottom:1px solid #334155;font-family:-apple-system,sans-serif;"; const d = document.createElement("div"); d.style.cssText = "padding:6px 8px;display:flex;flex-wrap:nowrap;overflow-x:auto;align-items:center;gap:5px;scrollbar-width:none;"; const btn = (id, t, fn) => { const x = document.createElement("button"); if (id) x.id = id; x.type = "button"; x.textContent = t; x.style.cssText = "border:none;background:#1e293b;color:#f8fafc;padding:4px 8px;border-radius:7px;font-size:11.5px;flex-shrink:0;font-weight:700;cursor:pointer;"; x.onclick = fn; return x; }; const thSel = document.createElement("select"); thSel.id = "zoe-th-sel"; thSel.style.cssText = "border:none;background:#1e293b;color:#f8fafc;padding:3px 6px;border-radius:7px;font-size:11.5px;font-weight:700;height:27px !important;width:auto !important;flex-shrink:0;cursor:pointer;"; thSel.innerHTML = '<option value="auto">🌓 Auto</option><option value="light">☀️ Clair</option><option value="dark">🌙 Sombre</option>'; thSel.onchange = () => applyTh(thSel.value); d.append(btn("", "🔄 Actualiser", reload), btn("zbtn-c", "📒 Carnet Zoé", () => go("c")), btn("zbtn-p", "🚀 ZOE Planner Pro", () => go("p")), btn("zbtn-m", "⚡ Tout-en-Un", () => { if (location.protocol === "https:") { window.open(U.m, "_blank"); } else { go("m"); } }), btn("zbtn-w", "📊 Widgets", () => go("w")), thSel, btn("", "📸 Capture", doSnap)); const s = document.createElement("div"); s.id = "zoe-nav-st"; s.style.cssText = "margin-left:auto;color:#e2e8f0;font-size:11.5px;font-weight:700;padding:4px 8px;flex-shrink:0;white-space:nowrap;background:#1e293b;border:none;border-radius:8px;"; d.appendChild(s); const ab = document.createElement("div"); ab.id = "zoe-addr-bar"; ab.style.cssText = "display:flex;align-items:center;gap:8px;padding:3px 10px;background:#020617;border-top:1px solid #1e293b;font-size:11px;color:#94a3b8;font-family:ui-monospace,monospace;overflow:hidden;"; ab.innerHTML = '<span id="zoe-net-st" style="font-weight:700;flex-shrink:0"></span><span style="color:#475569">|</span><span id="zoe-addr-txt" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#cbd5e1"></span>'; wrap.append(d, ab); document.body.insertBefore(wrap, document.body.firstChild); setAct(curK); applyTh(localStorage.getItem("zoe_theme") || "dark"); draw(); document.querySelectorAll("button").forEach(b => { if (["Auto","Clair","Sombre"].includes(b.textContent.trim()) && b.parentElement) b.parentElement.style.display = "none"; }); };
  addEventListener("online", draw); addEventListener("offline", draw); matchMedia("(prefers-color-scheme:dark)").addEventListener("change", () => { if ((localStorage.getItem("zoe_theme") || "auto") === "auto") applyTh("auto"); });
  const chg = async () => { try { const r = await fetch("http://" + ["local", "host"].join("") + ":8888/tapo?_=" + Date.now()); const t = await r.json(); if (t && typeof t.w === "number") { st.chg = t.w > 50 ? "⚡ +" + (t.w / 1000).toFixed(2).replace(".", ",") + " kW" : ""; draw(); return; } } catch (_) {} draw(); };
  const tlm = async () => { const tok = localStorage.getItem("zpp_abrp_tok") || "c95c6cdc-8e05-46ad-98b8-396849c728f5", key = "32b2162f-9599-4647-8139-66e9f9528370"; try { const r = await fetch("https://" + ["api", "iternio", "com"].join(".") + "/1/tlm/get_telemetry?api_key=" + key + "&token=" + encodeURIComponent(tok) + "&_=" + Date.now()); const j = await r.json(), t = j?.result?.telemetry || j?.result || j; if (t && typeof t === "object") { const cs = window.ZOE_SAFE_SOC(t.soc) ?? t.battery_soc ?? j?.result?.last_telemetry?.soc, act = Boolean(t.utc || t.odometer || t.voltage || t.is_charging !== undefined); if (cs !== null && cs !== undefined && cs !== "" && act) { st.soc = okSoc(cs, true); if (typeof window.updSoc === "function") window.updSoc(window.ZOE_SAFE_SOC(st.soc)); } if (typeof t.odometer === "number" && t.odometer > 1000) { st.km = Math.round(t.odometer); localStorage.setItem("zpp_km", String(st.km)); } } } catch (_) {} await chg(); };
  let lr = localStorage.getItem("zoe_rel") || "0"; setInterval(() => { const c = localStorage.getItem("zoe_rel") || "0"; if (c !== lr && Number(c) > 0) { lr = c; reload(); } }, 2500);
  window.pullAbrpApi = tlm;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { bar(); tlm(); setInterval(tlm, 15000); }); else { bar(); tlm(); setInterval(tlm, 15000); }
})();
;(function(){if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js?v=zoe-v1798078822').then(reg=>reg.update());let rf=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!rf){rf=true;location.reload();}});}})();
window.AVAIL={"powerdot": "powerdot.png?v=1798153122", "chargepoint": "chargepoint.png?v=1798153122", "auchan": "auchan.svg?v=1798153122", "lidl": "lidl.svg?v=1798153122", "tesla": "tesla.png", "leplein": "leplein.svg?v=1798153122", "leclerc": "leclerc.svg?v=1798153122", "carrefour": "carrefour.svg?v=1798153122", "fastned": "fastned.png?v=1798153122", "atlante": "atlante.svg", "intermarche": "intermarche.png", "pluginn": "pluginn.png", "superu": "superu.svg?v=1798153122", "powerdot": "powerdot.png?v=1798153122", "pd": "powerdot.png?v=1798153122", "alpine": "alpine.png", "renault": "renault.svg", "leclerc": "leclerc.svg?v=1798153122", "bretonni": "leclerc.svg?v=1798153122", "sowatt": "sowatt.png?v=1798153122", "freshmile": "freshmile.svg", "izivia": "izivia.png"};
function fmtOp(txt,isEnd,conn,pauseOnly){
  const svg=p=>'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
  const btn=(c,t,i,l)=>'<span class="bdg '+c+'" title="'+t+'">'+i+(l?'<span>'+l+'</span>':'')+'</span>';
  const iH=svg('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/>'),iD=svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>');
  const iL=svg('<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>'),iW='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4.5" r="2.2" fill="currentColor" stroke="none"/><path d="M11 8.5v6h5.5l2 5"/><path d="M11 11.5h4.5"/><path d="M13.5 17.5a4.5 4.5 0 1 1-4.2-6.1"/></svg>';
  const iM=svg('<path d="M3 9l2-5h14l2 5"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/>'),iA=svg('<polygon points="12 2 2 7 22 7 12 2"/><line x1="6" y1="10" x2="6" y2="18"/><line x1="12" y1="10" x2="12" y2="18"/><line x1="18" y1="10" x2="18" y2="18"/><line x1="2" y1="21" x2="22" y2="21"/>');
  const iO=svg('<path d="M12 2v6"/><path d="M8 8h8v4a4 4 0 0 1-8 0V8z"/><path d="M12 16v6"/>'),iN=svg('<polygon points="3 11 22 2 13 21 11 13 3 11"/>');
  let s=(txt||'').replace(/\s*·\s*/g,' · ').replace(/^\s*—\s*/,'').trim();
  if(isEnd&&/term|domicile/i.test(s))return btn('dom','Domicile (Départ / Retour)',iH,'Domicile')+'|||||||||';
  const cOps=[['leplein','Le Plein',/le\s*plein/i],['pluginn','Plug Inn',/plug\s*inn|60\s*route\s*du\s*village|39100\s*dole|21210\s*saulieu|69400\s*villefranche/i],['powerdot','Powerdot',/powerdot/i],['atlante','Atlante',/atlante/i],['sowatt','Sowatt',/sowatt/i],['izivia','Izivia',/izivia/i],['freshmile','Freshmile',/freshmile/i],['driveco','Driveco',/driveco/i],['total','TotalEnergies',/total/i],['engie','Engie',/engie/i],['chargepoint','ChargePoint',/charge\s*point/i],['allego','Allego',/allego/i],['ionity','Ionity',/ionity/i],['fastned','Fastned',/fastned/i],['tesla','Tesla',/tesla/i]];
  const sOps=[['lidl','Lidl',/lidl/i],['aldi','Aldi',/aldi/i],['intermarche','Intermarché',/intermarch[eé]/i],['leclerc','E.Leclerc',/leclerc/i],['carrefour','Carrefour',/carrefour/i],['auchan','Auchan',/auchan/i],['superu','Super U',/super\s*u|syst[eè]me\s*u/i],['netto','Netto',/netto/i],['casino','Casino',/casino/i],['monoprix','Monoprix',/monoprix/i]];
  let cOp='',sOp='',hasStore=false;
  for(const [k,l,rx] of cOps){if(rx.test(s)){cOp+=AVAIL[k]?'<span class="op" title="'+l+'"><img src="./logos/'+AVAIL[k]+'" alt="'+l+'"></span>':'<span class="op">'+l+'</span>';break;}}
  for(const [k,l,rx] of sOps){if(rx.test(s)){hasStore=true;sOp+=AVAIL[k]?'<span class="op" title="'+l+'"><img src="./logos/'+AVAIL[k]+'" alt="'+l+'" style="height:18px;max-width:74px;width:auto;object-fit:contain;display:block"></span>':'<span class="op">'+l+'</span>';break;}}
  const isLng=/plug\s*inn/i.test(s)&&/saulieu|villefranche|dole/i.test(s),isAdm=/\bADMIN\b/i.test(s),isTossiat=/01250\s*tossiat/i.test(s);
  let prio='',srv='',opt='';
  if(/\bcible\b/i.test(s))prio+=btn('dst','Destination',iD,'Destination');
  if(isLng)srv+=btn('lng','Lounge Plug Inn : WC PMR 24/24 + Distributeurs',iL,'LOUNGE');
  else{if(/WC\s+PMR\s+24\/24/i.test(s))srv+=btn('wc','WC PMR 24/24',iW,'WC PMR · 24/24');else if(/WC\s+PMR/i.test(s))srv+=btn('wc','WC PMR',iW,'WC PMR');if(/\b(?:comm|MAG)\b/i.test(s)&&!hasStore&&!isTossiat&&!/place\s*de\s*la\s*mairie.*38230/i.test(s))srv+=btn('mag','Magasin / Commerce',iM,'MAG');}
  if(isAdm)srv+=btn('adm','Administration',iA,'ADMIN');
  if(/\bopt\b/i.test(s))opt+=btn('','Borne Option',iO,'OPT');
  if(/\babrp\b/i.test(s))opt+=btn('','Itinéraire ABRP',iN,'ABRP');
  let addr=s.replace(/\((?:Intermarch[eé]|E\.?Leclerc|Carrefour|Auchan|Super\s*U|Syst[eè]me\s*U|Lidl|Aldi|Sowatt|Powerdot|Atlante|Plug\s*Inn)[^)]*\)/gi,'').replace(/\b(?:term|cible|comm|MAG|opt|abrp|ADMIN)\b/gi,'').replace(/WC\s+PMR(?:\s+24\/24)?/gi,'').replace(/\b(?:Lidl|Aldi|Supercharger\s+Tesla|Tesla|Sowatt(?:\s+Solutions)?|Plug\s*Inn(?:\s+Fast\s+Charge)?|Intermarch[eé]|E\.?Leclerc|Carrefour|Auchan|Super\s*U|Syst[eè]me\s*U|Powerdot|Atlante|Ionity|Fastned|Netto|Casino|Monoprix|Le\s*Plein)\b/gi,'').replace(/[()—-]+/g,' ').replace(/^[·,\s]+/,'').replace(/^Mairie\s+(?=Place de la Mairie)/i,'').replace(/\s{2,}/g,' ').trim();
  const OFFICIAL=[[/place\s*de\s*la\s*mairie.*38230/i,'Mairie de Tignieu-Jameyzieu'],[/42110\s*feurs/i,'Zone Commerciale — Feurs'],[/42300\s*roanne/i,'Port de Roanne'],[/42590\s*neulise/i,'Aire de Neulise N82'],[/42130\s*montverdun/i,'Le Bourg — Montverdun'],[/42220\s*bourg/i,"Place de l'Hôtel de Ville"],[/26390\s*hauterives/i,'Mairie de Hauterives'],[/38780\s*oytier/i,"Mairie d'Oytier-Saint-Oblas"],[/1655\s*route\s*du\s*village/i,'Mairie de Montagnat'],[/60\s*route\s*du\s*village/i,'Restaurant Le Pétrin'],[/01250\s*tossiat/i,'Supercharger Tesla'],[/39800\s*poligny/i,'Champ de Foire — Poligny'],[/25400\s*taillecourt/i,'Mairie de Taillecourt'],[/1\s*avenue\s*du\s*colonel/i,'Station de recharge Sowatt Solutions'],[/21200\s*beaune/i,'Station Plug Inn Beaune'],[/39100\s*dole/i,'Station Plug Inn Dole'],[/21210\s*saulieu/i,'Station Plug Inn Saulieu'],[/69400\s*villefranche/i,'Station Plug Inn Villefranche'],[/route\s*du\s*rolland|38390\s*bouvesse/i,'Mairie de Bouvesse-Quirieu']];
  let lieu='',voie=addr;
  if(!/^(?:\d+\s+|Route\b|Avenue\b|Rue\b|Boulevard\b|Place\b|Chemin\b|All[eé]e\b|Impasse\b|Zone\b|ZA\b|ZI\b|ZAC\b|RD\d+|RN\d+|D\d+)/i.test(addr)){
    const mSplit=addr.match(/^([^,·]+?)(?:\s*·\s*|,\s*|\s+)(?=\d+\s+|Route\b|Avenue\b|Rue\b|Boulevard\b|Place\b|Chemin\b|All[eé]e\b|Impasse\b|Zone\b|ZA\b|ZI\b|ZAC\b|RD\d+|RN\d+|D\d+)/i);
    if(mSplit){lieu=mSplit[1].trim();voie=addr.slice(mSplit[0].length).trim();}
  }
  if(!lieu){for(const [rx,nom] of OFFICIAL){if(rx.test(s)){lieu=nom;break;}}}
  if(hasStore)lieu='';
  const topLine=(sOp?'<span class="opgrp">'+sOp+'</span>':'')+(prio?'<span class="taggrp">'+prio+'</span>':'')+(lieu?'<b>'+lieu+'</b>':'');
  const main=(sOp||lieu)?'<div style="display:flex;flex-direction:column;gap:2px;line-height:1.25"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">'+topLine+'</div><span style="color:var(--muted);font-size:12px">'+voie+'</span></div>':((prio?'<span class="taggrp">'+prio+'</span>':'')+(voie?'<span>'+voie+'</span>':''));
  return main+'|||'+srv+'|||'+opt+'|||'+cOp;
}
window.ZOE_FMT=fmtOp;

;(function(){
  const ch = ('BroadcastChannel' in window) ? new BroadcastChannel('zoe_sync') : null;
  let pending = false, timer = null;
  function isBusy(){
    try {
      if (window.ZOE_BUSY) return true;
      if (localStorage.getItem('zoe_busy') === '1' && (Date.now() - Number(localStorage.getItem('zoe_busy_ts')||0)) < 120000) return true;
      const out = document.getElementById('out') || document.querySelector('pre');
      if (out && /Exécution en cours|Deploiement GitHub Pages/i.test(out.textContent || '')) return true;
    } catch(e) { Object.keys(window.ZOE_LIVE).forEach(cp => { document.querySelectorAll('[data-cp="'+cp+'"]').forEach(el => { const i=window.ZOE_LIVE[cp]; el.innerHTML='🟢 '+i.free+'/'+i.total+' PDC'; el.style.cssText='background:rgba(16,185,129,0.2);color:#6ee7b7;border:none;padding:2px 6px;border-radius:6px;font-size:11px;font-weight:800'; el.title='PAN IRVE ('+i.op+') — Cliquer pour ouvrir sur Chargemap'; }); }); }
    return false;
  }
  async function ensure8888(){
    try {
      const c = new AbortController(); setTimeout(() => c.abort(), 1200);
      const res = await fetch('http://127.0.0', { signal: c.signal, cache: 'no-store' });
      if (!res.ok) throw new Error('down');
    } catch(e) {
      try { await fetch('http://127.0.0', { mode: 'no-cors' }); } catch(_) {}
      await new Promise(ok => setTimeout(ok, 900));
    }
  }
  async function execSafeReload(broadcast){
    if (isBusy()) {
      pending = true;
      if (!timer) timer = setInterval(() => { if (!isBusy() && pending) { clearInterval(timer); timer = null; pending = false; execSafeReload(broadcast); } }, 800);
      return;
    }
    const last = Number(sessionStorage.getItem('zoe_last_rl') || 0);
    if (Date.now() - last < 2500) return;
    sessionStorage.setItem('zoe_last_rl', String(Date.now()));
    await new Promise(ok => setTimeout(ok, 450));
    await ensure8888();
    try {
      if ('caches' in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); }
      if ('serviceWorker' in navigator) { const regs = await navigator.serviceWorker.getRegistrations(); await Promise.all(regs.map(reg => reg.update())); }
    } catch(e) { Object.keys(window.ZOE_LIVE).forEach(cp => { document.querySelectorAll('[data-cp="'+cp+'"]').forEach(el => { const i=window.ZOE_LIVE[cp]; el.innerHTML='🟢 '+i.free+'/'+i.total+' PDC'; el.style.cssText='background:rgba(16,185,129,0.2);color:#6ee7b7;border:none;padding:2px 6px;border-radius:6px;font-size:11px;font-weight:800'; el.title='PAN IRVE ('+i.op+') — Cliquer pour ouvrir sur Chargemap'; }); }); }
    if (broadcast) {
      if (ch) ch.postMessage('reload');
      try { localStorage.setItem('zoe_force_reload', String(Date.now())); } catch(e) { Object.keys(window.ZOE_LIVE).forEach(cp => { document.querySelectorAll('[data-cp="'+cp+'"]').forEach(el => { const i=window.ZOE_LIVE[cp]; el.innerHTML='🟢 '+i.free+'/'+i.total+' PDC'; el.style.cssText='background:rgba(16,185,129,0.2);color:#6ee7b7;border:none;padding:2px 6px;border-radius:6px;font-size:11px;font-weight:800'; el.title='PAN IRVE ('+i.op+') — Cliquer pour ouvrir sur Chargemap'; }); }); }
    }
    const u = new URL(location.href); u.searchParams.set('_r', Date.now());
    location.replace(u.toString());
  }
  window.ZOE_HARD_RELOAD = () => execSafeReload(true);
  if (ch) ch.onmessage = e => { if (e.data === 'reload') execSafeReload(false); };
  window.addEventListener('storage', e => { if (e.key === 'zoe_force_reload') execSafeReload(false); });
  window.addEventListener('keydown', e => {
    const k = (e.key || '').toLowerCase();
    if (e.metaKey && (k === 'r' || e.code === 'KeyR' || (e.altKey && e.code === 'KeyE'))) { e.preventDefault(); execSafeReload(true); }
  }, true);
  document.addEventListener('click', e => {
    const btn = e.target.closest('#zbtn-r, [data-action="reload"]');
    if (btn) { e.preventDefault(); execSafeReload(true); }
  }, true);
})();

;(function(){
  

;(function(){
  var origFmt = window.ZOE_FMT;
  if (typeof origFmt !== 'function') return;
  var btnStyle = 'display:inline-flex;align-items:center;justify-content:center;height:28px;background:#ffffff;padding:3px 10px;border-radius:7px;border:none;vertical-align:middle';
  var imgStyle = 'height:18px;max-width:74px;width:auto;object-fit:contain;display:block;image-rendering:-webkit-optimize-contrast';
  window.ZOE_FMT = function(txt, isEnd, conn, pauseOnly) {
    var s = String(txt || '');
    var mConc = s.match(/(Concession\s+Renault|Alpine\s+Store)\s+([^·—]+?)\s*·\s*(.+)$/i);
    if (!mConc) return origFmt(txt, isEnd, conn, pauseOnly);
    var res = origFmt(txt, isEnd, conn, pauseOnly);
    var parts = res.split('|||');
    var brand = /alpine/i.test(mConc[1]) ? 'Alpine Store' : 'Concession Renault';
    var logo = /alpine/i.test(mConc[1]) ? 'alpine.svg?v=1798153122' : 'renault.svg?v=1798153122';
    var ville = mConc[2].trim();
    var addr = mConc[3].replace(/\s*·\s*(?:WC\s*PMR|24\/24).*$/i, '').trim();
    var addrLine = (addr.toLowerCase().indexOf(ville.toLowerCase()) === -1) ? (ville + ' · ' + addr) : addr;
    parts[0] = '<span title="' + brand + '" style="' + btnStyle + '"><img src="./logos/' + logo + '" alt="' + brand + '" style="' + imgStyle + '"></span><br><span style="font-size:12px;color:var(--muted)">' + addrLine + '</span>';
    if (!parts[3] || parts[3].indexOf('pluginn') === -1) {
      parts[3] = (parts[3] || '') + '<span title="Plug Inn" style="' + btnStyle + '"><img src="./logos/pluginn.png?v=20261226211148" alt="Plug Inn" style="' + imgStyle + '"></span>';
    }
    return parts.join('|||');
  };
})();

})();

;(function(){
  var baseFmt = window.ZOE_FMT;
  if (typeof baseFmt !== 'function') return;
  var btnStyle = 'display:inline-flex;align-items:center;justify-content:center;height:28px;background:#ffffff;padding:3px 10px;border-radius:7px;border:none;vertical-align:middle';
  var imgStyle = 'height:18px;max-width:74px;width:auto;object-fit:contain;display:block;image-rendering:-webkit-optimize-contrast';

  window.ZOE_FMT = function(txt, isEnd, conn, pauseOnly) {
    var s = String(txt || '');
    var isAlpine = /\b(?:Alpine\s+Store|Alpine)\b/i.test(s);
    var isRenault = !isAlpine && /\b(?:Concession\s+Renault|Renault)\b/i.test(s);
    var isMairie = !isAlpine && !isRenault && /\b(?:Mairie|H[ôo]tel\s+de\s+ville)\b/i.test(s);
    var isWc24 = /24\s*h?\s*\/\s*24|24\s*\/\s*7|7\s*j\s*\/\s*7/i.test(s);
    var isWcNormal = !isWc24 && /\b(?:wc|toilettes?|sanitaires?)\b.*\bpmr\b|\bpmr\b.*\b(?:wc|toilettes?|sanitaires?)\b/i.test(s);

    // Si WC PMR normal (non 24/24), le passer en optionnel pour la colonne OPTIONNEL
    var sForBase = (isWcNormal && !/^\s*opt\b/i.test(s)) ? ('opt — ' + s) : s;
    var out = baseFmt(sForBase, isEnd, conn, pauseOnly);
    var parts = out.split('|||');

    // Colonne 1 : nettoyer les badges inutiles (cible, option en doublon sur ligne 1, mag sur mairie)
    if (parts[0]) {
      parts[0] = parts[0].replace(/<span class="taggrp">[\s\S]*?<\/span>/g, function(m) {
        if (/\b(?:cible|option|optionnelle|opt)\b/i.test(m)) return '';
        if ((isAlpine || isRenault || isMairie) && /\b(?:commerces|comm|mag)\b/i.test(m)) return '';
        return m;
      });
      // Ne jamais mettre Destination sur un depart 0 km
      if (/^\s*(?:0\s*km\b.*)?domicile\b/i.test(s)) {
        parts[0] = parts[0].replace(/<span class="taggrp">[^<]*<span class="tag">[^<]*Destination<\/span><\/span>/gi, '');
      }
    }

    // Logos officiels Renault, Alpine, Mairie sur 2 lignes propres
    if (isAlpine || isRenault || isMairie) {
      var brand = isAlpine ? 'Alpine' : (isRenault ? 'Renault' : 'Mairie');
      var logo = isAlpine ? 'alpine.svg?v=1798154972' : (isRenault ? 'renault.svg?v=1798154972' : 'mairie.svg?v=1798154972');
      var keptTags = (parts[0].match(/<span class="taggrp">[\s\S]*?<\/span>/g) || []).join(' ');

      var cleanAddr = s
        .replace(/^\s*(?:cible|comm|opt|abrp|mag)\s*[·—-]\s*/gi, '')
        .replace(/\b(?:Concession\s+Renault|Renault|Alpine\s+Store|Alpine)\b\s*/gi, '')
        .replace(/(?:^|[·—-]\s*)(?:Mairie|H[ôo]tel\s+de\s+ville)(?:\s+(?:de|d'|du|des))?\s*/gi, '')
        .replace(/\s*[·—-]\s*(?:WC\s*PMR|24\s*h?\s*\/\s*24|abrp|opt|cible|comm)\b.*$/gi, '')
        .replace(/^([^·—-]+?)\s*[·—-]\s*(.+)$/, function(_, ville, reste) {
          return reste.toLowerCase().indexOf(ville.trim().toLowerCase()) === -1 ? (ville.trim() + ' · ' + reste.trim()) : reste.trim();
        })
        .trim();

      var line1 = '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">'
                + '<span title="' + brand + '" style="' + btnStyle + '"><img src="./logos/' + logo + '" alt="' + brand + '" style="' + imgStyle + '"></span>'
                + keptTags
                + '</div>';
      var line2 = '<span style="color:var(--muted);font-size:12px">' + cleanAddr + '</span>';
      parts[0] = '<div style="display:flex;flex-direction:column;gap:3px;line-height:1.25">' + line1 + line2 + '</div>';
    } else if (parts[0]) {
      // Nettoyer les residus techniques (abrp ·, WC PMR, 24/24) dans l'adresse des autres etapes
      parts[0] = parts[0]
        .replace(/\b(?:abrp|opt|cible|comm)\s*[·—-]\s*/gi, '').replace(/\bStation\s+de\s+recharge\s+(?=Sowatt\b)/gi, '')
        .replace(/\s*[·—-]\s*(?:WC\s*PMR|24\s*h?\s*\/\s*24)\b/gi, '');
    }

    // Colonne 2 (SERVICES) : afficher WC PMR 24/24 en vert quand applicable
    if (parts[1] && isWc24) {
      parts[1] = parts[1].replace(/WC\s*PMR/gi, 'WC PMR 24/24');
    }

    if (/\bsowatt\b/i.test(s) && parts[3]) { parts[3] = parts[3].replace(/<span[^>]*title="Plug Inn"[\s\S]*?<\/span>/gi, ''); }
    // Colonne 4 (BORNES) : logo Plug Inn si T2S / T2A
    var cUp = String(conn || '').trim().toUpperCase();
    if (/plug\s*inn|60\s*route\s*du\s*village/i.test(s) && !/lidl|freshmile/i.test(s) && !pauseOnly && (!parts[3] || parts[3].indexOf('pluginn') === -1)) {
      parts[3] = (parts[3] || '') + '<span title="Plug Inn" style="' + btnStyle + '"><img src="./logos/pluginn.png?v=20261226211148" alt="Plug Inn" style="' + imgStyle + '"></span>';
    }

    return parts.join('|||');
  };
})();

;/* ZOE_KW_AC */(function(){
  // Enrichit les pastilles T2S / T2A avec la puissance theorique AC (kW) issue de puissance_nominale IRVE
  function fmtKw(val) {
    var n = parseFloat(String(val || '').replace(',', '.'));
    if (!n || isNaN(n) || n <= 0) return '';
    if (n > 50) return '22 kW'; // Plafond chargeur Cameleon Zoe ZE40 R90 (22 kW AC)
    return (Number.isInteger(n) ? n : n.toFixed(1).replace('.0', '')) + ' kW';
  }

  // Hook sur fetch Open Data IRVE pour memoriser la puissance_nominale max des prises T2S / T2A par station
  window.ZOE_IRVE_KW = window.ZOE_IRVE_KW || {};
  var origFetch = window.fetch;
  if (typeof origFetch === 'function' && !origFetch._zoeKwWrapped) {
    window.fetch = function(url, opts) {
      var u = String(url || '');
      var p = origFetch.apply(this, arguments);
      if (/irve|odre|transport\.data\.gouv|opendatasoft/i.test(u)) {
        p.then(function(resp) {
          try {
            resp.clone().json().then(function(data) {
              var rows = data.results || data.records || (Array.isArray(data) ? data : []);
              rows.forEach(function(row) {
                var f = row.fields || row;
                var kw = f.puissance_nominale || f.p_nom || f.puissance || 0;
                var id = f.id_station_itinerance || f.id_station || f.nom_station || '';
                var prise = JSON.stringify(f).toLowerCase();
                if (kw && (/type_2|t2|ef/.test(prise))) {
                  var cleanKw = fmtKw(kw);
                  if (cleanKw && id) window.ZOE_IRVE_KW[String(id).toUpperCase()] = cleanKw;
                }
              });
            }).catch(function(){});
          } catch(e) {}
        }).catch(function(){});
      }
      return p;
    };
    window.fetch._zoeKwWrapped = true;
  }

  // Observateur DOM leger pour completer les pastilles "X/Y T2S" ou "X/Y T2A" avec "· 22 kW" (ou puissance IRVE detectee)
  function enrichPdcBadges(root) {
    var nodes = (root || document).querySelectorAll('.pdc-badge, .badge, span');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.children.length > 0) continue;
      var txt = el.textContent || '';
      if (false && /\b\d+\s*\/\s*\d+\s+T2[SA]\b/.test(txt) && !/kW/i.test(txt)) {
        var row = el.closest('tr, .step-card, .card, li, div[data-station]');
        var stId = row ? (row.getAttribute('data-station') || '') : '';
        var kw = (stId && window.ZOE_IRVE_KW[stId.toUpperCase()]) || '22 kW';
        el.textContent = txt.replace(/(\b\d+\s*\/\s*\d+\s+T2[SA])\b/, '$1 · ' + kw);
      }
    }
  }

  if (typeof MutationObserver !== 'undefined') {
    var obs = new MutationObserver(function(muts) {
      for (var i = 0; i < muts.length; i++) {
        if (muts[i].addedNodes && muts[i].addedNodes.length) {
          enrichPdcBadges(document.body);
          break;
        }
      }
    });
    if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    else window.addEventListener('DOMContentLoaded', function() {
      enrichPdcBadges(document.body);
      obs.observe(document.body, { childList: true, subtree: true });
    });
  }
})();

;/* ZOE_SOWATT_INTERMARCHE */(function(){
  var origFmt = window.ZOE_FMT;
  if (typeof origFmt !== 'function') return;
  var btnStyle = 'display:inline-flex;align-items:center;justify-content:center;height:28px;background:#ffffff;padding:3px 10px;border-radius:7px;border:none;vertical-align:middle';
  var imgStyle = 'height:18px;max-width:74px;width:auto;object-fit:contain;display:block;image-rendering:-webkit-optimize-contrast';

  window.ZOE_FMT = function(txt, isEnd, conn, pauseOnly) {
    var s = String(txt || '');
    var out = origFmt(txt, isEnd, conn, pauseOnly);
    if (!/\bsowatt\b/i.test(s)) return out;

    var parts = out.split('|||');
    if (parts[0] && parts[0].indexOf('intermarche.png') === -1) {
      var interBadge = '<span title="Intermarché" style="' + btnStyle + '"><img src="./logos/intermarche.png?v=20261226211148" alt="Intermarché" style="' + imgStyle + '"></span>';
      // Inserer le logo Intermarche juste avant "Sowatt Solutions"
      if (/Sowatt\s+Solutions/i.test(parts[0])) {
        parts[0] = parts[0].replace(/(?:Station\s+de\s+recharge\s+)?Sowatt\s+Solutions/i, interBadge);
      } else {
        parts[0] = interBadge + ' ' + parts[0];
      }
    }
    return parts.join('|||');
  };
})();

;/* ZOE_DEST_BADGE */(function(){
  var origFmt = window.ZOE_FMT;
  if (typeof origFmt !== 'function') return;
  window.ZOE_FMT = function(txt, isEnd, conn, pauseOnly) {
    var s = String(txt || '');
    var isOptStep = /^\s*(?:opt|option|abrp)\b|\b(?:opt|abrp)\s*[·—-]/i.test(s);
    var isHome = /^\s*(?:0\s*km\b.*)?domicile\b/i.test(s);
    var effectiveEnd = Boolean(isEnd) && !isOptStep && !isHome;

    var out = origFmt(txt, effectiveEnd, conn, pauseOnly);
    var parts = out.split('|||');
    if (parts[0]) {
      if (!effectiveEnd || /\bdomicile\b/i.test(s)) {
        parts[0] = parts[0].replace(/<span class="taggrp">[^<]*<span class="tag"[^>]*>[^<]*Destination<\/span><\/span>/gi, '');
      } else if (parts[0].indexOf('Destination') === -1) {
        var destBadge = '<span class="taggrp"><span class="tag" style="background:rgba(16,185,129,0.18);color:#34d399;border:1px solid rgba(16,185,129,0.4)">🏁 Destination</span></span>';
        if (parts[0].indexOf('flex-wrap:wrap">') !== -1) {
          parts[0] = parts[0].replace('flex-wrap:wrap">', 'flex-wrap:wrap">' + destBadge + ' ');
        } else {
          parts[0] = destBadge + ' ' + parts[0];
        }
      }
    }
    return parts.join('|||');
  };
})();

;(function(){
  const STORE_KEYS = ['alpine','mairie','lidl','intermarche','intermarché','leclerc','carrefour','auchan','superu','super u','aldi','netto','casino','monoprix','grand frais'];
  const OP_KEYS = ['freshmile','sowatt','pluginn','plug inn','tesla','powerdot','izivia','atlante','fastned','chargepoint','allego','ionity','leplein','le plein','driveco','engie','total'];

  function injectNormCSS() {
    if (document.getElementById('zoe-norm-logos-css')) return;
    const st = document.createElement('style');
    st.id = 'zoe-norm-logos-css';
    st.textContent = `
      .zoe-badge-store {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        width: 68px !important;
        min-width: 68px !important;
        max-width: 68px !important;
        height: 26px !important;
        min-height: 26px !important;
        max-height: 26px !important;
        padding: 1px 3px !important;
        background: #ffffff !important;
        border-radius: 6px !important;
        box-sizing: border-box !important;
        vertical-align: middle !important;
        margin-right: 5px !important;
        overflow: hidden !important;
      }
      .zoe-badge-store img {
        max-width: 62px !important;
        max-height: 23px !important;
        width: auto !important;
        height: auto !important;
        object-fit: contain !important;
        display: block !important;
      }
      .zoe-badge-op {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        width: 26px !important;
        min-width: 26px !important;
        max-width: 26px !important;
        height: 26px !important;
        min-height: 26px !important;
        max-height: 26px !important;
        padding: 2px !important;
        background: #ffffff !important;
        border-radius: 6px !important;
        box-sizing: border-box !important;
        vertical-align: middle !important;
        margin-right: 5px !important;
        overflow: hidden !important;
      }
      .zoe-badge-op img {
        width: 22px !important;
        height: 22px !important;
        max-width: 22px !important;
        max-height: 22px !important;
        object-fit: contain !important;
        display: block !important;
      }
    `;
    document.head.appendChild(st);
  }

  function normalizeAllRows() {
    injectNormCSS();
    document.querySelectorAll('tr').forEach(function(tr) {
      const tds = tr.querySelectorAll('td');
      if (tds.length < 4) return;
      const stepCell = tds[1];
      const bornesCell = tds[tds.length - 1];
      const fullTxt = (tr.textContent || '').toLowerCase();

      // 1. Supprimer "Destination" sur Domicile
      if (fullTxt.includes('domicile')) {
        stepCell.querySelectorAll('.taggrp, .tag, .bdg, span').forEach(function(el) {
          if (/destination/i.test(el.textContent || '') && el.querySelectorAll('span').length <= 1) {
            el.remove();
          }
        });
      }

      // 2. Sur 1 Avenue du Colonel Chambonnet (Sowatt), garantir le logo Intermarché + carré Sowatt sans texte ni boîte vide
      if (fullTxt.includes('colonel chambonnet') && fullTxt.includes('sowatt')) {
        stepCell.querySelectorAll('span').forEach(function(sp) {
          if (sp.children.length === 0 && /^\s*(?:Station\s+de\s+recharge\s+)?Sowatt(?:\s+Solutions)?\s*$/i.test(sp.textContent || '')) {
            sp.remove();
          }
        });
        if (!stepCell.querySelector('img[alt*="Intermarch"]')) {
          const inter = document.createElement('span');
          inter.className = 'op zoe-badge-store';
          inter.title = 'Intermarché';
          inter.innerHTML = '<img src="./logos/intermarche.png?v=20261226211148" alt="Intermarché">';
          stepCell.insertBefore(inter, stepCell.firstChild);
        }
        if (!stepCell.querySelector('img[alt*="Sowatt"]') && !bornesCell.querySelector('img[alt*="Sowatt"]')) {
          const sow = document.createElement('span');
          sow.className = 'op zoe-badge-op';
          sow.title = 'Sowatt';
          sow.innerHTML = '<img src="./logos/sowatt.png?v=20261226211148" alt="Sowatt">';
          const firstStore = stepCell.querySelector('.zoe-badge-store');
          if (firstStore && firstStore.nextSibling) stepCell.insertBefore(sow, firstStore.nextSibling);
          else stepCell.insertBefore(sow, stepCell.firstChild);
        }
      }

      // 3. Remplacer tout texte "Freshmile" dans bornesCell par le logo carré officiel Freshmile
      bornesCell.querySelectorAll('.op, span').forEach(function(el) {
        if (el.children.length === 0 && /^\s*freshmile\s*$/i.test(el.textContent || '')) {
          el.className = 'op zoe-badge-op';
          el.title = 'Freshmile';
          el.innerHTML = '<img src="./logos/freshmile.svg?v=20261226211148" alt="Freshmile">';
        }
      });

      // 4. Déplacer tout badge opérateur (Freshmile, Plug Inn, Tesla, Sowatt, Powerdot...) de bornesCell vers stepCell (juste à côté du logo enseigne)
      bornesCell.querySelectorAll('.op, span[title]').forEach(function(badge) {
        const img = badge.querySelector('img');
        if (!img) return;
        const key = ((badge.getAttribute('title') || '') + ' ' + (img.getAttribute('alt') || '') + ' ' + (img.getAttribute('src') || '')).toLowerCase();
        if (OP_KEYS.some(k => key.includes(k))) {
          badge.classList.remove('zoe-badge-store');
          badge.classList.add('zoe-badge-op');
          const storeBadge = stepCell.querySelector('.zoe-badge-store');
          const line1 = stepCell.querySelector('div[style*="flex-wrap"]') || stepCell;
          if (storeBadge && storeBadge.parentNode) {
            storeBadge.parentNode.insertBefore(badge, storeBadge.nextSibling);
          } else if (line1 !== stepCell) {
            line1.insertBefore(badge, line1.firstChild);
          } else {
            stepCell.insertBefore(badge, stepCell.firstChild);
          }
        }
      });

      // 5. Classer et normaliser toutes les boîtes logos dans stepCell (68x26px pour enseignes, 26x26px pour opérateurs)
      stepCell.querySelectorAll('.op, span[title]').forEach(function(badge) {
        const img = badge.querySelector('img');
        if (!img) {
          // Supprimer toute boîte blanche vide résiduelle
          if (!badge.textContent.trim() && badge.classList.contains('op')) badge.remove();
          return;
        }
        const key = ((badge.getAttribute('title') || '') + ' ' + (img.getAttribute('alt') || '') + ' ' + (img.getAttribute('src') || '')).toLowerCase();
        if (OP_KEYS.some(k => key.includes(k))) {
          badge.classList.remove('zoe-badge-store');
          badge.classList.add('zoe-badge-op');
        } else if (STORE_KEYS.some(k => key.includes(k))) {
          badge.classList.remove('zoe-badge-op');
          badge.classList.add('zoe-badge-store');
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', normalizeAllRows);
  } else {
    normalizeAllRows();
  }
  const obs = new MutationObserver(function() { normalizeAllRows(); });
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();

;(function(){
  function normalizeChargePills() {
    document.querySelectorAll('td, span, div, button, b, strong').forEach(function(el) {
      if (el.children.length > 0) return;
      const t = el.textContent || '';
      if (/recharger\s*\+|charge\s+de\s+.*\(\s*t2[sa]\s*\)/i.test(t)) {
        const cleaned = t
          .replace(/recharger\s*\+\s*/gi, 'Charge de ')
          .replace(/(kWh)\s*\(\s*T2[SA]\s*\)/gi, '$1')
          .replace(/\s{2,}/g, ' ')
          .trim();
        if (cleaned !== t.trim()) el.textContent = cleaned;
      }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', normalizeChargePills);
  } else {
    normalizeChargePills();
  }
  new MutationObserver(normalizeChargePills).observe(document.documentElement, {
    childList: true, subtree: true, characterData: true
  });
})();

;(function(){
  function cleanMairieAddresses() {
    document.querySelectorAll('tr').forEach(function(tr) {
      const tds = tr.querySelectorAll('td');
      if (tds.length < 2) return;
      const stepCell = tds[1];
      const hasMairie = !!stepCell.querySelector('img[alt*="Mairie" i], img[src*="mairie" i], [title*="Mairie" i]');
      if (!hasMairie) return;
      stepCell.querySelectorAll('span, div').forEach(function(el) {
        if (el.children.length > 0) return;
        const txt = (el.textContent || '').trim();
        // Supprime tout préfixe "NomVille · " ou "Mairie de X · " devant la voie/code postal
        if (/\b\d{5}\b/.test(txt) && txt.includes('·')) {
          const parts = txt.split('·').map(p => p.trim()).filter(Boolean);
          if (parts.length >= 2) {
            const addrPart = parts[parts.length - 1];
            if (/\b\d{5}\b/.test(addrPart)) {
              el.textContent = addrPart;
            }
          }
        }
      });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', cleanMairieAddresses);
  } else {
    cleanMairieAddresses();
  }
  new MutationObserver(cleanMairieAddresses).observe(document.documentElement, {
    childList: true, subtree: true
  });
})();

;(function(){
  function applyAlpineVillefrancheLogo() {
    document.querySelectorAll('tr').forEach(function(tr) {
      const tds = tr.querySelectorAll('td');
      if (tds.length < 2) return;
      const stepCell = tds[1];
      const txt = (tr.textContent || '').toLowerCase();
      if ((txt.includes('villefranche') || txt.includes('alpine')) && (txt.includes('69400') || txt.includes('alpine'))) {
        stepCell.querySelectorAll('.op, span[title]').forEach(function(b) {
          const img = b.querySelector('img');
          if (!img) return;
          const k = ((b.title || '') + ' ' + (img.alt || '') + ' ' + (img.src || '')).toLowerCase();
          if (k.includes('renault') || k.includes('alpine')) {
            b.className = 'op zoe-badge-store';
            b.title = 'Alpine Store';
            img.src = './logos/alpine.png?v=20261226211148';
            img.alt = 'Alpine Store';
          }
        });
        if (!stepCell.querySelector('img[alt*="Alpine"]')) {
          const al = document.createElement('span');
          al.className = 'op zoe-badge-store';
          al.title = 'Alpine Store';
          al.innerHTML = '<img src="./logos/alpine.png?v=20261226211148" alt="Alpine Store">';
          const line1 = stepCell.querySelector('div[style*="flex-wrap"]') || stepCell;
          line1.insertBefore(al, line1.firstChild);
        }
      }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyAlpineVillefrancheLogo);
  } else {
    applyAlpineVillefrancheLogo();
  }
  new MutationObserver(applyAlpineVillefrancheLogo).observe(document.documentElement, { childList: true, subtree: true });
})();

// ZOE_INTERMARCHE_BADGE_HOOK
(function(){const sync=()=>{document.querySelectorAll('img[src*="intermarche"]').forEach(img=>{const box=img.closest('button,span,a,div')||img;box.classList.add('zoe-badge-enseigne','zoe-badge-intermarche');});};if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',sync);}else{sync();}new MutationObserver(sync).observe(document.documentElement,{childList:true,subtree:true});})();

// ZOE_SUPERMARCHES_HOOK
(function(){const names=['intermarche','lidl','carrefour','auchan','leclerc','intermarché','superu','u-express'];const apply=()=>{document.querySelectorAll('img').forEach(img=>{const s=(img.getAttribute('src')||'').toLowerCase();if(names.some(n=>s.includes(n))){const box=img.closest('button,span,a,div')||img;box.classList.add('zoe-badge-enseigne');if(s.includes('intermarch'))box.classList.add('zoe-badge-intermarche');}});};if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',apply);}else{apply();}new MutationObserver(apply).observe(document.documentElement,{childList:true,subtree:true});})();

/* ZOE_PDC_2LINES_JS */
window.zoeFmtPdc2L=(a,t,c,kw)=>{const n=Number(a),d=Number(t),dot=!Number.isFinite(n)||!Number.isFinite(d)?'⚪':n<=0?'🔴':n<d?'🟠':'🟢';const raw=(a&&t)?`${dot} ${a}/${t} ${c||'T2S'}`:`${dot} PDC ${c||'T2S'}`;const line1=raw.replace(/\s*[·•-]\s*\d+(?:[.,]\d+)?\s*kW/i,'').trim();const k=String(kw||'22').replace(/\s*kW$/i,'').trim()||'22';return `<span class="zoe-pdc-2l"><span>${line1}</span><span class="kw">${k} kW</span></span>`;};


/* ZOE_DEDUP_LINE_GUARD */
(function(){
  if(window.__zoeDedupGuard) return;
  window.__zoeDedupGuard = true;
  const cleanTextNodes = (root) => {
    const scope = root || document.body;
    if(!scope) return;
    scope.querySelectorAll('tr td, .step-row, .etape-line').forEach(el => {
      if(el.closest('.zoe-master-pdc, .zoe-pdc-2l')) return;
      el.childNodes.forEach(n => {
        if(n.nodeType === 3 && n.nodeValue && n.nodeValue.includes('·')){
          const parts = n.nodeValue.split(/\s*·\s*/).filter(Boolean);
          const seen = new Set();
          const out = parts.filter(x => {
            const k = x.toLowerCase().replace(/[^a-z0-9]+/g,'');
            if(!k || seen.has(k)) return false;
            seen.add(k);
            return true;
          });
          if(out.length !== parts.length) n.nodeValue = out.join(' · ');
        }
      });
    });
  };
  const run = () => cleanTextNodes(document.body);
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, {once:true});
  else run();
})();

/* ZOE_KEEP_ACTIVE_STATE */
(function(){
  if (window.__zoeKeepActiveStateV2) return;
  window.__zoeKeepActiveStateV2 = true;
  const KEY = 'zoe_active_state_v2:' + location.pathname;

  const findTripSelect = () =>
    document.querySelector('select#tripSel, select[id*="trip" i], select[name*="trip" i], select');

  const readTripFromUrl = () => {
    const h = (location.hash || '').match(/(?:^|[?&#])trip=([^&]+)/i);
    if (h) return decodeURIComponent(h[1]);
    const q = new URLSearchParams(location.search).get('trip');
    return q || '';
  };

  const writeTripToUrl = (val) => {
    if (!val) return;
    try {
      const url = new URL(location.href);
      url.searchParams.set('trip', val);
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
    } catch (_) {}
  };

  const saveState = () => {
    const sel = findTripSelect();
    const tripVal = (sel && sel.value) || readTripFromUrl() || '';
    const tripIdx = sel ? sel.selectedIndex : -1;
    const activeTab = document.querySelector('[role="tab"][aria-selected="true"], .tab.active, .tabs button.active, button[data-tab].active, nav button.active');
    const state = {
      tripVal,
      tripIdx,
      tabId: activeTab ? activeTab.id || '' : '',
      tabText: activeTab ? (activeTab.textContent || '').trim().slice(0, 60) : '',
      scrollY: Math.round(window.scrollY || document.documentElement.scrollTop || 0),
      ts: Date.now()
    };
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      sessionStorage.setItem(KEY, JSON.stringify(state));
    } catch (_) {}
    if (tripVal) writeTripToUrl(tripVal);
  };

  const applyTrip = (targetVal, targetIdx) => {
    const sel = findTripSelect();
    if (!sel || !sel.options || !sel.options.length) return false;
    let matched = false;
    if (targetVal) {
      const opt = Array.from(sel.options).find(o => o.value === targetVal || o.textContent.includes(targetVal));
      if (opt) {
        if (sel.value !== opt.value) {
          sel.value = opt.value;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
        matched = true;
      }
    }
    if (!matched && Number.isInteger(targetIdx) && targetIdx >= 0 && targetIdx < sel.options.length) {
      if (sel.selectedIndex !== targetIdx) {
        sel.selectedIndex = targetIdx;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }
      matched = true;
    }
    return matched;
  };

  const restoreState = () => {
    let raw = null;
    try { raw = sessionStorage.getItem(KEY) || localStorage.getItem(KEY); } catch (_) {}
    let state = {};
    if (raw) { try { state = JSON.parse(raw) || {}; } catch (_) {} }
    const urlTrip = readTripFromUrl();
    const tripVal = urlTrip || state.tripVal || '';
    const tripIdx = Number.isInteger(state.tripIdx) ? state.tripIdx : -1;

    if (tripVal || tripIdx >= 0) {
      applyTrip(tripVal, tripIdx);
    }
    if (Number.isFinite(state.scrollY) && state.scrollY > 0) {
      window.scrollTo(0, state.scrollY);
    }
  };

  document.addEventListener('change', (e) => {
    if (e.target && e.target.tagName === 'SELECT') saveState();
  }, true);
  window.addEventListener('beforeunload', saveState);
  window.addEventListener('pagehide', saveState);

  let attempts = 0;
  const timer = setInterval(() => {
    restoreState();
    attempts += 1;
    if (attempts >= 12) clearInterval(timer);
  }, 150);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', restoreState, { once: true });
  } else {
    restoreState();
  }
})();


/* ZOE_PURGE_PARASITES_V3 */
(function(){
  if (window.__zoePurgeParasitesV3) return;
  window.__zoePurgeParasitesV3 = true;

  // Purge ponctuelle des anciens caches UI parasites (sans casser zoe_active_state_v2)
  try {
    ['localStorage', 'sessionStorage'].forEach(storeName => {
      const st = window[storeName];
      if (!st) return;
      Object.keys(st).forEach(k => {
        if (/zoe_(?:html|rows|steps|cache|pdc)_v1/i.test(k)) st.removeItem(k);
      });
    });
  } catch (_) {}

  const stripKey = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '');
  const BRANDS = ['intermarche','super u','lidl','powerdot','sowatt','mairie','domicile','freshmile','tesla','le petrin','plug inn'];

  const cleanNodeText = (el) => {
    if (!el || el.closest('.zoe-master-pdc, .zoe-pdc-2l, .kw, [data-pdc-badge]')) return;
    el.childNodes.forEach(n => {
      if (n.nodeType !== 3 || !n.nodeValue) return;
      let v = n.nodeValue;
      const orig = v;
      v = v.replace(/(?:\s*[·|—-]\s*)?\b(?:Recharge\s+)?(?:AC\s*)?22\s*kW\b/gi, '');
      if (v.includes('·')) {
        const parts = v.split(/\s*·\s*/).map(x => x.trim()).filter(Boolean);
        const seen = new Set();
        const kept = [];
        for (const pt of parts) {
          const k = stripKey(pt);
          if (!k || seen.has(k)) continue;
          seen.add(k);
          kept.push(pt);
        }
        const head = (kept[0] || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        v = kept.join(' · ');
        for (const b of BRANDS) {
          if (head.includes(b)) {
            v = v.replace(new RegExp('(\\s*·\\s*)' + b.replace(/\s+/g, '\\s+') + '\\b(?:\\s*[,·-]\\s*)?', 'gi'), '$1');
          }
        }
        v = v.replace(/(?:\s*·\s*){2,}/g, ' · ').replace(/^\s*·\s*|\s*·\s*$/g, '').trim();
      }
      if (v !== orig) n.nodeValue = v;
    });
  };

  const sweep = (rootNode) => {
    const scope = rootNode && rootNode.querySelectorAll ? rootNode : document.body;
    if (!scope) return;
    scope.querySelectorAll('tr td, .step-row, .etape-line, [class*="step"] span, [class*="etape"] span').forEach(cleanNodeText);
  };

  let timer = null;
  const schedule = (target) => {
    clearTimeout(timer);
    timer = setTimeout(() => sweep(target || document.body), 40);
  };

  const start = () => {
    sweep(document.body);
    if (!document.body || typeof MutationObserver === 'undefined') return;
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'childList' && m.addedNodes.length) {
          schedule(m.target);
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();


/* ZOE_REFRESH_BTN_HOOK */
(function(){
  if (window.__zoeRefreshBtnHook) return;
  window.__zoeRefreshBtnHook = true;

  const isRefreshButton = (el) => {
    if (!el || !el.closest) return false;
    const btn = el.closest('button, a, [role="button"]');
    if (!btn) return false;
    const id = (btn.id || '').toLowerCase();
    const act = (btn.dataset && (btn.dataset.action || btn.dataset.refresh || '') || '').toLowerCase();
    const title = ((btn.getAttribute('title') || '') + ' ' + (btn.getAttribute('aria-label') || '')).toLowerCase();
    const txt = (btn.textContent || '').trim().toLowerCase();
    return /refresh|actualis|reload/.test(id + ' ' + act + ' ' + title + ' ' + txt);
  };

  const captureCurrentState = () => {
    try {
      const sel = document.querySelector('select#tripSel, select[id*="trip" i], select[name*="trip" i], select');
      const activeTab = document.querySelector('[role="tab"][aria-selected="true"], .tab.active, .tabs button.active, button[data-tab].active, nav button.active');
      const state = {
        tripVal: sel ? sel.value : '',
        tripIdx: sel ? sel.selectedIndex : -1,
        tabId: activeTab ? activeTab.id || '' : '',
        tabText: activeTab ? (activeTab.textContent || '').trim().slice(0, 60) : '',
        scrollY: Math.round(window.scrollY || document.documentElement.scrollTop || 0),
        ts: Date.now()
      };
      const key = 'zoe_active_state_v2:' + location.pathname;
      localStorage.setItem(key, JSON.stringify(state));
      sessionStorage.setItem(key, JSON.stringify(state));
      if (state.tripVal) {
        const url = new URL(location.href);
        if (state.tripVal && state.tripVal !== 'dark') url.searchParams.set('trip', state.tripVal);
        history.replaceState(history.state, '', url.pathname + url.search + url.hash);
      }
    } catch (_) {}
  };

  const triggerCleanRefresh = async (ev) => {
    const btn = isRefreshButton(ev.target);
    if (!btn) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();

    captureCurrentState();

    // Purge immédiate des caches UI parasites & ré-hydratation propre
    try {
      ['localStorage', 'sessionStorage'].forEach(name => {
        const st = window[name];
        if (!st) return;
        Object.keys(st).forEach(k => {
          if (/zoe_(?:html|rows|steps|cache|pdc)_v1/i.test(k)) st.removeItem(k);
        });
      });
      if (typeof window.ZOE_HYDRATE_PDC === 'function') window.ZOE_HYDRATE_PDC(document.body);
    } catch (_) {}

    // Mise à jour du Service Worker si présent avant rechargement
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all((regs || []).filter(Boolean).map(r => { try { return Promise.resolve(r.update()).catch(() => {}); } catch (_) { return Promise.resolve(); } }));
      }
    } catch (_) {}

    const url = new URL(location.href);
    url.searchParams.set('_r', String(Date.now()));
    if (/multitool/i.test(url.pathname) && /planner/i.test(document.title + ' ' + location.search)) {
      url.pathname = '/zoe-planner-pro/';
    }
    /* ZOE_PRESERVE_PLANNER_URL */
    if (/zoe-planner-pro/i.test(location.pathname + ' ' + document.referrer)) {
      url.pathname = '/zoe-planner-pro/';
    }
    url.searchParams.delete('_r');
    /* ZOE_KEEP_FRAME_URL_V2 */
    url.searchParams.delete("_r");
    if (window.frameElement && window.frameElement.getAttribute("src")) {
      window.frameElement.setAttribute("src", window.frameElement.getAttribute("src"));
      return;
    }
    location.replace(url.toString());
  };

  document.addEventListener('click', triggerCleanRefresh, true);
})();


/* ZOE_KEEP_SCROLLABLE_LISTS */
(function(){
  if (window.__zoeKeepScrollableLists) return;
  window.__zoeKeepScrollableLists = true;

  const KEY = 'zoe_scroll_lists_v1:' + location.pathname;
  const LIST_SELECTOR = [
    '[role="listbox"]',
    '[class*="list" i]',
    '[class*="scroll" i]',
    '[id*="list" i]',
    '.table-wrap',
    '.table-responsive',
    'tbody'
  ].join(',');

  const getKeyForEl = (el, idx) => {
    const id = el.id ? '#' + el.id : '';
    const role = el.getAttribute('role') || '';
    const tag = el.tagName.toLowerCase();
    const cls = (typeof el.className === 'string' ? el.className : '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .join('.');
    return [tag, id, role, cls, idx].filter(Boolean).join('|');
  };

  const isScrollable = (el) => {
    if (!el || el === document.documentElement || el === document.body) return false;
    const cs = getComputedStyle(el);
    const oy = cs.overflowY;
    const ox = cs.overflowX;
    const canY = (oy === 'auto' || oy === 'scroll' || oy === 'overlay') && el.scrollHeight > el.clientHeight + 8;
    const canX = (ox === 'auto' || ox === 'scroll' || ox === 'overlay') && el.scrollWidth > el.clientWidth + 8;
    return canY || canX;
  };

  const collectLists = () => {
    const nodes = Array.from(document.querySelectorAll(LIST_SELECTOR));
    return nodes.filter(isScrollable).slice(0, 40);
  };

  const saveListsState = () => {
    try {
      const lists = {};
      collectLists().forEach((el, idx) => {
        const k = getKeyForEl(el, idx);
        lists[k] = {
          top: Math.round(el.scrollTop || 0),
          left: Math.round(el.scrollLeft || 0)
        };
      });

      const selects = Array.from(document.querySelectorAll('select')).map((sel, idx) => ({
        id: sel.id || '',
        name: sel.name || '',
        idx,
        value: sel.value,
        selectedIndex: sel.selectedIndex,
        scrollTop: Math.round(sel.scrollTop || 0)
      }));

      const payload = {
        windowTop: Math.round(window.scrollY || document.documentElement.scrollTop || 0),
        lists,
        selects,
        ts: Date.now()
      };
      localStorage.setItem(KEY, JSON.stringify(payload));
      sessionStorage.setItem(KEY, JSON.stringify(payload));
    } catch (_) {}
  };

  const restoreListsState = () => {
    let raw = null;
    try { raw = sessionStorage.getItem(KEY) || localStorage.getItem(KEY); } catch (_) {}
    if (!raw) return;
    let payload;
    try { payload = JSON.parse(raw); } catch (_) { return; }
    if (!payload) return;

    if (payload.lists && typeof payload.lists === 'object') {
      collectLists().forEach((el, idx) => {
        const k = getKeyForEl(el, idx);
        const saved = payload.lists[k];
        if (!saved) return;
        if (typeof saved.top === 'number' && Math.abs(el.scrollTop - saved.top) > 2) {
          el.scrollTop = saved.top;
        }
        if (typeof saved.left === 'number' && Math.abs(el.scrollLeft - saved.left) > 2) {
          el.scrollLeft = saved.left;
        }
      });
    }

    if (Array.isArray(payload.selects)) {
      const allSels = Array.from(document.querySelectorAll('select'));
      payload.selects.forEach((s) => {
        const sel = (s.id && document.getElementById(s.id)) || allSels[s.idx];
        if (!sel) return;
        if (s.value && Array.from(sel.options).some(o => o.value === s.value) && sel.value !== s.value) {
          sel.value = s.value;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        } else if (Number.isInteger(s.selectedIndex) && s.selectedIndex >= 0 && s.selectedIndex < sel.options.length && sel.selectedIndex !== s.selectedIndex) {
          sel.selectedIndex = s.selectedIndex;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
        if (typeof s.scrollTop === 'number' && s.scrollTop > 0) sel.scrollTop = s.scrollTop;
      });
    }
  };

  let timer = null;
  const scheduleSave = () => {
    clearTimeout(timer);
    timer = setTimeout(saveListsState, 120);
  };

  document.addEventListener('scroll', scheduleSave, true);
  document.addEventListener('change', scheduleSave, true);
  window.addEventListener('beforeunload', saveListsState);
  window.addEventListener('pagehide', saveListsState);

  let tries = 0;
  const iv = setInterval(() => {
    restoreListsState();
    tries += 1;
    if (tries >= 14) clearInterval(iv);
  }, 150);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', restoreListsState, { once: true });
  } else {
    restoreListsState();
  }
  window.addEventListener('load', restoreListsState, { once: true });
})();

/* ZOE_SAFE_DOC_REJECTION_GUARD */
(function(){
  if (typeof window === 'undefined' || window.__zoeSafeDocGuard) return;
  window.__zoeSafeDocGuard = true;
  window.addEventListener('unhandledrejection', function(ev){
    const msg = String((ev && ev.reason && (ev.reason.message || ev.reason)) || '');
    if (msg.indexOf("Can't find variable: document") !== -1 || msg.indexOf("document is not defined") !== -1) {
      ev.preventDefault();
    }
  });
})();

/* ZOE_SAFE_SW_UPDATE_GUARD */
(function(){
  if (typeof navigator === 'undefined' || !navigator.serviceWorker || window.__zoeSafeSwGuard) return;
  window.__zoeSafeSwGuard = true;
  const origGetRegs = navigator.serviceWorker.getRegistrations.bind(navigator.serviceWorker);
  navigator.serviceWorker.getRegistrations = async function(){
    try {
      const regs = await origGetRegs();
      return Array.isArray(regs) ? regs.filter(r => r && typeof r.update === 'function') : [];
    } catch (_) {
      return [];
    }
  };
})();

/* ZOE_SW_NULL_REJECTION_GUARD */
(function(){
  if (typeof window === 'undefined' || window.__zoeSwNullGuard) return;
  window.__zoeSwNullGuard = true;
  window.addEventListener('unhandledrejection', function(ev){
    const msg = String((ev && ev.reason && (ev.reason.message || ev.reason)) || '');
    if (msg.indexOf('null/nonexistent service worker registration') !== -1) {
      ev.preventDefault();
    }
  });
})();

/* ZOE_CLEAN_R_PARAM_HISTORY */
(function(){
  if (typeof window === "undefined" || typeof history === "undefined" || !history.replaceState) return;
  if (window.__zoeCleanRParam) return;
  window.__zoeCleanRParam = true;
  try {
    const u = new URL(location.href);
    if (u.searchParams.has("_r")) {
      u.searchParams.delete("_r");
      const clean = u.pathname + (u.searchParams.toString() ? "?" + u.searchParams.toString() : "") + u.hash;
      history.replaceState(history.state, document.title, clean);
    }
  } catch (_) {}
})();

/* ZOE_RENDER_DESTINATION_BADGE */
(function(){
  if (typeof window === "undefined" || window.__zoeDestBadgeHook) return;
  window.__zoeDestBadgeHook = true;
  const DEST_CITIES = ["oraison", "saint-porchaire", "saint porchaire"];
  function applyDestBadges(rootEl){
    const scope = rootEl || document.body;
    if (!scope) return;
    scope.querySelectorAll("tr").forEach((tr) => {
      if (tr.dataset.zoeDestBadged) return;
      const txt = (tr.textContent || "").toLowerCase();
      const isDest = DEST_CITIES.some((c) => txt.includes(c)) && !txt.includes("domicile") && !txt.includes("départ");
      if (!isDest) return;
      const targetCell = tr.querySelector("td:nth-child(2)") || tr.cells && tr.cells[1];
      if (!targetCell || targetCell.querySelector(".zoe-dest-badge")) return;
      const badge = document.createElement("span");
      badge.className = "zoe-dest-badge";
      badge.textContent = "🏁 Destination";
      badge.style.cssText = "display:inline-block;margin-left:8px;padding:2px 7px;border-radius:6px;font-size:11px;font-weight:800;background:rgba(59,130,246,0.22);color:#93c5fd;border:1px solid rgba(59,130,246,0.45);vertical-align:middle;";
      targetCell.appendChild(badge);
      tr.dataset.zoeDestBadged = "1";
    });
  }
  const run = () => applyDestBadges(document.body);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  const obs = new MutationObserver(() => run());
  const startObs = () => {
    if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  };
  if (document.body) startObs();
  else document.addEventListener("DOMContentLoaded", startObs);
})();

/* ZOE_SPLIT_LOGO_ADDRESS_ROW */
(function(){
  if (typeof window === "undefined" || window.__zoeSplitLogoAddr) return;
  window.__zoeSplitLogoAddr = true;
  const BRAND_RX = /^(?:Intermarché|Super\s*U|Lidl|Powerdot|Sowatt|Freshmile|Plug\s*Inn|Atlante|Auchan|Ionity|Tesla)\s*(?:[—·-]\s*|\s+)/i;

  function separateLogoAddr(rootEl){
    const scope = rootEl || document.body;
    if (!scope) return;
    scope.querySelectorAll("tr").forEach((tr) => {
      const cell = tr.querySelector("td:nth-child(2)") || (tr.cells && tr.cells[1]);
      if (!cell || cell.dataset.zoeSplitDone) return;
      const imgs = Array.from(cell.querySelectorAll("img"));
      if (imgs.length) {
        imgs.forEach((img) => {
          img.style.display = "inline-block";
          img.style.marginRight = "8px";
          img.style.marginBottom = "4px";
          img.style.verticalAlign = "middle";
        });
        const br = document.createElement("br");
        br.className = "zoe-logo-break";
        if (!cell.querySelector(".zoe-logo-break")) {
          const lastImg = imgs[imgs.length - 1];
          if (lastImg.nextSibling) cell.insertBefore(br, lastImg.nextSibling);
        }
      }
      cell.childNodes.forEach((node) => {
        if (node.nodeType === 3 && node.textContent) {
          const cleaned = node.textContent.replace(BRAND_RX, "").replace(/^\s*[·—-]\s*/, "");
          if (cleaned !== node.textContent) node.textContent = cleaned;
        }
      });
      cell.dataset.zoeSplitDone = "1";
    });
  }

  const run = () => separateLogoAddr(document.body);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  const obs = new MutationObserver(() => run());
  const start = () => {
    if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  };
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();

/* ZOE_EXTRA_VERIFIED_LOGOS */
(function(){
  if (typeof window === "undefined" || window.__zoeExtraLogos) return;
  window.__zoeExtraLogos = true;
  const RULES = [{"file": "logos/alpine.svg?v=20261226211148", "label": "Alpine", "kws": ["alpine store"]}, {"file": "logos/leclerc.svg?v=20261226211148", "label": "E.Leclerc", "kws": ["e.leclerc", "leclerc"]}, {"file": "logos/charge-elec.png?v=20261226211148", "label": "Charge Elec", "kws": ["charge-elec"]}, {"file": "logos/renault.svg?v=20261226211148", "label": "Renault", "kws": ["concession renault", "renault"]}, {"file": "logos/mairie.svg?v=20261226211148", "label": "Mairie", "kws": ["mairie", "hôtel de ville"]}, {"file": "logos/leplein.svg?v=20261226211148", "label": "Le Plein", "kws": ["le plein"]}];
  function applyExtraLogos(rootEl){
    const scope = rootEl || document.body;
    if (!scope) return;
    scope.querySelectorAll("tr").forEach((tr) => {
      const cell = tr.querySelector("td:nth-child(2)") || (tr.cells && tr.cells[1]);
      if (!cell || cell.dataset.zoeExtraChecked) return;
      const txt = (cell.textContent || "").toLowerCase();
      if (!txt || txt.includes("domicile")) return;
      RULES.forEach((item) => {
        const fname = item.file.split("/").pop();
        if (item.kws.some((k) => txt.includes(k)) && !cell.querySelector(`img[src$="${fname}"]`)) {
          const img = document.createElement("img");
          img.src = item.file;
          img.alt = item.label;
          img.className = "zoe-logo-extra";
          img.style.cssText = "height:20px;width:auto;object-fit:contain;margin-right:6px;vertical-align:middle;";
          img.onerror = () => img.remove();
          cell.prepend(img);
        }
      });
      cell.dataset.zoeExtraChecked = "1";
    });
  }
  const run = () => applyExtraLogos(document.body);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  new MutationObserver(() => run()).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ZOE_DEDUP_CELL_LOGOS */
(function(){
  if (typeof window === "undefined" || window.__zoeDedupLogos) return;
  window.__zoeDedupLogos = true;
  function dedupLogos(rootEl){
    const scope = rootEl || document.body;
    if (!scope) return;
    scope.querySelectorAll("tr").forEach((tr) => {
      const cell = tr.querySelector("td:nth-child(2)") || (tr.cells && tr.cells[1]);
      if (!cell) return;
      const seenSrc = new Set();
      cell.querySelectorAll("img").forEach((img) => {
        const key = (img.getAttribute("src") || "").split("/").pop().toLowerCase();
        if (!key) return;
        if (seenSrc.has(key)) img.remove();
        else seenSrc.add(key);
      });
      const badges = Array.from(cell.querySelectorAll(".zoe-dest-badge"));
      badges.slice(1).forEach((b) => b.remove());
    });
  }
  const run = () => dedupLogos(document.body);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  new MutationObserver(() => run()).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ZOE_DEDUP_MAIRIE_LOGOS */
(function(){
  if (typeof window === "undefined" || window.__zoeDedupMairie) return;
  window.__zoeDedupMairie = true;
  function dedupMairie(rootEl){
    const scope = rootEl || document.body;
    if (!scope) return;
    scope.querySelectorAll("tr").forEach((tr) => {
      const cell = tr.querySelector("td:nth-child(2)") || (tr.cells && tr.cells[1]);
      if (!cell) return;
      const mairieImgs = Array.from(cell.querySelectorAll("img")).filter((img) =>
        /mairie/i.test(img.getAttribute("src") || "") || /mairie/i.test(img.getAttribute("alt") || "")
      );
      if (mairieImgs.length > 1) {
        mairieImgs.slice(1).forEach((img) => img.remove());
      }
      const otherImgs = Array.from(cell.querySelectorAll("img")).filter((img) =>
        !/mairie/i.test(img.getAttribute("src") || "") && !/mairie/i.test(img.getAttribute("alt") || "")
      );
      /* Mairie conservé avec les autres logos (déduplication par fichier uniquement) */
    });
  }
  const run = () => dedupMairie(document.body);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  new MutationObserver(() => run()).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ZOE_CLEAN_EMPTY_AND_LINE1_LOGOS */
(function(){
  if (typeof window === "undefined" || window.__zoeCleanLine1Logos) return;
  window.__zoeCleanLine1Logos = true;

  function normalizeStepLogos(rootEl){
    const scope = rootEl || document.body;
    if (!scope) return;
    scope.querySelectorAll("tr").forEach((tr) => {
      const cell = tr.querySelector("td:nth-child(2)") || (tr.cells && tr.cells[1]);
      if (!cell) return;

      // Supprimer les logos vides ou cassés
      const imgs = Array.from(cell.querySelectorAll("img"));
      const seen = new Set();
      const validImgs = [];
      imgs.forEach((img) => {
        const src = (img.getAttribute("src") || "").trim();
        const key = src.split("/").pop().toLowerCase();
        if (!src || seen.has(key) || (img.complete && img.naturalWidth === 0)) {
          img.remove();
          return;
        }
        seen.add(key);
        img.addEventListener("error", () => img.remove(), { once: true });
        img.style.display = "inline-block";
        img.style.height = "20px";
        img.style.width = "auto";
        img.style.objectFit = "contain";
        img.style.marginRight = "8px";
        img.style.marginBottom = "4px";
        img.style.verticalAlign = "middle";
        validImgs.push(img);
      });

      if (!validImgs.length) return;

      // Repositionner tous les logos valides en ligne 1 (en tête de cellule)
      const row1 = document.createElement("div");
      row1.className = "zoe-step-logos-line1";
      row1.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:4px;";
      validImgs.forEach((img) => row1.appendChild(img));

      // Retirer d'anciens conteneurs ligne 1 vides
      cell.querySelectorAll(".zoe-step-logos-line1, .zoe-logo-break").forEach((el) => {
        if (el !== row1) el.remove();
      });

      cell.prepend(row1);
    });
  }

  const run = () => normalizeStepLogos(document.body);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  new MutationObserver(() => run()).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ZOE_FINAL_LOGO_ENFORCER_V1 */
(function(){
  if (typeof window === "undefined" || window.__zoeFinalLogoEnforcer) return;
  window.__zoeFinalLogoEnforcer = true;
  const normKey = (src) => (src || "").split("?")[0].split("#")[0].split("/").pop().toLowerCase().replace(/[-_]/g, "");

  function enforceAllLogos(rootEl){
    const scope = rootEl || document.body;
    if (!scope) return;
    scope.querySelectorAll("tr").forEach((tr) => {
      const cell = tr.querySelector("td:nth-child(2)") || (tr.cells && tr.cells[1]);
      if (!cell) return;

      const seen = new Set();
      const valid = [];
      cell.querySelectorAll("img").forEach((img) => {
        const rawSrc = (img.getAttribute("src") || "").trim();
        const key = normKey(rawSrc);
        if (!rawSrc || !key || seen.has(key) || (img.complete && img.naturalWidth === 0)) {
          img.remove();
          return;
        }
        seen.add(key);
        img.addEventListener("error", () => img.remove(), { once: true });
        valid.push(img);
      });

      cell.querySelectorAll(".zoe-logo-break").forEach((b) => b.remove());
      const existingContainers = Array.from(cell.querySelectorAll(".zoe-step-logos-line1"));
      const line1 = existingContainers[0] || document.createElement("div");
      line1.className = "zoe-step-logos-line1";
      existingContainers.slice(1).forEach((el) => el.remove());

      if (!valid.length) {
        line1.remove();
        return;
      }
      valid.forEach((img) => line1.appendChild(img));
      if (cell.firstChild !== line1) cell.prepend(line1);
    });
  }

  const run = () => enforceAllLogos(document.body);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  new MutationObserver(() => run()).observe(document.documentElement, { childList: true, subtree: true });
})();
