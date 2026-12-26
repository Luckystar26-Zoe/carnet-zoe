/* ZOE_OBSERVER_GUARD */
(function(){
  if (window.__zoeObserverGuarded) return;
  window.__zoeObserverGuarded = true;
  var OrigMO = window.MutationObserver;
  if (!OrigMO) return;
  window.MutationObserver = function(cb){
    var timer = null, busy = false;
    return new OrigMO(function(mutations, obs){
      if (busy) return;
      clearTimeout(timer);
      timer = setTimeout(function(){
        busy = true;
        try { cb(mutations, obs); } finally { setTimeout(function(){ busy = false; }, 40); }
      }, 80);
    });
  };
  window.MutationObserver.prototype = OrigMO.prototype;
})();
/* END_ZOE_OBSERVER_GUARD */
/* ZOE_MASTER_PDC_START */
(function(){
  const IRVE_CACHE = {};
  const OFFLINE_T2 = {"38230":3,"01500":2,"01250":2,"69400":2,"71680":4,"21200":4,"21210":2,"43100":4,"63500":2,"39600":4,"25400":4,"42300":4,"43700":2,"48000":2,"12740":2,"81000":4,"31770":4,"38270":2};
  window.ZOE_PDC_BADGE = function(step){
    const conn = String((step && step.n) || '').trim().toUpperCase();
    if(conn !== 'T2S' && conn !== 'T2A') return '';
    const m = String((step && step.r) || '').match(/\b(\d{5})\b/);
    const cp = m ? m[1] : '';
    const tip = (conn === 'T2A' ? 'Câble Type 2 attaché à la borne (22 kW AC)' : 'Socle Type 2 avec obturateurs (22 kW AC)') + ' — Cliquer pour ouvrir Chargemap';
    const defTot = OFFLINE_T2[cp] || '';
    const label = defTot ? ('🟢 ' + defTot + '/' + defTot + ' ' + conn) : ('🟢 PDC ' + conn);
    const click = cp ? ' onclick="window.open(\'https://chargemap.com/search?q=' + cp + '\',\'_blank\')"' : '';
    return '<span class="zoe-master-pdc" data-cp="'+cp+'" data-conn="'+conn+'" title="'+tip+'"'+click+' style="background:#064e3b;color:#6ee7b7;border:1px solid #059669;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:800;white-space:nowrap;cursor:pointer">'+label+'</span>';
  };
  window.ZOE_HYDRATE_PDC = function(root){
    const scope = root || document;
    scope.querySelectorAll('.zoe-master-pdc').forEach(async el => {
      const cp = el.dataset.cp, conn = el.dataset.conn;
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
      if(tot > 0) el.textContent = '🟢 ' + tot + '/' + tot + ' ' + conn;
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
    fr.onload = () => applyTh(localStorage.getItem("zoe_theme") || "dark"); if (!old) document.body.appendChild(fr);
  };
  const reload = async () => { try { if ("serviceWorker" in navigator) for (const g of await navigator.serviceWorker.getRegistrations()) await g.unregister(); if ("caches" in window) for (const k of await caches.keys()) await caches.delete(k); } catch (_) {} const u = new URL(location.href); u.searchParams.set("v", Date.now()); location.replace(u.toString()); };
  const doSnap = async (ev) => { const btn = ev.currentTarget, old = btn.textContent; btn.textContent = "⏳ Capture..."; try { const fr = document.getElementById("zoe-cap-frame"); let el = document.body; if (fr) { try { if (!fr.contentDocument || !fr.contentDocument.body) throw 1; el = fr.contentDocument.body; } catch (_) { location.assign(fr.src); return; } } if (!window.html2canvas) await new Promise((ok, ko) => { const s = document.createElement("script"); s.src = "./html2canvas.min.js"; s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); scrollTo(0, 0); const w = el.scrollWidth, ht = el.scrollHeight, cv = await window.html2canvas((el || document.querySelector(".wrap, .container, main") || document.body), { backgroundColor: "#0f172a", scale: 2, useCORS: true, scrollX: 0, scrollY: 0, width: w, height: ht, windowWidth: w, windowHeight: ht }), fn = "ZOE_Capture_" + new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-") + ".png"; cv.toBlob(async (bl) => { try { await navigator.clipboard.write([new ClipboardItem({ "image/png": bl })]); } catch (_) {} const a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = fn; document.body.appendChild(a); a.click(); a.remove(); }, "image/png"); btn.textContent = "✅ Capture OK"; } catch (e) { btn.textContent = "❌ " + e.message; } setTimeout(() => { btn.textContent = old; }, 2500); };
  const bar = () => { if (document.getElementById("zoe-top-bar") || !document.body) return; const h = location.href.toLowerCase(), curK = h.includes("zoe-planner-pro") ? "p" : (h.includes("multitool") ? "m" : (h.includes("widgets") ? "w" : "c")); const wrap = document.createElement("div"); wrap.id = "zoe-top-bar"; wrap.style.cssText = "position:sticky;top:0;z-index:99999;background:#0f172a;border-bottom:1px solid #334155;font-family:-apple-system,sans-serif;"; const d = document.createElement("div"); d.style.cssText = "padding:6px 8px;display:flex;flex-wrap:nowrap;overflow-x:auto;align-items:center;gap:5px;scrollbar-width:none;"; const btn = (id, t, fn) => { const x = document.createElement("button"); if (id) x.id = id; x.type = "button"; x.textContent = t; x.style.cssText = "border:none;background:#1e293b;color:#f8fafc;padding:4px 8px;border-radius:7px;font-size:11.5px;flex-shrink:0;font-weight:700;cursor:pointer;"; x.onclick = fn; return x; }; const thSel = document.createElement("select"); thSel.id = "zoe-th-sel"; thSel.style.cssText = "border:none;background:#1e293b;color:#f8fafc;padding:3px 6px;border-radius:7px;font-size:11.5px;font-weight:700;height:27px !important;width:auto !important;flex-shrink:0;cursor:pointer;"; thSel.innerHTML = '<option value="auto">🌓 Auto</option><option value="light">☀️ Clair</option><option value="dark">🌙 Sombre</option>'; thSel.onchange = () => applyTh(thSel.value); d.append(btn("", "🔄 Actualiser", reload), btn("zbtn-c", "📒 Carnet Zoé", () => go("c")), btn("zbtn-p", "🚀 ZOE Planner Pro", () => go("p")), btn("zbtn-m", "⚡ Tout-en-Un", () => { if (location.protocol === "https:") { window.open(U.m, "_blank"); } else { go("m"); } }), btn("zbtn-w", "📊 Widgets", () => go("w")), thSel, btn("", "📸 Capture", doSnap)); const s = document.createElement("div"); s.id = "zoe-nav-st"; s.style.cssText = "margin-left:auto;color:#e2e8f0;font-size:11.5px;font-weight:700;padding:4px 8px;flex-shrink:0;white-space:nowrap;background:#1e293b;border:none;border-radius:8px;"; d.appendChild(s); const ab = document.createElement("div"); ab.id = "zoe-addr-bar"; ab.style.cssText = "display:flex;align-items:center;gap:8px;padding:3px 10px;background:#020617;border-top:1px solid #1e293b;font-size:11px;color:#94a3b8;font-family:ui-monospace,monospace;overflow:hidden;"; ab.innerHTML = '<span id="zoe-net-st" style="font-weight:700;flex-shrink:0"></span><span style="color:#475569">|</span><span id="zoe-addr-txt" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#cbd5e1"></span>'; wrap.append(d, ab); document.body.insertBefore(wrap, document.body.firstChild); setAct(curK); applyTh(localStorage.getItem("zoe_theme") || "dark"); draw(); document.querySelectorAll("button").forEach(b => { if (["Auto","Clair","Sombre"].includes(b.textContent.trim()) && b.parentElement) b.parentElement.style.display = "none"; }); };
  addEventListener("online", draw); addEventListener("offline", draw); matchMedia("(prefers-color-scheme:dark)").addEventListener("change", () => { if ((localStorage.getItem("zoe_theme") || "auto") === "auto") applyTh("auto"); });
  const chg = async () => { if (location.protocol === 'https:') { draw(); return; } try { const r = await fetch("http://" + ["local", "host"].join("") + ":8888/tapo?_=" + Date.now()); const t = await r.json(); if (t && typeof t.w === "number") { st.chg = t.w > 50 ? "⚡ +" + (t.w / 1000).toFixed(2).replace(".", ",") + " kW" : ""; draw(); return; } } catch (_) {} draw(); };
  const tlm = async () => { const tok = localStorage.getItem("zpp_abrp_tok") || "c95c6cdc-8e05-46ad-98b8-396849c728f5", key = "32b2162f-9599-4647-8139-66e9f9528370"; try { const r = await fetch("https://" + ["api", "iternio", "com"].join(".") + "/1/tlm/get_telemetry?api_key=" + key + "&token=" + encodeURIComponent(tok) + "&_=" + Date.now()); const j = await r.json(), t = j?.result?.telemetry || j?.result || j; if (t && typeof t === "object") { const cs = window.ZOE_SAFE_SOC(t.soc) ?? t.battery_soc ?? j?.result?.last_telemetry?.soc, act = Boolean(t.utc || t.odometer || t.voltage || t.is_charging !== undefined); if (cs !== null && cs !== undefined && cs !== "" && act) { st.soc = okSoc(cs, true); if (typeof window.updSoc === "function") window.updSoc(window.ZOE_SAFE_SOC(st.soc)); } if (typeof t.odometer === "number" && t.odometer > 1000) { st.km = Math.round(t.odometer); localStorage.setItem("zpp_km", String(st.km)); } } } catch (_) {} await chg(); };
  let lr = localStorage.getItem("zoe_rel") || "0"; setInterval(() => { const c = localStorage.getItem("zoe_rel") || "0"; if (c !== lr && Number(c) > 0) { lr = c; reload(); } }, 2500);
  window.pullAbrpApi = tlm;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { bar(); tlm(); setInterval(tlm, 15000); }); else { bar(); tlm(); setInterval(tlm, 15000); }
})();
;(function(){if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js?v=zoe-v1798078822').then(reg=>reg.update());let rf=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!rf){rf=true;location.reload();}});}})();
window.AVAIL={"powerdot": "powerdot.png?v=1798153122", "chargepoint": "chargepoint.png?v=1798153122", "auchan": "auchan.svg?v=1798153122", "lidl": "lidl.svg?v=1798153122", "tesla": "tesla.png", "leplein": "leplein.svg?v=1798153122", "leclerc": "leclerc.svg?v=1798153122", "carrefour": "carrefour.svg?v=1798153122", "fastned": "fastned.png?v=1798153122", "atlante": "atlante.svg", "intermarche": "intermarche.png", "pluginn": "pluginn.png", "superu": "superu.svg?v=1798153122", "powerdot": "powerdot.png?v=1798153122", "pd": "powerdot.png?v=1798153122", "alpine": "alpine.png", "renault": "renault.svg", "leclerc": "leclerc.svg?v=1798153122", "bretonni": "leclerc.svg?v=1798153122", "sowatt": "sowatt.png?v=1798153122", "freshmile": "freshmile.svg", "izivia": "izivia.svg"};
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
  else{if(/WC\s+PMR\s+24\/24/i.test(s))srv+=btn('wc','WC PMR 24/24',iW,'WC PMR · 24/24');else if(/WC\s+PMR/i.test(s))srv+=btn('wc','WC PMR',iW,'WC PMR');if(/\b(?:comm|LOUNGE)\b/i.test(s)&&!hasStore&&!isTossiat&&!/place\s*de\s*la\s*mairie.*38230/i.test(s))srv+=btn('mag','Magasin / Commerce',iM,'LOUNGE');}
  if(isAdm)srv+=btn('adm','Administration',iA,'ADMIN');
  if(/\bopt\b/i.test(s))opt+=btn('','Borne Option',iO,'OPT');
  if(/\babrp\b/i.test(s))opt+=btn('','Itinéraire ABRP',iN,'ABRP');
let addr=s.replace(/\((?:Intermarch[eé]|E\.?Leclerc|Carrefour|Auchan|Super\s*U|Syst[eè]me\s*U|Lidl|Aldi|Sowatt|Powerdot|Atlante|Plug\s*Inn)[^)]*\)/gi,'').replace(/\b(?:term|cible|comm · opt|abrp|ADMIN)\b/gi,'').replace(/WC\s+PMR(?:\s+24\/24)?/gi,'').replace(/\b(?:Lidl|Aldi|Supercharger\s+Tesla|Tesla|Sowatt(?:\s+Solutions)?|Plug\s*Inn(?:\s+Fast\s+Charge)?|Intermarch[eé]|E\.?Leclerc|Carrefour|Auchan|Super\s*U|Syst[eè]me\s*U|Powerdot|Atlante|Ionity|Fastned|Netto|Casino|Monoprix|Le\s*Plein)\b/gi,'').replace(/[()—-]+/g,' ').replace(/^[·,\s]+/,'').replace(/^Mairie\s+(?=Place de la Mairie)/i,'').replace(/\s{2,}/g,' ').trim();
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
      parts[3] = (parts[3] || '') + '<span title="Plug Inn" style="' + btnStyle + '"><img src="./logos/pluginn.png?v=20261226044614" alt="Plug Inn" style="' + imgStyle + '"></span>';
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
      parts[3] = (parts[3] || '') + '<span title="Plug Inn" style="' + btnStyle + '"><img src="./logos/pluginn.png?v=20261226044614" alt="Plug Inn" style="' + imgStyle + '"></span>';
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
      if (/\b\d+\s*\/\s*\d+\s+T2[SA]\b/.test(txt) && !/kW/i.test(txt)) {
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
      var interBadge = '<span title="Intermarché" style="' + btnStyle + '"><img src="./logos/intermarche.png?v=20261226044614" alt="Intermarché" style="' + imgStyle + '"></span>';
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
          inter.innerHTML = '<img src="./logos/intermarche.png?v=20261226044614" alt="Intermarché">';
          stepCell.insertBefore(inter, stepCell.firstChild);
        }
        if (!stepCell.querySelector('img[alt*="Sowatt"]') && !bornesCell.querySelector('img[alt*="Sowatt"]')) {
          const sow = document.createElement('span');
          sow.className = 'op zoe-badge-op';
          sow.title = 'Sowatt';
          sow.innerHTML = '<img src="./logos/sowatt.png?v=20261226044614" alt="Sowatt">';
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
          el.innerHTML = '<img src="./logos/freshmile.svg?v=20261226044614" alt="Freshmile">';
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
            img.src = './logos/alpine.png?v=20261226044614';
            img.alt = 'Alpine Store';
          }
        });
        if (!stepCell.querySelector('img[alt*="Alpine"]')) {
          const al = document.createElement('span');
          al.className = 'op zoe-badge-store';
          al.title = 'Alpine Store';
          al.innerHTML = '<img src="./logos/alpine.png?v=20261226044614" alt="Alpine Store">';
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
// ZOE_PLANNER_ROW_BADGES // (Option A)
(function () {
  const MAP = [
    ["intermarche", "logos/intermarche.png?v=20261226044614", "Intermarché"],
    ["sowatt", "logos/sowatt.png?v=20261226044614", "Sowatt"],
    ["plug inn", "logos/pluginn.png?v=20261226044614", "Plug Inn"],
    ["lidl", "logos/lidl.svg?v=20261226044614", "Lidl"],
    ["tesla", "logos/tesla.png?v=20261226044614", "Supercharger Tesla"],
    ["alpine", "logos/alpine.png?v=20261226044614", "Alpine"],
    ["renault", "logos/renault.png?v=20261226044614", "Renault"]
  ];
  const hydrate = () => {
    document.querySelectorAll("table tbody tr").forEach((tr) => {
      if (tr.dataset.zoeBadgeDone) return;
      const cells = [...tr.children];
      const cell = cells[1] || cells[0];
      if (!cell) return;
      const hay = (tr.textContent || "").toLowerCase();
      const hits = MAP.filter(([k]) => hay.includes(k));
      if (!hits.length) return;
      tr.dataset.zoeBadgeDone = "1";
      const wrap = document.createElement("span");
      wrap.className = (hits.length > 1 ? "zoe-badge-fusion " : "") + "zoe-planner-badges";
      wrap.style.cssText = "display:inline-flex;align-items:center;gap:4px;margin-right:6px;vertical-align:middle;";
      hits.forEach(([, src, alt]) => {
        const b = document.createElement("span");
        b.className = "zoe-badge-enseigne";
        const img = document.createElement("img");
        img.src = src;
        img.alt = alt;
        img.loading = "eager";
        b.append(img);
        wrap.append(b);
      });
      cell.prepend(wrap);
    });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hydrate, { once: true });
  } else {
    hydrate();
  }
  window.addEventListener("load", hydrate, { once: true });
})();


// ZOE_MERGE_EXISTING_ROW_BADGES
(function(){
  var busy = false;
  var timer = null;
  function isLogoNode(n){
    if (!n || n.nodeType !== 1) return false;
    if (n.classList && n.classList.contains('zoe-badge-fusion')) return false;
    if (n.matches && n.matches('.zoe-badge-enseigne, .zoe-planner-badges img, img[src*="logos/"]')) return true;
    return Boolean(n.querySelector && n.querySelector('.zoe-badge-enseigne, .zoe-planner-badges img, img[src*="logos/"]'));
  }
  function rebuildRow(tr){
    var cell = tr.cells && tr.cells[1] ? tr.cells[1] : tr;
    Array.from(cell.querySelectorAll('.zoe-badge-fusion')).forEach(function(box){
      var parent = box.parentNode;
      if (!parent) return;
      while (box.firstChild) parent.insertBefore(box.firstChild, box);
      box.remove();
    });
    var items = Array.from(cell.querySelectorAll('.zoe-badge-enseigne, .zoe-planner-badges img, img[src*="logos/"]'));
    var unique = [];
    items.forEach(function(el){ if (unique.indexOf(el) === -1) unique.push(el); });
    if (unique.length < 2) return;
    var host = unique[0].parentElement;
    if (!host || !unique.every(function(el){ return el.parentElement === host; })) return;
    var box = document.createElement('span');
    box.className = 'zoe-badge-fusion';
    host.insertBefore(box, unique[0]);
    unique.forEach(function(el){ box.appendChild(el); });
  }
  function mergeAll(){
    if (busy) return;
    busy = true;
    try { document.querySelectorAll('table tr').forEach(rebuildRow); }
    finally { busy = false; }
  }
  function scheduleMerge(){
    if (busy) return;
    clearTimeout(timer);
    timer = setTimeout(mergeAll, 40);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mergeAll);
  } else {
    mergeAll();
  }
  new MutationObserver(function(mutations){
    if (busy) return;
    var hit = mutations.some(function(m){
      if (m.type === 'attributes' && m.attributeName === 'src') return true;
      var nodes = [].concat(Array.from(m.addedNodes || []), Array.from(m.removedNodes || []));
      return nodes.some(isLogoNode);
    });
    if (hit) scheduleMerge();
  }).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['src']
  });
})();
// END_ZOE_MERGE_EXISTING_ROW_BADGES

