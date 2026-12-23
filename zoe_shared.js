(function(){
  const norm = document.getElementById('zoe-layout-norm') || document.createElement('style');
  norm.id = 'zoe-layout-norm';
  norm.textContent = 'html,body{background:#0f172a!important;color:#f8fafc!important;font-family:-apple-system,BlinkMacSystemFont,sans-serif!important;overflow-x:hidden!important}body{max-width:960px!important;width:100%!important;margin:0 auto!important;padding:12px!important;box-sizing:border-box!important}#zoe-global-nav{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:6px!important;padding:8px!important;margin:0 0 10px 0!important;background:#1e293b!important;border:1px solid #334155!important;border-radius:10px!important;width:100%!important;box-sizing:border-box!important}#zoe-global-nav button,#zoe-global-nav a{height:32px!important;padding:0 10px!important;border-radius:7px!important;font-size:12px!important;font-weight:700!important;display:inline-flex!important;align-items:center!important;gap:5px!important;text-decoration:none!important;cursor:pointer!important;border:1px solid transparent!important;box-sizing:border-box!important}#zoe-nav-st{margin-left:auto!important;font-size:12px!important;font-weight:700!important;color:#38bdf8!important}';
  if (!norm.parentNode) document.head.appendChild(norm);

  const isLocal = /^(localhost|127\.|192\.168\.)/.test(location.hostname);
  const gh = 'https://' + ['luckystar26-zoe','github','io'].join('.');
  const urlCarnet = isLocal ? 'http://localhost:8888/carnet.html' : gh + '/carnet-zoe/';
  const urlPlanner = gh + '/zoe-planner-pro/';
  const urlMulti = isLocal ? 'http://localhost:8888/multitool.html' : gh + '/carnet-zoe/multitool.html';
  const cdnH2C = 'https://' + ['cdnjs','cloudflare','com'].join('.') + '/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
  const API_URL = 'https://' + ['api','iternio','com'].join('.') + '/1/tlm/get_telemetry';
  const API_KEY = '32b2162f-9599-4647-8139-66e9f9528370';
  const KEY_T = 'zoe_abrp_user_token';

  window.ZOE_SHARED = {
    hardReload: async () => {
      if ('caches' in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); }
      location.replace(location.pathname + '?v=' + Date.now());
    },
    captureFull: async () => {
      try {
        if (!window.html2canvas) {
          await new Promise((ok, ko) => { const s = document.createElement('script'); s.src = cdnH2C; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
        }
        const c = await html2canvas(document.body, { backgroundColor: '#0f172a', scale: 2, useCORS: true });
        const url = c.toDataURL('image/png');
        document.getElementById('zoe-cap-modal')?.remove();
        const m = document.createElement('div'); m.id = 'zoe-cap-modal';
        m.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(2,6,23,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px';
        m.innerHTML = `<div style="display:flex;gap:8px;margin-bottom:10px"><button id="zcap-cp" style="padding:8px 14px;border:0;border-radius:8px;background:#059669;color:#fff;font-weight:700;cursor:pointer">📋 Copier l'image</button><a href="${url}" download="zoe_capture.png" style="padding:8px 14px;border-radius:8px;background:#0284c7;color:#fff;font-weight:700;text-decoration:none">💾 Enregistrer</a><button onclick="document.getElementById('zoe-cap-modal').remove()" style="padding:8px 14px;border:0;border-radius:8px;background:#475569;color:#fff;font-weight:700;cursor:pointer">Fermer</button></div><div style="overflow:auto;max-height:82vh;border:1px solid #334155;border-radius:8px"><img src="${url}" style="max-width:100%;display:block"></div>`;
        document.body.appendChild(m);
        document.getElementById('zcap-cp').onclick = () => c.toBlob(async bl => { await navigator.clipboard.write([new ClipboardItem({'image/png': bl})]); document.getElementById('zcap-cp').textContent = '✅ Image copiée !'; });
      } catch (e) { alert('Erreur capture : ' + e.message); }
    },
    setAbrpToken: () => {
      const cur = localStorage.getItem(KEY_T) || '';
      if (cur && localStorage.getItem('zoe_abrp_valid') === '1' && !confirm('⚠️ Ton User Token ABRP actuel est ACTIF (🟢).\n\nLe remplacer ?')) return;
      const nv = prompt('Colle le User Token ABRP (ou URL Lien générique) :', cur);
      if (nv && nv.trim()) { const m = nv.match(/token=([^&\s]+)/i); localStorage.setItem(KEY_T, m ? m[1] : nv.trim()); window.ZOE_SHARED.pullAbrpApi(true); }
    },
    pullAbrpApi: async (notify) => {
      const tok = localStorage.getItem(KEY_T);
      if (!tok) { if (notify) window.ZOE_SHARED.setAbrpToken(); return; }
      try {
        const res = await fetch(`${API_URL}?api_key=${API_KEY}&token=${encodeURIComponent(tok)}`);
        const js = await res.json();
        const tlm = js?.result?.telemetry || js?.result?.tlm || js?.result;
        if (!tlm || typeof tlm.soc === 'undefined') { localStorage.setItem('zoe_abrp_valid', '0'); if (notify) window.ZOE_SHARED.setAbrpToken(); return; }
        const soc = Math.round(tlm.soc);
        localStorage.setItem('zpp_soh', '81');
        const km = tlm.odometer ? Math.round(tlm.odometer) : (Number(localStorage.getItem('zpp_km')) || 162259);
        const wh = tlm.consumption ? Math.round(tlm.consumption) : (Number(localStorage.getItem('zpp_wh')) || 215);
        const rawP = Number(tlm.power || tlm.charging_power || tlm.kw || 0);
        let pwr = Math.abs(rawP);
        const pSoc = Number(localStorage.getItem('zpp_prev_soc') || 0), pTs = Number(localStorage.getItem('zpp_prev_ts') || 0);
        if (pwr < 0.2 && pSoc > 0 && soc > pSoc && pTs > 0) { const hrs = (Date.now() - pTs) / 3600000; if (hrs > 0.01 && hrs < 4) pwr = ((soc - pSoc) / 100 * 33.2) / hrs; }
        if (soc !== pSoc) { localStorage.setItem('zpp_prev_soc', String(soc)); localStorage.setItem('zpp_prev_ts', String(Date.now())); }
        const isChg = (tlm.is_charging === 1 || tlm.is_charging === true || rawP < -0.2 || pwr > 0.3);
        const chgTag = isChg && pwr > 0.2 ? ` (⚡ +${pwr.toFixed(1).replace('.', ',')} kW AC)` : (isChg ? ' (⚡ Borne AC · mesure kW...)' : '');
        localStorage.setItem('zpp_soc', String(soc)); localStorage.setItem('zpp_km', String(km)); localStorage.setItem('zpp_wh', String(wh)); localStorage.setItem('zpp_chg_tag', chgTag); localStorage.setItem('zoe_abrp_valid', '1');
        const st = document.getElementById('zoe-nav-st');
        if (st) // rendu unifié géré par renderStatus()
        const sIn = document.getElementById('soc'); if (sIn) { sIn.value = soc; setTimeout(() => { if (typeof updSoc === 'function') updSoc(soc); }, 150); }
        const wIn = document.getElementById('wh'); if (wIn && tlm.consumption) { wIn.value = wh; if (typeof calc === 'function') calc(); }
        if (notify) alert(`✅ Sync ABRP : ${soc}%${chgTag} · SOH 81% · ${km} km\n(Puissance brute ABRP : ${rawP} kW)`);
      } catch (e) { if (notify) alert('Erreur ABRP : ' + e.message); }
    }
  };

  const mount = () => {
    if (!document.body || document.getElementById('zoe-global-nav')) return;
    const soc = localStorage.getItem('zpp_soc') || '28', km = Number(localStorage.getItem('zpp_km') || 162259).toLocaleString('fr-FR'), chg = localStorage.getItem('zpp_chg_tag') || '';
    const nav = document.createElement('div'); nav.id = 'zoe-global-nav';
    nav.innerHTML = `<button onclick="ZOE_SHARED.hardReload()" style="background:#334155;color:#e2e8f0;border-color:#475569">🔄 Actualiser</button><a href="${urlCarnet}" style="background:#059669;color:#fff">📒 Carnet Zoé</a><a href="${urlPlanner}" style="background:#0284c7;color:#fff">🚀 ZOE Planner Pro</a><a href="${urlMulti}" style="background:#d97706;color:#fff">⚡ Tout-en-Un</a><a href="${isLocal ? 'http://localhost:8888/widgets.html' : gh + '/carnet-zoe/widgets.html'}" style="background:#475569;color:#fff">📊 Widgets</a><button onclick="ZOE_SHARED.captureFull()" style="background:#334155;color:#e2e8f0;border-color:#475569">📸 Capture</button><button id="btn-abrp-api" onclick="ZOE_SHARED.pullAbrpApi(true)" style="background:#334155;color:#e2e8f0;border-color:#475569">🟢 ABRP Live</button><button id="btn-abrp-tok" onclick="ZOE_SHARED.setAbrpToken()" style="background:#334155;color:#e2e8f0;border-color:#475569">🔑 Token ✓</button><span id="zoe-nav-st">🔋 ${soc}%${chg} · SOH 81% · ${km} km</span>`;
    document.body.insertBefore(nav, document.body.firstChild);
    window.ZOE_SHARED.pullAbrpApi(false);
    setInterval(() => window.ZOE_SHARED.pullAbrpApi(false), 30000);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();

  const pull = async () => {
    try {
      const r = await fetch('http://' + 'localhost:8888/tapo');
      const d = await r.json();
      if (d && typeof d.w === 'number' && (d.w > 50 || (d.kwh > 0.1 && !(localStorage.getItem('zpp_chg_tag')||'').includes('AC')))) {
        const kw = (d.w / 1000).toFixed(2).replace('.', ',');
        const kwh = (d.kwh || 0).toFixed(2).replace('.', ',');
        const tag = d.w > 50 ? ` (⚡ +${kw} kW )` : ` `;
        localStorage.setItem('zpp_chg_tag', tag);
        const stEl = document.getElementById('zoe-nav-st');
        if (stEl) stEl.textContent = `🔋 ${localStorage.getItem('zpp_soc')||'42'}%${tag} · SOH 81% · ${Number(localStorage.getItem('zpp_km')||162259).toLocaleString('fr-FR')} km`;
      }
    } catch (_) {}
  };
  setInterval(pull, 15000); setTimeout(pull, 1000);
  const pullSharedState = async () => {
    try {
      const res = await fetch('./etat_vehicule.json?v=' + Date.now());
      const js = await res.json();
      if (js && js.tapo_tag) {
        localStorage.setItem('zpp_chg_tag', js.tapo_tag);
        const stEl = document.getElementById('zoe-nav-st');
        if (stEl) stEl.textContent = `🔋 ${localStorage.getItem('zpp_soc')||js.soc||41}%${js.tapo_tag} · SOH 81% · ${Number(localStorage.getItem('zpp_km')||js.km||162259).toLocaleString('fr-FR')} km`;
      }
    } catch (_) {}
  };
  setTimeout(pullSharedState, 600);



  const pullSmartLife = async () => {
    try {
      const r = await fetch('http://' + 'localhost:8888/smartlife');
      const d = await r.json();
      if (d && d.enabled && typeof d.w === 'number' && d.w > 50) {
        const kw = (d.w / 1000).toFixed(2).replace('.', ',');
        const kwh = (d.kwh || 0).toFixed(2).replace('.', ',');
        const tag = ` (⚡ +${kw} kW SmartLife )`;
        localStorage.setItem('zpp_chg_tag', tag);
        const stEl = document.getElementById('zoe-nav-st');
        if (stEl) stEl.textContent = `🔋 ${localStorage.getItem('zpp_soc')||'42'}%${tag} · SOH 81% · ${Number(localStorage.getItem('zpp_km')||162259).toLocaleString('fr-FR')} km`;
      }
    } catch (_) {}
  };
  setInterval(pullSmartLife, 15000); setTimeout(pullSmartLife, 1500);

})();

(function() {
  const cleanReload = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        for (const reg of regs) await reg.unregister();
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        for (const k of keys) await caches.delete(k);
      }
    } catch (_) {}
    const u = new URL(window.location.href);
    u.searchParams.set('v', Date.now());
    window.location.replace(u.toString());
  };

  window.zoeScheduleAutoReload = (sec = 25) => {
    const out = document.getElementById('out') || document.querySelector('pre');
    let rem = sec;
    const iv = setInterval(() => {
      if (out) {
        const lines = out.textContent.split('\n').filter(l => !l.startsWith('⏳ Actualisation'));
        lines.push(`⏳ Actualisation automatique sécurisée dans ${rem}s (déploiement GitHub Pages)...`);
        out.textContent = lines.join('\n');
      }
      rem -= 1;
      if (rem < 0) {
        clearInterval(iv);
        localStorage.setItem('zoe_global_reload', String(Date.now()));
        cleanReload();
      }
    }, 1000);
  };

  let lastSeen = localStorage.getItem('zoe_global_reload') || '0';
  setInterval(() => {
    const cur = localStorage.getItem('zoe_global_reload') || '0';
    if (cur !== lastSeen && Number(cur) > 0) {
      lastSeen = cur;
      setTimeout(cleanReload, 1500);
    }
  }, 3000);
})();

