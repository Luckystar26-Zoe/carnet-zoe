window.ZOE_SHARED = Object.assign(window.ZOE_SHARED || {}, {
  snap: async function(btn, targetSel) {
    const old = btn ? btn.textContent : '';
    if (btn) btn.textContent = '⏳ Capture...';
    try {
      window.scrollTo(0, 0);
      if (typeof html2canvas === 'undefined') {
        await new Promise((res, rej) => {
          const s = document.createElement('script');
          s.src = ['https:/', 'cdn.jsdelivr.net', 'npm', 'html2canvas@1.4.1', 'dist', 'html2canvas.min.js'].join('/');
          s.onload = res; s.onerror = rej; document.head.appendChild(s);
        });
      }
      const ifr = document.querySelector('iframe');
      const el = (ifr && ifr.contentDocument && ifr.contentDocument.body) ? ifr.contentDocument.body : (document.querySelector(targetSel || '#cap-zone') || document.body);
      const h = el.scrollHeight, w = el.scrollWidth;
      const cv = await html2canvas(el, { backgroundColor: '#0f172a', scale: 2, useCORS: true, scrollX: 0, scrollY: 0, width: w, height: h, windowWidth: w, windowHeight: h });
      const dataUrl = cv.toDataURL('image/png');
      const fn = 'ZOE_Capture_' + new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-') + '.png';
      document.getElementById('zoe-snap-modal')?.remove();
      const m = document.createElement('div');
      m.id = 'zoe-snap-modal';
      m.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(2,6,23,.96);display:flex;flex-direction:column;padding:12px;overflow:auto';
      m.innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px;position:sticky;top:0;background:#020617;padding:8px;border-radius:8px">
        <button id="zoe-snap-cp" style="padding:8px 12px;border:0;border-radius:8px;background:#1e293b;color:#38bdf8;border:1px solid #334155;font-weight:700">📋 Copier l'image</button>
        <button id="zoe-snap-sh" style="padding:8px 12px;border:0;border-radius:8px;background:#059669;color:#fff;font-weight:700">📤 Partager</button>
        <button onclick="document.getElementById('zoe-snap-modal').remove()" style="margin-left:auto;padding:8px 12px;border:0;border-radius:8px;background:#475569;color:#fff;font-weight:700">✖ Fermer</button>
      </div><img src="${dataUrl}" style="width:100%;height:auto;border-radius:8px;border:1px solid #334155">`;
      document.body.appendChild(m);
      document.getElementById('zoe-snap-cp').onclick = () => cv.toBlob(async b => {
        const bCp = document.getElementById('zoe-snap-cp');
        try {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': b })]);
          bCp.textContent = '✅ Image copiée !';
          setTimeout(() => bCp.textContent = "📋 Copier l'image", 2000);
        } catch (_) { bCp.textContent = '⚠️ Appui long sur image'; }
      });
      document.getElementById('zoe-snap-sh').onclick = () => cv.toBlob(async b => {
        const f = new File([b], fn, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f], title: fn });
      });
    } catch (_) { window.print(); }
    finally { if (btn) btn.textContent = old; }
  }
});

document.addEventListener('click', function(e) {
  const btn = e.target.closest('button');
  if (btn && btn.textContent.includes('Capture')) {
    e.preventDefault();
    e.stopImmediatePropagation();
    window.ZOE_SHARED.snap(btn);
  }
}, true);

/* ZOE_GLOBAL_NAV_START */

(function(){
  const loc = /^(localhost|127\.|192\.168\.)/.test(location.hostname);
  const host = location.hostname || 'localhost';
  const uCar = loc ? `http://${host}:8888/index.html` : 'https://luckystar26-zoe.github.io/carnet-zoe/index.html';
  const uZpp = loc ? `http://${host}:8770/` : 'https://luckystar26-zoe.github.io/zoe-planner-pro/';
  const uTeu = loc ? `http://${host}:8888/multitool.html` : 'https://luckystar26-zoe.github.io/carnet-zoe/multitool.html';
  const bar = `<div id="zoe-global-nav" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 10px;background:#020617;border-bottom:1px solid #334155;margin-bottom:10px;font-family:-apple-system,sans-serif">
    <button onclick="ZOE_SHARED.refresh()" style="padding:8px 12px;border-radius:8px;border:0;background:#334155;color:#e2e8f0;border:1px solid #475569;font-weight:700;font-size:13px;min-height:36px;cursor:pointer">🔄 Actualiser</button>
    <a href="${uCar}" style="padding:8px 12px;border-radius:8px;background:#059669;color:#fff;text-decoration:none;font-weight:700;font-size:13px;min-height:36px;display:inline-flex;align-items:center">📒 Carnet Zoé</a>
    <a href="${uZpp}" style="padding:8px 12px;border-radius:8px;background:#0284c7;color:#fff;text-decoration:none;font-weight:700;font-size:13px;min-height:36px;display:inline-flex;align-items:center">🚀 ZOE Planner Pro</a>
    <a href="${uTeu}" style="padding:8px 12px;border-radius:8px;background:#ea580c;color:#fff;text-decoration:none;font-weight:700;font-size:13px;min-height:36px;display:inline-flex;align-items:center">⚡ Tout-en-Un</a>
    <button onclick="ZOE_SHARED.snap(this)" style="padding:8px 12px;border-radius:8px;border:0;background:#1e293b;color:#38bdf8;border:1px solid #334155;font-weight:700;font-size:13px;min-height:36px;cursor:pointer">📸 Capture</button>
    <span id="zoe-nav-st" style="margin-left:auto;font-weight:700;font-size:13px;color:#38bdf8">🔋 ${localStorage.getItem('zpp_soc')||'28'}% · SOH 81%</span>
  </div>`;
  window.ZOE_SHARED = Object.assign(window.ZOE_SHARED || {}, {
    refresh: async () => { try { for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); for (const k of await caches.keys()) await caches.delete(k); } catch(_){} location.href = location.pathname + '?v=' + Date.now(); }
  });
  window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('zoe-global-nav')) return;
    document.querySelectorAll('.bar, #z-sim-dock').forEach(el => el.remove());
    document.body.insertAdjacentHTML('afterbegin', bar);
  });
})();