// ZOE_FORCE_ATLANTE_SVG_OP
(function(){
  function fix(){
    document.querySelectorAll('.zoe-badge-op img[src*="atlante"], img[alt="Atlante"]').forEach(function(img){
      if (img.src.indexOf('atlante.svg') === -1) img.src = './logos/atlante.svg?v=20261226044614';
      img.style.filter = 'none';
      img.style.webkitFilter = 'none';
      img.style.opacity = '1';
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fix);
  else fix();
  new MutationObserver(fix).observe(document.documentElement, {childList:true, subtree:true});
})();









/* ZOE_CARNET_FILTERS_ONLY */
(function(){
  var path = (location.pathname || '').toLowerCase();
  var isCarnet = path.endsWith('/carnet.html') || path.endsWith('carnet.html') || Boolean(document.getElementById('listIt'));
  if (!isCarnet) return;

  var RE_LIEU = /\b(intermarch[eé]|lidl|carrefour|auchan|leclerc|super\s*u|monoprix|casino|mairie|restaurant|boulangerie|magasin|commerce|alpine|renault|lounge)\b/i;
  var RE_BORNE = /\b(borne|recharge|supercharge|tesla|ionity|fastned|izivia|atlante|powerdot|freshmile|sowatt|plug\s*inn|chargepoint|kw|t2s|t2a)\b/i;
  var RE_WC_PMR = /\b(wc|toilettes?|sanitaires?)\b.*\b(pmr|handicap[eé]|accessibl[eé])\b|\b(pmr|handicap[eé])\b.*\b(wc|toilettes?|sanitaires?)\b/i;

  var state = { lieu: false, bornes: false, wcPmr: false };
  var busy = false;

  function isRulesBox(el){
    if (!el || !el.closest) return false;
    var host = el.closest('section,article,.panel,.card,div');
    if (!host) return false;
    var txt = (host.textContent || '');
    return txt.indexOf('Grille des Tarifs Réels') !== -1 || txt.indexOf('Exclusions Routières') !== -1;
  }

  function textOf(el){
    var imgs = Array.from(el.querySelectorAll('img')).map(function(i){
      return (i.getAttribute('src') || '') + ' ' + (i.getAttribute('alt') || '');
    }).join(' ');
    return ((el.textContent || '') + ' ' + imgs).toLowerCase();
  }

  function apply(){
    if (busy) return;
    busy = true;
    try {
      var active = state.lieu || state.bornes || state.wcPmr;
      var list = Array.from(document.querySelectorAll('#listIt table tbody tr, table tbody tr'));
      list.forEach(function(tr){
        if (tr.closest('.zoe-fbar') || isRulesBox(tr)) {
          tr.classList.remove('zoe-f-hide');
          return;
        }
        if (!active) { tr.classList.remove('zoe-f-hide'); return; }
        var txt = textOf(tr);
        var ok =
          (!state.lieu || RE_LIEU.test(txt)) &&
          (!state.bornes || RE_BORNE.test(txt)) &&
          (!state.wcPmr || tr.dataset.wcPmr === '1' || RE_WC_PMR.test(txt));
        tr.classList.toggle('zoe-f-hide', !ok);
      });
    } finally { busy = false; }
  }

  function mount(){
    if (document.getElementById('zoe-fbar')) return;
    var host = document.querySelector('#listIt') || document.querySelector('.filters, .filter-bar, .zoe-filters, main');
    if (!host) return;
    var bar = document.createElement('div');
    bar.id = 'zoe-fbar';
    bar.className = 'zoe-fbar';

    var defs = [['Lieux', 'lieu'], ['Bornes de recharge', 'bornes'], ['WC PMR', 'wcPmr']];
    var btns = defs.map(function(pair){
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = pair[0];
      b.addEventListener('click', function(){
        state[pair[1]] = !state[pair[1]];
        b.classList.toggle('is-active', state[pair[1]]);
        apply();
      });
      bar.appendChild(b);
      return b;
    });

    var reset = document.createElement('button');
    reset.type = 'button';
    reset.textContent = 'Tous';
    reset.addEventListener('click', function(){
      state.lieu = state.bornes = state.wcPmr = false;
      btns.forEach(function(b){ b.classList.remove('is-active'); });
      apply();
    });
    bar.appendChild(reset);
    host.prepend(bar);
  }

  function boot(){ mount(); apply(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  new MutationObserver(function(){ if (!busy) { mount(); apply(); } }).observe(document.body || document.documentElement, { childList:true, subtree:true });
})();
/* END_ZOE_CARNET_FILTERS_ONLY */

/* ZOE_LOCAL_NAV_CAPTURE_LOCK */
(function(){
  var isLocal = /^(127\.0\.0\.1|localhost)$/i.test(location.hostname || '');
  function patchLinks(){
    document.querySelectorAll('a, button').forEach(function(el){
      var txt = (el.textContent || '').trim();
      var href = el.getAttribute('href') || '';
      if (isLocal && (/zoe-planner-pro/i.test(href) || /ZOE Planner Pro/i.test(txt))) {
        if (el.tagName === 'A') el.setAttribute('href', 'http://' + location.host + '/zoe-planner-pro/');
        if (!el.dataset.zoeLocalBound) {
          el.dataset.zoeLocalBound = '1';
          el.addEventListener('click', function(ev){
            if (!isLocal) return;
            ev.preventDefault();
            ev.stopImmediatePropagation();
            location.href = 'http://' + location.host + '/zoe-planner-pro/';
          }, true);
        }
      }
    });
  }
  function patchCapture(){
    document.querySelectorAll('button, a').forEach(function(el){
      var txt = (el.textContent || '');
      if (!/capture/i.test(txt) || el.dataset.zoeCapBound) return;
      el.dataset.zoeCapBound = '1';
      el.addEventListener('click', function(ev){
        if (!isLocal || typeof window.html2canvas !== 'function') return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        var target = document.querySelector('main, .wrap, .card, body');
        window.html2canvas(target, {
          useCORS: true,
          allowTaint: false,
          backgroundColor: getComputedStyle(document.body).backgroundColor || '#0b1220',
          scale: 1,
          ignoreElements: function(node){
            return Boolean(node && node.tagName === 'IFRAME');
          }
        }).then(function(canvas){
          var a = document.createElement('a');
          a.download = 'zoe_capture_' + Date.now() + '.png';
          a.href = canvas.toDataURL('image/png');
          a.click();
        }).catch(function(err){
          console.warn('Capture locale fallback:', err);
        });
      }, true);
    });
  }
  function boot(){ patchLinks(); patchCapture(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  new MutationObserver(boot).observe(document.documentElement, { childList:true, subtree:true });
})();
/* END_ZOE_LOCAL_NAV_CAPTURE_LOCK */

/* ZOE_PDC_RATIO_LOCK */
(function(){
  function kwFor(rowText, conn){
    var t = (rowText || '').toLowerCase();
    if (/t2a/.test(conn) || /tossiat|pont d'ain/.test(t)) return '4 kW';
    return '22 kW';
  }
  function fixPdcBadges(){
    document.querySelectorAll('#listIt span, #listIt button, #listIt .badge, #listIt [class*="pdc"], #listIt [class*="t2"], .zoe-pdc, [data-pdc]').forEach(function(el){
      var tx = (el.textContent || '').trim().replace(/\s+/g, ' ');
      var row = el.closest('tr') || el.parentElement;
      var rtxt = (row ? row.textContent : '').toLowerCase();
      if (/^PDC\s*T2[SA]$/i.test(tx)) {
        var conn = /t2a/i.test(tx) ? 'T2A' : 'T2S';
        var ratio = (rtxt.indexOf('powerdot') !== -1 || rtxt.indexOf('super u') !== -1) ? '4/4' : '2/2';
        el.textContent = ratio + ' ' + conn + ' · ' + kwFor(rtxt, conn);
        return;
      }
      var m = tx.match(/^(\d+\/\d+)\s+(T2[SA])(?:\s*·\s*\d+\s*kW)?$/i);
      if (m && !/·\s*\d+\s*kW/i.test(tx)) {
        var conn2 = m[2].toUpperCase();
        el.textContent = m[1] + ' ' + conn2 + ' · ' + kwFor(rtxt, conn2);
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixPdcBadges);
  else fixPdcBadges();
  var box = document.getElementById('listIt') || document.body;
  if (box) new MutationObserver(fixPdcBadges).observe(box, { childList:true, subtree:true });
})();
/* END_ZOE_PDC_RATIO_LOCK */

/* ZOE_STRIP_TRAILING_DOT */
(function(){
  function cleanDots(){
    document.querySelectorAll('#listIt td, #listIt .addr, #listIt [class*="addr"], #listIt div, #listIt span').forEach(function(el){
      if (el.children.length > 0) return;
      var t = el.textContent || '';
      var nt = t.replace(/(?:\s*[·•])+\s*$/g, '').replace(/^\s*(?:[·•]\s*)+/g, '').trim();
      if (nt !== t.trim()) el.textContent = nt;
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', cleanDots);
  else cleanDots();
  var box = document.getElementById('listIt') || document.body;
  if (box) new MutationObserver(cleanDots).observe(box, { childList:true, subtree:true });
})();
/* END_ZOE_STRIP_TRAILING_DOT */

/* ZOE_SINGLE_RELOAD_GUARD */
(function(){
  if (window.__zoeReloadGuarded) return;
  window.__zoeReloadGuarded = true;
  var origReload = location.reload.bind(location);
  var lastReload = 0;
  location.reload = function(){
    var now = Date.now();
    if (now - lastReload < 1500) return;
    lastReload = now;
    return origReload();
  };
})();
/* END_ZOE_SINGLE_RELOAD_GUARD */

/* ZOE_TOSSIAT_4KW_NOTE */
(function(){
  function patchTossiat(){
    document.querySelectorAll('#listIt tr, .step-row, tr').forEach(function(row){
      var txt = (row.textContent || '').toLowerCase();
      if (txt.indexOf('tossiat') === -1 && txt.indexOf("pont d'ain") === -1) return;
      row.querySelectorAll('span, button, .badge, [class*="pdc"], [class*="t2"]').forEach(function(el){
        var t = (el.textContent || '').trim();
        if (/t2a/i.test(t)) {
          el.textContent = t.replace(/22\s*kW/i, '4 kW');
          if (!el.title) el.title = "Charge à destination 4 kW · WC PMR 24/24 & repos";
        }
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', patchTossiat);
  else patchTossiat();
  var box = document.getElementById('listIt') || document.body;
  if (box) new MutationObserver(patchTossiat).observe(box, { childList:true, subtree:true });
})();
/* END_ZOE_TOSSIAT_4KW_NOTE */

/* ZOE_STRIP_EOL_DOTS */
(function(){
  function scrubEolDots(){
    var walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentElement;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(p.tagName)) continue;
      var v = n.nodeValue || '';
      var nv = v.replace(/(?:\s*[·•])+\s*(?=\r?$)/gm, '').replace(/^(?:\s*[·•])+\s*/gm, '');
      if (nv !== v) n.nodeValue = nv;
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scrubEolDots);
  else scrubEolDots();
  new MutationObserver(scrubEolDots).observe(document.body || document.documentElement, { childList:true, subtree:true });
})();
/* END_ZOE_STRIP_EOL_DOTS */

/* ZOE_STRIP_PETRIN_BADGES */
(function(){
  function scrubPetrin(){
    var walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentElement;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(p.tagName)) continue;
      var host = p.closest('tr, .step-row, li, div') || p;
      var htxt = host.textContent || '';
      if (htxt.indexOf('Restaurant Le Pétrin') === -1 && htxt.indexOf('60 Route du Village, 01250 Montagnat') === -1) continue;
      var v = n.nodeValue || '';
      var nv = v.replace(/\(\s*(?:comm|LOUNGE)\s*\)\s*/gi, '');
      if (nv !== v) n.nodeValue = nv;
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scrubPetrin);
  else scrubPetrin();
  new MutationObserver(scrubPetrin).observe(document.body || document.documentElement, { childList:true, subtree:true });
})();
/* END_ZOE_STRIP_PETRIN_BADGES */

/* ZOE_STRIP_MAIRIE_LOUNGE */
(function(){
  function scrubMairieLounge(){
    var walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentElement;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(p.tagName)) continue;
      var host = p.closest('tr, .step-row, li, div, section, article') || p;
      var htxt = (host.textContent || '').toLowerCase();
      if (htxt.indexOf('mairie') === -1 || htxt.indexOf('lounge') === -1) continue;
      var v = n.nodeValue || '';
      var nv = v.replace(/\(\s*lounge\s*\)\s*/gi, '');
      if (nv !== v) n.nodeValue = nv;
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scrubMairieLounge);
  else scrubMairieLounge();
  var box = document.body || document.documentElement;
  if (box) new MutationObserver(scrubMairieLounge).observe(box, { childList:true, subtree:true });
})();
/* END_ZOE_STRIP_MAIRIE_LOUNGE */

/* ZOE_STRIP_OPT_BADGE */
(function(){
  function scrubOptAddr(){
    var walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentElement;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(p.tagName)) continue;
      var host = p.closest('tr, .step-row, li, div, p') || p;
      var htxt = host.textContent || '';
      if (!/\b\d{5}\b/.test(htxt) && !/addr|route|rue|avenue|boulevard|chemin/i.test(htxt)) continue;
      var v = n.nodeValue || '';
      var nv = v.replace(/(?:\(\s*opt\s*\)|\[\s*opt\s*\])\s*/gi, '');
      if (nv !== v) n.nodeValue = nv;
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scrubOptAddr);
  else scrubOptAddr();
  var box = document.body || document.documentElement;
  if (box) new MutationObserver(scrubOptAddr).observe(box, { childList:true, subtree:true });
})();
/* END_ZOE_STRIP_OPT_BADGE */

/* ZOE_FIX_KW_ETAPE_SEP */
(function(){
  function fixKwEtape(){
    var walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentElement;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(p.tagName)) continue;
      var v = n.nodeValue || '';
      var nv = v.replace(/(\d+\s*kW)(Étape)/g, '$1 · $2');
      if (nv !== v) n.nodeValue = nv;
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixKwEtape);
  else fixKwEtape();
  var box = document.body || document.documentElement;
  if (box) new MutationObserver(fixKwEtape).observe(box, { childList:true, subtree:true });
})();
/* END_ZOE_FIX_KW_ETAPE_SEP */

/* ZOE_STRIP_ETAPE_LABEL */
(function(){
  function stripEtapeLabel(){
    var walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentElement;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(p.tagName)) continue;
      var v = n.nodeValue || '';
      var nv = v
        .replace(/(?:·\s*)?\bÉtape\s*(\(\d+\s*%\))/g, '$1')
        .replace(/(\d+\s*kW)\s*·\s*(?=\(\d+\s*%\))/g, '$1 ');
      if (nv !== v) n.nodeValue = nv;
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', stripEtapeLabel);
  else stripEtapeLabel();
  var box = document.body || document.documentElement;
  if (box) new MutationObserver(stripEtapeLabel).observe(box, { childList:true, subtree:true });
})();
/* END_ZOE_STRIP_ETAPE_LABEL */

/* ZOE_PDC_COMPACT_2L_JS */
(function(){
  var RE = /^\s*([🟢🟠🔴⚪⚫•●]?\s*\d+\s*\/\s*\d+\s+T2[SA])\s*[·•\-]\s*(\d+\s*kW)\s*$/;
  function formatPdcTwoLines(){
    var walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentElement;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(p.tagName)) continue;
      if (p.closest('.zoe-pdc-2l')) continue;
      var v = (n.nodeValue || '').trim();
      var m = RE.exec(v);
      if (!m) continue;
      var wrap = document.createElement('span');
      wrap.className = 'zoe-pdc-2l';
      var top = document.createElement('span');
      top.className = 'zoe-pdc-top';
      top.textContent = m[1].trim();
      var kw = document.createElement('span');
      kw.className = 'zoe-pdc-kw';
      kw.textContent = m[2].trim();
      wrap.appendChild(top);
      wrap.appendChild(kw);
      p.replaceChild(wrap, n);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', formatPdcTwoLines);
  else formatPdcTwoLines();
  var box = document.body || document.documentElement;
  if (box) new MutationObserver(formatPdcTwoLines).observe(box, { childList:true, subtree:true });
})();
/* END_ZOE_PDC_COMPACT_2L_JS */

/* ZOE_UNIFORM_TRIP_LABELS */
(function(){
  var busy = false, timer = null;
  function normalizeTripsUI(){
    if (busy) return;
    busy = true;
    try {
      var rootEl = document.body || document.documentElement;
      if (!rootEl) return;
      var walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
      var n;
      while ((n = walker.nextNode())) {
        var p = n.parentElement;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(p.tagName)) continue;
        var v = n.nodeValue || '';
        var nv = v
          .replace(/(\d+\s*kW)(Étape)/g, '$1 · $2')
          .replace(/(?:·\s*)?\bÉtape\s*(\(\d+\s*%\))/g, '$1')
          .replace(/(\d+\s*kW)\s*·\s*(?=\(\d+\s*%\))/g, '$1 ');
        if (nv !== v) n.nodeValue = nv;
      }
    } finally {
      setTimeout(function(){ busy = false; }, 30);
    }
  }
  function schedule(){
    clearTimeout(timer);
    timer = setTimeout(normalizeTripsUI, 60);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
  else schedule();
  var box = document.body || document.documentElement;
  if (box) new MutationObserver(schedule).observe(box, { childList:true, subtree:true });
})();
/* END_ZOE_UNIFORM_TRIP_LABELS */
