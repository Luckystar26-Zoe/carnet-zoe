(function(){
  const norm = document.getElementById('zoe-layout-norm') || document.createElement('style');
  norm.id = 'zoe-layout-norm';
  norm.textContent = 'html,body{background:#0f172a!important;color:#f8fafc!important;font-family:-apple-system,BlinkMacSystemFont,sans-serif!important;overflow-x:hidden!important}body{max-width:960px!important;width:100%!important;margin:0 auto!important;padding:12px!important;box-sizing:border-box!important}#zoe-global-nav{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:6px!important;padding:8px!important;margin:0 0 10px 0!important;background:#1e293b!important;border:1px solid #334155!important;border-radius:10px!important;width:100%!important;box-sizing:border-box!important}#zoe-global-nav button,#zoe-global-nav a{height:32px!important;padding:0 10px!important;border-radius:7px!important;font-size:12px!important;font-weight:700!important;display:inline-flex!important;align-items:center!important;gap:5px!important;text-decoration:none!important;cursor:pointer!important;border:1px solid transparent!important;box-sizing:border-box!important}#zoe-nav-st{margin-left:auto!important;font-size:12px!important;font-weight:700!important;color:#38bdf8!important}';
  if (!norm.parentNode) document.head.appendChild(norm);

  const isLocal = /^(localhost|127\.|192\.168\.)/.test(location.hostname);
  const urlCarnet = isLocal ? 'http://localhost:8888/carnet.html' : 'https://github.io';
  const urlPlanner = 'https://github.io';
  const urlMulti = isLocal ? 'http://localhost:8888/multitool.html' : 'https://github.io';

  const KEY_T = 'zoe_abrp_user_token';
  const API_URL = 'https://' + ['api','iternio','com'].join('.') + '/1/tlm/get_telemetry';
  const API_KEY = '32b2162f-9599-4647-8139-66e9f9528370';

  window.ZOE_SHARED = {
    hardReload: async () => {
      if ('caches' in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); }
      location.replace(location.pathname + '?v=' + Date.now());
    },
    captureFull: async () => {
      if (!window.html2canvas) {
        await new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'https://cloudflare.com'; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
      }
      const c = await html2canvas(document.body, { backgroundColor: '#0f172a', scale: 2, useCORS: true });
      c.toBlob(async blob => {
        try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); alert('📸 Capture pleine page copiée dans le presse-papiers !'); }
        catch (_) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'capture_zoe.png'; a.click(); }
      });
    },
    setAbrpToken: () => {
      const cur = localStorage.getItem(KEY_T) || '';
      const isOk = localStorage.getItem('zoe_abrp_valid') === '1';
      if (cur && isOk && !confirm('⚠️ Ton User Token ABRP actuel est ACTIF (🟢).\n\nLe remplacer par un nouveau jeton ?')) return;
      const nv = prompt('Colle le User Token ABRP (ou URL Lien générique) :', cur);
      if (nv && nv.trim()) {
        const m = nv.match(/token=([^&\s]+)/i);
        localStorage.setItem(KEY_T, m ? m[1] : nv.trim());
        window.ZOE_SHARED.pullAbrpApi(true);
      }
    },
    pullAbrpApi: async (notify) => {
      const tok = localStorage.getItem(KEY_T);
      if (!tok) { if (notify) window.ZOE_SHARED.setAbrpToken(); return; }
      try {
        const res = await fetch(`${API_URL}?api_key=${API_KEY}&token=${encodeURIComponent(tok)}`);
        const js = await res.json();
        const tlm = js?.result?.telemetry || js?.result?.tlm || js?.result;
        if (!tlm || typeof tlm.soc === 'undefined') {
          localStorage.setItem('zoe_abrp_valid', '0');
          if (notify && confirm('Aucune télémétrie ABRP reçue. Modifier le token maintenant ?')) window.ZOE_SHARED.setAbrpToken();
          return;
        }
        const soc = Math.round(tlm.soc);
        localStorage.setItem('zpp_soh', '81');
        const km = tlm.odometer ? Math.round(tlm.odometer) : (Number(localStorage.getItem('zpp_km')) || 162259);
        const wh = tlm.consumption ? Math.round(tlm.consumption) : (Number(localStorage.getItem('zpp_wh')) || 215);
        const rawP = Number(tlm.power || tlm.charging_power || tlm.kw || 0);
        let pwr = Math.abs(rawP);
        const prevSoc = Number(localStorage.getItem('zpp_prev_soc') || 0), prevTs = Number(localStorage.getItem('zpp_prev_ts') || 0);
        if (pwr < 0.2 && prevSoc > 0 && soc > prevSoc && prevTs > 0) {
          const hrs = (Date.now() - prevTs) / 3600000;
          if (hrs > 0.01 && hrs < 4) pwr = ((soc - prevSoc) / 100 * 33.2) / hrs;
        }
        if (soc !== prevSoc) { localStorage.setItem('zpp_prev_soc', String(soc)); localStorage.setItem('zpp_prev_ts', String(Date.now())); }
        const isChg = (tlm.is_charging === 1 || tlm.is_charging === true || rawP < -0.2 || pwr > 0.3);
        const chgTag = isChg && pwr > 0.2 ? ` (⚡ +${pwr.toFixed(1).replace('.', ',')} kW)` : (isChg ? ' (⚡ En charge)' : '');
        localStorage.setItem('zpp_soc', String(soc));
        localStorage.setItem('zpp_km', String(km));
        localStorage.setItem('zpp_wh', String(wh));
        localStorage.setItem('zpp_chg_tag', chgTag);
        localStorage.setItem('zoe_abrp_valid', '1');
        const st = document.getElementById('zoe-nav-st');
        if (st) st.textContent = `🔋 ${soc}%${chgTag} · SOH 81% · ${km.toLocaleString('fr-FR')} km (ABRP)`;
        const sIn = document.getElementById('soc'); if (sIn) { sIn.value = soc; if (typeof updSoc === 'function') updSoc(soc); }
        const wIn = document.getElementById('wh'); if (wIn && tlm.consumption) { wIn.value = wh; if (typeof calc === 'function') calc(); }
        if (notify) alert(`✅ Sync ABRP réussie : ${soc}%${chgTag} · SOH 81% · ${km} km`);
      } catch (e) { if (notify) alert('Erreur réseau ABRP API : ' + e.message); }
    }
  };

  const mount = () => {
    if (!document.body || document.getElementById('zoe-global-nav')) return;
    const soc = localStorage.getItem('zpp_soc') || '27';
    const km = Number(localStorage.getItem('zpp_km') || 162259).toLocaleString('fr-FR');
    const chg = localStorage.getItem('zpp_chg_tag') || '';
    const nav = document.createElement('div');
    nav.id = 'zoe-global-nav';
    nav.innerHTML = `
      <button onclick="ZOE_SHARED.hardReload()" style="background:#334155;color:#e2e8f0;border-color:#475569">🔄 Actualiser</button>
      <a href="${urlCarnet}" style="background:#059669;color:#fff">📒 Carnet Zoé</a>
      <a href="${urlPlanner}" style="background:#0284c7;color:#fff">🚀 ZOE Planner Pro</a>
      <a href="${urlMulti}" style="background:#d97706;color:#fff">⚡ Tout-en-Un</a>
      <button onclick="ZOE_SHARED.captureFull()" style="background:#334155;color:#e2e8f0;border-color:#475569">📸 Capture</button>
      <button id="btn-abrp-api" onclick="ZOE_SHARED.pullAbrpApi(true)" style="background:#334155;color:#e2e8f0;border-color:#475569">🟢 ABRP Live</button>
      <button id="btn-abrp-tok" onclick="ZOE_SHARED.setAbrpToken()" style="background:#334155;color:#e2e8f0;border-color:#475569">🔑 Token ✓</button>
      <span id="zoe-nav-st">🔋 ${soc}%${chg} · SOH 81% · ${km} km</span>`;
    document.body.insertBefore(nav, document.body.firstChild);
    window.ZOE_SHARED.pullAbrpApi(false);
    setInterval(() => window.ZOE_SHARED.pullAbrpApi(false), 60000);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