/* ZOE_GLOBAL_NAV_END */

/* ZOE_DEDUP_START */

window.addEventListener('load', () => {
  document.querySelectorAll('.bar, #z-sim-dock, .top-bar').forEach(el => { if (el.id !== 'zoe-global-nav') el.remove(); });
  document.querySelectorAll('.teu-actions a, .teu-actions button').forEach(el => {
    if (/Carnet Zoé|ZOE Planner Pro|Capture|Actualiser/.test(el.textContent)) el.remove();
  });
  const seen = new Set();
  document.querySelectorAll('#zoe-global-nav a, #zoe-global-nav button').forEach(el => {
    const k = el.textContent.trim();
    if (seen.has(k)) el.remove(); else seen.add(k);
  });
});

/* ZOE_DEDUP_END */




/* ZOE_NORM_START */

(function(){
  let s = document.getElementById('zoe-btn-norm') || document.createElement('style');
  s.id = 'zoe-btn-norm';
  s.textContent = '#zoe-global-nav, .teu-actions { display: flex !important; flex-wrap: wrap !important; align-items: center !important; gap: 6px !important; padding: 6px 8px !important; margin: 0 0 8px 0 !important; border-radius: 8px !important; background: #020617 !important; border: 1px solid #1e293b !important; } #zoe-global-nav > button, #zoe-global-nav > a, .teu-actions > button, .teu-actions > a { -webkit-appearance: none !important; appearance: none !important; border: 1px solid rgba(255,255,255,0.12) !important; margin: 0 !important; box-sizing: border-box !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; gap: 5px !important; height: 32px !important; min-height: 32px !important; max-height: 32px !important; padding: 0 11px !important; font-family: -apple-system, sans-serif !important; font-size: 12px !important; font-weight: 700 !important; line-height: 1 !important; border-radius: 6px !important; white-space: nowrap !important; vertical-align: middle !important; } #zoe-nav-st, #st { display: inline-flex !important; align-items: center !important; height: 32px !important; font-size: 12px !important; font-weight: 700 !important; padding: 0 6px !important; }';
  if (!s.parentNode) document.head.appendChild(s);
})();