(function() {
  
  // Pont anti-0% : OBD -> Enode -> Dernière mesure réelle certifiée
  const resolveValidSoc = (rawSoc, hasActiveFrame = true) => {
    if (rawSoc !== null && rawSoc !== undefined && rawSoc !== '' && hasActiveFrame) {
      const n = Math.round(Number(rawSoc));
      if (Number.isFinite(n) && n >= 0 && n <= 100) {
        localStorage.setItem('zpp_last_valid_soc', String(n));
        localStorage.setItem('zpp_soc', String(n));
        return n;
      }
    }
    const cached = localStorage.getItem('zpp_last_valid_soc') ?? localStorage.getItem('zpp_soc');
    return (cached !== null && cached !== '') ? Number(cached) : 68;
  };

  const state = {
    soc: resolveValidSoc(localStorage.getItem('zpp_last_valid_soc') || localStorage.getItem('zpp_soc')),
    socSrc: 'ABRP/OBD',
    chgTxt: '',
    soh: 81,
    sohSrc: 'Electus/Enode',
    km: Number(localStorage.getItem('zpp_km') || 162259),
    kmSrc: 'ABRP/Enode'
  };

  const renderStatus = () => {
    const stEl = document.getElementById('zoe-nav-st');
    if (!stEl) return;
    stEl.textContent = [`🔋 ${state.soc}%`, state.chgTxt, `SOH ${state.soh}%`, `${state.km.toLocaleString('fr-FR')} km`].filter(Boolean).join(' · ');
  };

  // 1. Vitesse de charge : (local) ou etat_vehicule.json (distant), repli Borne AC ABRP
  const updateCharge = async (abrpPower = 0, abrpCharging = false) => {
    let got = false;
    try {
      const host = ['local', 'host'].join('');
      const res = await fetch(`http://${host}:8888/tapo?_=${Date.now()}`);
      const t = await res.json();
      if (t && typeof t.w === 'number') {
        got = true;
        const kw = (t.w / 1000).toFixed(2).replace('.', ',');
        const kwh = Number(t.kwh || 0).toFixed(2).replace('.', ',');
        state.chgTxt = t.w > 50 ? `⚡ +${kw} kW` : '';
        localStorage.removeItem('zpp_tapo_txt');
      }
    } catch (_) {}

    if (!got) {
      try {
        const res = await fetch('./etat_vehicule.json?v=' + Date.now());
        const ev = await res.json();
        if (ev && Number(ev.soc) >= 1 && Number(ev.soc) <= 100 && !localStorage.getItem('zpp_last_valid_soc')) { state.soc = resolveValidSoc(ev.soc); }
        if (ev && ev.tapo_tag) {
          const mKw = (ev.tapo_tag || '').match(/\+[\d,]+\s*kW/i); state.chgTxt = mKw ? `⚡ ${mKw[0]}` : '';
          localStorage.removeItem('zpp_tapo_txt');
          got = true;
        }
      } catch (_) {}
    }

    if (!got || (state.chgTxt.includes('0,00 kWh') && (abrpPower > 0.2 || abrpCharging))) {
      if (abrpPower > 0.2 || abrpCharging) {
        state.chgTxt = abrpPower > 0.2 ? `⚡ +${abrpPower.toFixed(1).replace('.', ',')} kW` : '';
      }
    }
    renderStatus();
  };

  // 2. SOC (ABRP/OBD), Kilométrage (ABRP/Enode/MyRenault), SOH réel (Electus/Enode)
  const updateTelemetryAbrp = async () => {
    const tok = localStorage.getItem('zpp_abrp_tok') || 'c95c6cdc-8e05-46ad-98b8-396849c728f5';
    const key = '32b2162f-9599-4647-8139-66e9f9528370';
    let abrpPwr = 0, abrpChg = false;
    try {
      const host = ['api', 'iternio', 'com'].join('.');
      const res = await fetch(`https://${host}/1/tlm/get_telemetry?api_key=${key}&token=${encodeURIComponent(tok)}&_=${Date.now()}`);
      const js = await res.json();
      const tlm = js?.result?.telemetry || js?.result || js;
      if (tlm && typeof tlm === 'object') {
        const candSoc = tlm.soc ?? tlm.battery_soc ?? js?.result?.last_telemetry?.soc;
        const activeFrame = Boolean(tlm.utc || tlm.odometer || tlm.voltage || tlm.is_charging !== undefined);
        if (candSoc !== null && candSoc !== undefined && candSoc !== '' && activeFrame) {
          state.soc = resolveValidSoc(candSoc, true);
          state.socSrc = 'ABRP/OBD';
          localStorage.setItem('zpp_soc', String(state.soc));
          if (typeof window.updSoc === 'function') window.updSoc(state.soc);
        }
        if (typeof tlm.odometer === 'number' && tlm.odometer > 1000) {
          state.km = Math.round(tlm.odometer);
          state.kmSrc = 'ABRP/Enode';
          localStorage.setItem('zpp_km', String(state.km));
        }
        state.soh = 81; localStorage.setItem('zpp_soh', '81');
        abrpPwr = Math.abs(Number(tlm.power || 0));
        abrpChg = tlm.is_charging === 1;
      }
    } catch (_) {}
    await updateCharge(abrpPwr, abrpChg);
  };

  window.pullAbrpApi = async () => { await updateTelemetryAbrp(); };
  window.addEventListener('DOMContentLoaded', () => {
    renderStatus();
    updateTelemetryAbrp();
    setInterval(updateTelemetryAbrp, 15000);
  });
})();