/* ZOE_NORM_END */

/* ZOE_LAYOUT_START */

(function(){
  let s = document.getElementById('zoe-layout-norm') || document.createElement('style');
  s.id = 'zoe-layout-norm';
  s.textContent = 'html, body { background: #0f172a !important; color: #f8fafc !important; font-family: -apple-system, BlinkMacSystemFont, sans-serif !important; overflow-x: hidden !important; } body { max-width: 960px !important; width: 100% !important; margin: 0 auto !important; padding: 12px !important; box-sizing: border-box !important; } #zoe-global-nav, .teu-actions, .card, #cap-zone { width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; }';
  if (!s.parentNode) document.head.appendChild(s);
})();

/* ZOE_LAYOUT_END */

/* ZOE_NAV_STRICT_START */

(function(){
  let s = document.getElementById('zoe-nav-align-strict') || document.createElement('style');
  s.id = 'zoe-nav-align-strict';
  s.textContent = '#zoe-global-nav { display: flex !important; flex-wrap: wrap !important; align-items: center !important; justify-content: flex-start !important; gap: 6px !important; padding: 6px 8px !important; margin: 0 0 8px 0 !important; width: 100% !important; box-sizing: border-box !important; } #zoe-global-nav > button, #zoe-global-nav > a { flex: 0 0 auto !important; margin: 0 !important; } #zoe-nav-st { margin-left: auto !important; }';
  if (!s.parentNode) document.head.appendChild(s);
  window.addEventListener('load', () => {
    const cp = document.getElementById('btn-copy-log');
    const act = document.querySelector('.teu-actions');
    if (cp && act && cp.parentElement.id === 'zoe-global-nav') act.insertBefore(cp, act.lastElementChild);
  });
})();

/* ZOE_NAV_STRICT_END */

/* ZOE_SYNC_START */

(function(){
  const applyData = (d) => {
    if (d.soc) localStorage.setItem('zpp_soc', String(d.soc));
    if (d.soh) localStorage.setItem('zpp_soh', String(d.soh));
    if (d.km)  localStorage.setItem('zpp_km',  String(d.km));
    if (d.wh)  localStorage.setItem('zpp_wh',  String(d.wh));
    const st = document.getElementById('zoe-nav-st');
    if (st) st.textContent = `🔋 ${localStorage.getItem('zpp_soc')||'28'}% · SOH ${localStorage.getItem('zpp_soh')||'81'}% · ${Number(localStorage.getItem('zpp_km')||162259).toLocaleString('fr-FR')} km`;
    const sIn = document.getElementById('soc'); if (sIn && d.soc) { sIn.value = d.soc; if (typeof updSoc === 'function') updSoc(d.soc); }
    const wIn = document.getElementById('wh');  if (wIn && d.wh)  { wIn.value = d.wh;  if (typeof calc === 'function') calc(); }
  };
  const parseSmart = (txt) => {
    const out = {};
    const mSoc = txt.match(/(?:soc|batterie|charge)?\s*[:=]?\s*(\d{1,3})\s*%/i); if (mSoc && +mSoc[1] <= 100) out.soc = +mSoc[1];
    const mSoh = txt.match(/soh\s*[:=]?\s*(\d{2,3}(?:[.,]\d)?)\s*%?/i); if (mSoh) out.soh = Math.round(parseFloat(mSoh[1].replace(',','.')));
    const mKm  = txt.match(/(\d{2,3}[\s.\u00a0]?\d{3})\s*km/i); if (mKm) out.km = parseInt(mKm[1].replace(/[^\d]/g,''), 10);
    const mWh  = txt.match(/(\d{3})\s*wh\/km/i) || txt.match(/(\d{2}[.,]\d)\s*kwh\/100/i);
    if (mWh) out.wh = mWh[0].toLowerCase().includes('100') ? Math.round(parseFloat(mWh[1].replace(',','.')) * 10) : +mWh[1];
    return out;
  };
  window.ZOE_SHARED = Object.assign(window.ZOE_SHARED || {}, {
    openSync: () => {
      document.getElementById('zoe-sync-modal')?.remove();
      const m = document.createElement('div'); m.id = 'zoe-sync-modal';
      m.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(2,6,23,.92);display:flex;align-items:center;justify-content:center;padding:14px';
      m.innerHTML = `<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px;max-width:440px;width:100%;color:#f8fafc;font-family:-apple-system,sans-serif">
        <b style="font-size:15px">📥 Sync Véhicule (Sans API ni Token)</b>
        <p style="font-size:12px;color:#94a3b8;margin:6px 0 10px">Colle le texte copié depuis Kelec / MyRenault / ABRP (OCR photo), ou importe un CSV ABRP :</p>
        <textarea id="zoe-sync-txt" rows="4" placeholder="Ex: 84% SOH 81% 162 410 km 194 Wh/km" style="width:100%;background:#0f172a;color:#38bdf8;border:1px solid #475569;border-radius:8px;padding:8px;font-size:13px;box-sizing:border-box"></textarea>
        <input type="file" id="zoe-sync-csv" accept=".csv,.txt" style="margin-top:8px;font-size:12px;color:#cbd5e1">
        <div style="display:flex;gap:8px;margin-top:12px;justify-content:flex-end">
          <button id="zoe-sync-ok" style="padding:8px 14px;border:0;border-radius:8px;background:#059669;color:#fff;font-weight:700;cursor:pointer">✅ Appliquer</button>
          <button onclick="document.getElementById('zoe-sync-modal').remove()" style="padding:8px 14px;border:0;border-radius:8px;background:#475569;color:#fff;font-weight:700;cursor:pointer">Fermer</button>
        </div></div>`;
      document.body.appendChild(m);
      document.getElementById('zoe-sync-csv').onchange = async (e) => {
        const f = e.target.files?.[0]; if (!f) return;
        const lines = (await f.text()).trim().split(/\r?\n/);
        if (lines.length > 1) {
          const hdr = lines[0].toLowerCase().split(','), last = lines[lines.length-1].split(',');
          const d = {};
          hdr.forEach((k,i) => { if (k.includes('soc')) d.soc = Math.round(+last[i]); if (k.includes('soh')) d.soh = Math.round(+last[i]); if (k.includes('odo')) d.km = Math.round(+last[i]); if (k.includes('cons') || k.includes('wh')) d.wh = Math.round(+last[i] < 50 ? +last[i]*10 : +last[i]); });
          document.getElementById('zoe-sync-txt').value = JSON.stringify(d); applyData(d);
        }
      };
      document.getElementById('zoe-sync-ok').onclick = () => { applyData(parseSmart(document.getElementById('zoe-sync-txt').value)); m.remove(); };
    }
  });
  window.addEventListener('load', () => {
    const p = new URLSearchParams(location.search);
    const uData = {}; ['soc','soh','km','wh'].forEach(k => { if (p.get(k)) uData[k] = +p.get(k); });
    applyData(uData);
    const nav = document.getElementById('zoe-global-nav');
    if (nav && !document.getElementById('btn-zoe-sync')) {
      const capBtn = Array.from(nav.querySelectorAll('button')).find(x => x.textContent.includes('Capture'));
      if (capBtn) capBtn.insertAdjacentHTML('afterend', '<button id="btn-zoe-sync" onclick="ZOE_SHARED.openSync()" style="background:#334155;color:#e2e8f0;border:1px solid #475569">📥 Sync</button>');
    }
  });
})();

/* ZOE_SYNC_END */

/* ZOE_VLINKER_START */

(function(){
  window.ZOE_SHARED = Object.assign(window.ZOE_SHARED || {}, {
    connectVLinker: async (btn) => {
      if (!navigator.bluetooth) { alert('Sur iPhone Safari, connecte CanZE, Electus ou ABRP à ton vLinker MC+ puis importe le CSV ABRP ou copie l écran (OCR) via 📥 Sync. Le Bluetooth direct fonctionne dans Vivaldi/Chrome sur Mac.'); return; }
      const old = btn.textContent; btn.textContent = '⏳ vLinker...';
      try {
        const dev = await navigator.bluetooth.requestDevice({ filters: [{ namePrefix: 'vLinker' }, { namePrefix: 'Vgate' }, { namePrefix: 'IOS-Vlink' }], optionalServices: ['000018f0-0000-1000-8000-00805f9b34fb', '0000fff0-0000-1000-8000-00805f9b34fb'] });
        const srv = await dev.gatt.connect();
        const svcs = await srv.getPrimaryServices();
        const chars = await svcs[0].getCharacteristics();
        const tx = chars.find(c => c.properties.write || c.properties.writeWithoutResponse);
        const rx = chars.find(c => c.properties.notify);
        let buf = '';
        await rx.startNotifications();
        rx.addEventListener('characteristicvaluechanged', e => {
          buf += new TextDecoder().decode(e.target.value);
          const mSoc = buf.match(/62\s*20\s*02\s*([0-9A-F]{2})\s*([0-9A-F]{2})/i);
          if (mSoc) { const soc = Math.round(parseInt(mSoc[1]+mSoc[2], 16) * 0.02); localStorage.setItem('zpp_soc', soc); }
          const mSoh = buf.match(/62\s*32\s*06\s*([0-9A-F]{2})/i);
          if (mSoh) { const soh = parseInt(mSoh[1], 16); localStorage.setItem('zpp_soh', soh); }
          const st = document.getElementById('zoe-nav-st');
          if (st) st.textContent = `🔋 ${localStorage.getItem('zpp_soc')||'28'}% · SOH ${localStorage.getItem('zpp_soh')||'81'}% · vLinker`;
        });
        const send = async (c) => { await tx.writeValue(new TextEncoder().encode(c + '\r')); await new Promise(r => setTimeout(r, 250)); };
        for (const cmd of ['ATZ', 'ATE0', 'ATSP6', 'ATSH 79B', 'ATCRA 7BB', '22 2002', '22 3206']) await send(cmd);
        btn.textContent = '🟢 vLinker';
      } catch (e) { btn.textContent = old; alert('vLinker MC+ : ' + e.message); }
    }
  });
  window.addEventListener('load', () => {
    const nav = document.getElementById('zoe-global-nav');
    if (nav && !document.getElementById('btn-vlinker')) {
      const sy = document.getElementById('btn-zoe-sync');
      if (sy) sy.insertAdjacentHTML('afterend', '<button id="btn-vlinker" onclick="ZOE_SHARED.connectVLinker(this)" style="background:#334155;color:#e2e8f0;border:1px solid #475569">🔌 vLinker</button>');
    }
  });
})();

/* ZOE_VLINKER_END */

/* ZOE_AUTO_ABRP_START */

(function(){
  let lastHash = localStorage.getItem('zpp_last_clip_hash') || '';
  const parseAbrpElectus = (txt) => {
    if (!txt || txt.length > 4000) return null;
    const d = {};
    const mSoc = txt.match(/(?:soc|batterie|charge|état)?\s*[:=]?\s*(\d{1,3})\s*%/i);
    if (mSoc && +mSoc[1] >= 1 && +mSoc[1] <= 100) d.soc = +mSoc[1];
    const mSoh = txt.match(/(?:soh|santé)\s*[:=]?\s*(\d{2,3}(?:[.,]\d)?)\s*%?/i);
    if (mSoh && +mSoh[1].replace(',','.') >= 50 && +mSoh[1].replace(',','.') <= 100) d.soh = Math.round(parseFloat(mSoh[1].replace(',','.')));
    const mKm = txt.match(/(\d{2,3}[\s.\u00a0]?\d{3})\s*km/i);
    if (mKm) d.km = parseInt(mKm[1].replace(/[^\d]/g,''), 10);
    const mWh = txt.match(/(\d{3})\s*wh\/km/i) || txt.match(/(\d{2}[.,]\d)\s*kwh\/100/i);
    if (mWh) d.wh = mWh[0].toLowerCase().includes('100') ? Math.round(parseFloat(mWh[1].replace(',','.')) * 10) : +mWh[1];
    return Object.keys(d).length >= 1 ? d : null;
  };
  const showBanner = (d, raw) => {
    document.getElementById('zoe-auto-sync-bar')?.remove();
    const parts = [];
    if (d.soc) parts.push(`🔋 ${d.soc}%`);
    if (d.soh) parts.push(`SOH ${d.soh}%`);
    if (d.km) parts.push(`${d.km.toLocaleString('fr-FR')} km`);
    if (d.wh) parts.push(`${d.wh} Wh/km`);
    const bar = document.createElement('div');
    bar.id = 'zoe-auto-sync-bar';
    bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 10px;margin:0 0 8px 0;border-radius:8px;background:#064e3b;border:1px solid #10b981;color:#ecfdf5;font-size:12px;font-weight:700';
    bar.innerHTML = `<span>⚡ Données ABRP / Electus détectées : ${parts.join(' · ')}</span><button id="zoe-apply-auto" style="margin-left:auto;padding:4px 10px;border:0;border-radius:6px;background:#10b981;color:#022c22;font-weight:800;cursor:pointer">✅ Appliquer</button><button onclick="this.parentElement.remove()" style="padding:4px 8px;border:0;border-radius:6px;background:#065f46;color:#a7f3d0;cursor:pointer">✖</button>`;
    const nav = document.getElementById('zoe-global-nav');
    if (nav) nav.insertAdjacentElement('afterend', bar);
    document.getElementById('zoe-apply-auto').onclick = () => {
      if (d.soc) localStorage.setItem('zpp_soc', String(d.soc));
      if (d.soh) localStorage.setItem('zpp_soh', String(d.soh));
      if (d.km)  localStorage.setItem('zpp_km',  String(d.km));
      if (d.wh)  localStorage.setItem('zpp_wh',  String(d.wh));
      localStorage.setItem('zpp_last_clip_hash', raw.slice(0, 120));
      const st = document.getElementById('zoe-nav-st');
      if (st) st.textContent = `🔋 ${localStorage.getItem('zpp_soc')||'28'}% · SOH ${localStorage.getItem('zpp_soh')||'81'}% · ${Number(localStorage.getItem('zpp_km')||162259).toLocaleString('fr-FR')} km`;
      const sIn = document.getElementById('soc'); if (sIn && d.soc) { sIn.value = d.soc; if (typeof updSoc === 'function') updSoc(d.soc); }
      const wIn = document.getElementById('wh');  if (wIn && d.wh)  { wIn.value = d.wh;  if (typeof calc === 'function') calc(); }
      bar.remove();
    };
  };
  const checkClip = async () => {
    try {
      const txt = await navigator.clipboard.readText();
      if (!txt || txt.slice(0, 120) === lastHash) return;
      const d = parseAbrpElectus(txt);
      if (d) showBanner(d, txt);
    } catch (_) {}
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkClip(); });
  window.addEventListener('focus', checkClip);
  window.addEventListener('load', () => setTimeout(checkClip, 600));
})();

/* ZOE_AUTO_ABRP_END */

/* ZOE_ABRP_API_START */

(function(){
  const KEY_T = 'zoe_abrp_user_token';
  if ("69ae6bbe-c699-4870-84dd-1135abc23eca" && !"69ae6bbe-c699-4870-84dd-1135abc23eca".includes("COLLE_TON")) localStorage.setItem(KEY_T, "69ae6bbe-c699-4870-84dd-1135abc23eca");
  const API_URL = 'https://' + ['api','iternio','com'].join('.') + '/1/tlm/get_telemetry';
  const API_KEY = '32b2162f-9599-4647-8139-66e9f9528370';
  window.ZOE_SHARED = Object.assign(window.ZOE_SHARED || {}, {
    setAbrpToken: () => {
      const cur = localStorage.getItem(KEY_T) || '';
      const nv = prompt('Colle ton User Token ABRP (Paramètres > Connexion données en direct) :', cur);
      if (nv && nv.trim()) { const m = nv.match(/token=([^&\s]+)/i); const clean = m ? m[1] : nv.trim(); localStorage.setItem(KEY_T, clean); window.ZOE_SHARED.pullAbrpApi(true); }
    },
    pullAbrpApi: async (notify) => {
      const tok = localStorage.getItem(KEY_T);
      if (!tok) { if (notify) window.ZOE_SHARED.setAbrpToken(); return; }
      try {
        const res = await fetch(`${API_URL}?api_key=${API_KEY}&token=${encodeURIComponent(tok)}`);
        const js = await res.json();
        const tlm = js?.result?.telemetry || js?.result?.tlm || js?.result;
        if (!tlm || typeof tlm.soc === 'undefined') { if (notify && confirm('Réponse ABRP sans SOC (voiture en veille ou token invalide).\nRéponse brute : ' + JSON.stringify(js).slice(0,120) + '\n\nModifier le token maintenant ?')) window.ZOE_SHARED.setAbrpToken(); return; }
        const soc = Math.round(tlm.soc);
        const soh = tlm.soh ? Math.round(tlm.soh) : (Number(localStorage.getItem('zpp_soh')) || 81);
        const km  = tlm.odometer ? Math.round(tlm.odometer) : (Number(localStorage.getItem('zpp_km')) || 162259);
        const wh  = tlm.consumption ? Math.round(tlm.consumption) : (Number(localStorage.getItem('zpp_wh')) || 215);
        localStorage.setItem('zpp_soc', String(soc));
        localStorage.setItem('zpp_soh', String(soh));
        localStorage.setItem('zpp_km',  String(km));
        localStorage.setItem('zpp_wh',  String(wh));
        const st = document.getElementById('zoe-nav-st');
        if (st) st.textContent = `🔋 ${soc}% · SOH ${soh}% · ${km.toLocaleString('fr-FR')} km (ABRP)`;
        const sIn = document.getElementById('soc'); if (sIn) { sIn.value = soc; if (typeof updSoc === 'function') updSoc(soc); }
        const wIn = document.getElementById('wh');  if (wIn && tlm.consumption) { wIn.value = wh; if (typeof calc === 'function') calc(); }
        if (notify) alert(`✅ Sync ABRP réussie : ${soc}% · SOH ${soh}% · ${km} km`);
      } catch (e) { if (notify) alert('Erreur réseau ABRP API : ' + e.message); }
    }
  });
  window.addEventListener('load', () => {
    const nav = document.getElementById('zoe-global-nav');
    if (nav && !document.getElementById('btn-abrp-api')) {
      const sy = document.getElementById('btn-zoe-sync');
      if (sy) sy.insertAdjacentHTML('afterend', '<button id="btn-abrp-api" onclick="ZOE_SHARED.pullAbrpApi(true)" oncontextmenu="ZOE_SHARED.setAbrpToken();return false;" style="background:#334155;color:#e2e8f0;border:1px solid #475569">📡 ABRP Live</button>');
    }
    window.ZOE_SHARED.pullAbrpApi(false);
    setInterval(() => window.ZOE_SHARED.pullAbrpApi(false), 300000);
  });
})();

/* ZOE_ABRP_API_END */
