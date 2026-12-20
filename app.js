(function(){
  let curF = 'all';
  const LOGOS = [
    [/Plug Inn Fast Charge|Plug Inn/gi, 'logos/pluginn.png?v=1797793682', 'Plug Inn Fast Charge'],
    [/Atlante/gi, 'logos/atlante.png', 'Atlante'],
    [/Sowatt Solutions|Sowatt/gi, 'logos/sowatt.png', 'Sowatt Solutions'],
    [/Powerdot/gi, 'logos/powerdot.png', 'Powerdot'],
    [/\bLidl\b/gi, 'logos/lidl.png', 'Lidl'],
    [/Allego/gi, 'logos/allego.png', 'Allego'],
    [/Ionity/gi, 'logos/ionity.png', 'Ionity'],
    [/Supercharger Tesla|Tesla Supercharger|Tesla/gi, 'logos/tesla.png', 'Tesla']
  ];
  const logoize = s => {
    let h = String(s || '');
    LOGOS.forEach(([rx, src, alt]) => {
      const shortName = alt.replace(' Fast Charge','').replace(' Solutions','');
      h = h.replace(rx, `<span style="display:inline-flex;align-items:center;gap:5px;background:#ffffff;color:#0f172a;padding:2px 7px 2px 4px;border-radius:6px;border:1px solid #94a3b8;font-weight:800;font-size:12px;vertical-align:middle;margin:1px 4px;box-shadow:0 1px 3px rgba(0,0,0,.4)"><img src="${src}" alt="${alt}" style="width:22px;height:22px;object-fit:contain">${shortName}</span>`);
    });
    return h;
  };

  // 1. Theme Auto Jour/Nuit
  window.applyAutoTheme = function(mode) {
    const m = mode || localStorage.getItem('zoe_theme') || 'auto';
    localStorage.setItem('zoe_theme', m);
    const h = new Date().getHours();
    const isNight = (h >= 19 || h < 7) || window.matchMedia('(prefers-color-scheme: dark)').matches;
    const useDark = (m === 'dark' || (m === 'auto' && isNight));
    document.documentElement.classList.toggle('dark', useDark);
    document.documentElement.style.colorScheme = useDark ? 'dark' : 'light';
    if (!useDark) {
      document.documentElement.style.setProperty('--bg', '#f8fafc');
      document.documentElement.style.setProperty('--card', '#ffffff');
      document.documentElement.style.setProperty('--txt', '#0f172a');
      document.documentElement.style.setProperty('--sub', '#475569');
      document.documentElement.style.setProperty('--bdr', '#cbd5e1');
    } else {
      ['--bg','--card','--txt','--sub','--bdr'].forEach(v => document.documentElement.style.removeProperty(v));
    }
    document.querySelectorAll('header button').forEach(btn => {
      const k = btn.textContent.trim().toLowerCase();
      btn.classList.toggle('act', (k==='auto'&&m==='auto')||(k==='clair'&&m==='light')||(k==='sombre'&&m==='dark'));
    });
  };
  document.querySelectorAll('header button').forEach(btn => {
    const tx = btn.textContent.trim().toLowerCase();
    if (tx === 'auto') btn.onclick = () => window.applyAutoTheme('auto');
    if (tx === 'clair') btn.onclick = () => window.applyAutoTheme('light');
    if (tx === 'sombre') btn.onclick = () => window.applyAutoTheme('dark');
  });
  window.theme = window.applyAutoTheme;
  window.applyAutoTheme();

  // 2. Onglet Itineraires Aller / Retour (source unique : D.trips)
  window.renderTrips = function(sel) {
    const vTrips = document.getElementById('v-trips');
    if (!vTrips || !Array.isArray(D.trips)) return;
    const f = (sel === undefined || sel === '' || sel === 'all') ? 'all' : +sel;
    const getLbl = (tr, i) => Array.isArray(tr) ? (tr[0]||('Trajet '+(i+1))) : (tr.n||tr.name||tr.t||('Trajet '+(i+1)));
    const getSts = tr => Array.isArray(tr) ? (tr.find(x=>Array.isArray(x))||[]) : (tr[Object.keys(tr).find(x=>Array.isArray(tr[x]))]||[]);
    const bar = `<div class="card"><select id="f-trip" style="width:100%;font-weight:600" onchange="window.renderTrips(this.value)"><option value="all" ${f==='all'?'selected':''}>📋 Tous les itinéraires (${D.trips.length})</option>` +
      D.trips.map((tr,i)=>`<option value="${i}" ${f===i?'selected':''}>${getLbl(tr,i)}</option>`).join('') + `</select></div>`;
    const list = f === 'all' ? D.trips.map((tr,i)=>({tr,i})) : [{tr:D.trips[f],i:f}];
    vTrips.innerHTML = bar + list.map(({tr,i}) => {
      const rows = getSts(tr).map(st => {
        const km = Array.isArray(st) ? (st[0]||'') : (st.k||st.km||'');
        const nm = Array.isArray(st) ? (st[4]||st[1]||'') : (st.n||st.name||'');
        const bgs = Array.isArray(st) ? (st[2]||[]) : (st.bg||[]);
        return `<div class="row"><div><b>${km}</b> — ${logoize(nm)}</div><div style="white-space:nowrap">${(Array.isArray(bgs)?bgs:[]).map(bg=>`<span class="bg ${bg==='WC'?'wc':''}">${bg}</span>`).join('')}</div></div>`;
      }).join('');
      return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-bottom:8px;border-bottom:1px solid var(--bdr);margin-bottom:4px"><strong style="font-size:15px">${logoize(getLbl(tr,i))}</strong><button type="button" style="font-size:12px;font-weight:600;color:var(--acc)" onclick="tab('calc');const s=document.getElementById('sel-trip');if(s){s.value='${i}';s.onchange();}">⚡ Simuler</button></div>${rows}</div>`;
    }).join('');
  };

  // 3. Onglet Recapitulatif (filtres + liens ABRP/Plans)
  const qIn = document.getElementById('q');
  if (qIn && !document.getElementById('pro-filters')) {
    const fb = document.createElement('div'); fb.id = 'pro-filters'; fb.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;';
    [['all','Tous'],['t2s','⚡ Bornes AC 22kW'],['wc','♿ WC PMR 24/24'],['mag','🛋️ Lounge / Mag']].forEach(([k,l]) => {
      const b = document.createElement('button'); b.type='button'; b.textContent=l; b.className=(k==='all'?'act':''); b.style.fontSize='12px';
      b.onclick = () => { curF=k; fb.querySelectorAll('button').forEach(x=>x.classList.toggle('act',x===b)); window.rRecap(); };
      fb.appendChild(b);
    });
    qIn.parentNode.appendChild(fb);
  }
  window.rRecap = function() {
    const q = (document.getElementById('q')?.value || '').toLowerCase();
    const list = (D.recap || []).filter(r => {
      if (!Array.isArray(r) || r.length < 6) return false;
      const bgs = (r[2] || []).map(x => String(x).toUpperCase());
      if (curF === 't2s' && !bgs.includes('T2S')) return false;
      if (curF === 'wc' && !bgs.includes('WC')) return false;
      if (curF === 'mag' && !bgs.includes('MAG') && !bgs.includes('LOUNGE')) return false;
      return !q || JSON.stringify(r).toLowerCase().includes(q);
    });
    document.getElementById('l-recap').innerHTML = `<div class="card"><strong>Points certifiés (${list.length})</strong>` +
      list.map(r => {
        const m = String(r[5]||'').match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
        const nav = m ? `<div style="display:flex;gap:4px;margin-top:4px"><a href="${"https://" + "abetterrouteplanner." + "com/?lat=" + m[1] + "&lon=" + m[2]}" target="_blank" style="font-size:11px;padding:2px 6px;border:1px solid var(--bdr);border-radius:5px;text-decoration:none;color:var(--acc);font-weight:600">⚡ ABRP</a><a href="${"https://" + "maps.apple." + "com/?daddr=" + m[1] + "," + m[2] + "&dirflg=d"}" target="_blank" style="font-size:11px;padding:2px 6px;border:1px solid var(--bdr);border-radius:5px;text-decoration:none;color:var(--txt)">🍎 Plans</a></div>` : '';
        return `<div class="row"><div><b>${r[0]}</b> — ${logoize(r[4])}<br><small style="color:var(--sub)">${r[1]} • ${r[5]}</small>${nav}</div><div>${(r[2]||[]).map(bg=>`<span class="bg ${bg==='WC'?'wc':''}">${bg}</span>`).join('')}</div></div>`;
      }).join('') + `</div>`;
  };

  // 4. Onglet Regles & Tarifs (avec expiration auto promo 04/01/2027)
  const vr = document.getElementById('v-rules');
  if (vr) {
    const promoOk = new Date() < new Date('2027-01-04T00:00:00');
    vr.innerHTML = `
      <div class="card" style="border-left:4px solid var(--acc)"><div class="ctitle">🚗 Contraintes Véhicule &amp; Itinéraires</div>
        <div>• <b>Zoé ZE40 (41 kWh) :</b> SOH 81 % (33,2 kWh utiles) • Plafond OBD <b>90 %</b> • Conso 187 Wh/km (sec) / 215 Wh/km (pluie).<br>
        • <b>Tracé :</b> <b>0 péage</b> (autoroutier &amp; urbain flux libre), <b>0 ZFE</b>, intervalles <b>≤ 80 km</b>, bornes AC 22 kW Type 2 à <b>&lt; 0,42 €/kWh</b>.<br>
        • <b>Contournement obligatoire :</b> <b>Vienne</b>, <b>Lyon et sa banlieue proche</b> (Décines-Charpieu, Villeurbanne, Solaize…), <b>Bourgoin-Jallieu</b>, <b>Givors</b>, <b>Grenoble</b>, <b>Saint-Étienne</b>, <b>Valence</b>, <b>Montélimar</b> (et <b>Châteauneuf-sur-Isère</b> / <b>Pont-de-l'Isère</b> aux heures de pointe : matin, midi, soir).<br>
        • <b>Exclusions sécurité &amp; voirie :</b> <b>0 zone 30</b>, <b>0 voie réservée</b>, <b>0 croisement difficile / intersection dangereuse</b>, <b>0 ralentisseur illégal</b>, <b>0 route en mauvais état / chemin de terre / voie non goudronnée</b>, <b>évitement maximal des voies submersibles</b> (pluie/crue) et tout danger urbain.</div></div>
      <div class="card" style="border-left:4px solid var(--ok)"><div class="ctitle">♿ Sanitaires WC PMR 24/24 (Règle Éliminatoire)</div>
        <div>• Gratuits, ouverts <b>24h/24 7j/7 toute l'année</b>, <b>hors gel permanent</b>, éclairés.<br>
        • <b>Place PMR à &lt; 80 m</b> de la porte (plain-pied), cuvette standard + point d'eau (<b>INTERDICTION ABSOLUE : 0 toilette sèche, 0 toilette turque</b> ; 0 WC chez Lidl/Aldi/Netto ; <b>interdiction d'accès à l'intérieur des hôtels</b> : 0 WC, 0 MAG — bornes sur parking extérieur autorisées).</div></div>
      <div class="card"><div class="ctitle">⚡ Tarifs AC 22 kW Validés (&lt; 0,42 €/kWh)</div>
        <div class="row"><span><b>Lidl</b> (Lidl Plus)</span><b>0,180 €/kWh</b></div>
        <div class="row"><span><b>Lidl</b> (Chargemap Boost)</span><b>0,291 €/kWh</b></div>
        <div class="row"><span><b>Sowatt Solutions</b> (Boost)</span><b>0,300 €/kWh</b></div>
        ${promoOk ? '<div class="row"><span><b>Plug Inn / Allego / Eoliberty</b> (Promo 03/01/2027)</span><b>0,316 €/kWh</b></div>' : ''}
        <div class="row"><span><b>Powerdot</b> (Boost + Abo)</span><b>0,336 €/kWh</b></div>
        <div class="row"><span><b>Super Partners Boost</b> (Atlante, Ionity, QoWatt…)</span><b>0,351 €/kWh</b></div></div>`;
  }

  window.renderTrips('all');
  window.rRecap();
})();

/* ZOE_RECAP_CAP */
(function(){
  let zAsc = true;
  const hav = (lat, lon) => {
    const R = 6371, r = x => x * Math.PI / 180;
    const dLat = r(lat - 45.2355), dLon = r(lon - 4.9655);
    const h = Math.sin(dLat/2)**2 + Math.cos(r(45.2355))*Math.cos(r(lat))*Math.sin(dLon/2)**2;
    return Math.round(2 * R * Math.asin(Math.sqrt(h)) * 1.28);
  };
  const numKm = (r) => parseInt(String(r[0] || '0').replace(/\D/g, ''), 10) || 0;
  window.zSetSort = (asc) => { zAsc = asc; window.rRecap(); };
  const origR = window.rRecap;
  window.rRecap = function() {
    if (!window._zMerged && typeof D !== 'undefined' && Array.isArray(D.recap)) {
      const seen = new Map();
      const add = (row, tag) => {
        if (!Array.isArray(row) || row.length < 6) return;
        let [km, tr, bgs, typ, lbl, gps] = [...row];
        lbl = String(lbl || '').replace(/Fin\s+Boucle\s+|\/\s*Oraison\s*\(\d+\s*km\)|boucle/gi, '').trim();
        if (!lbl || /domicile/i.test(lbl)) return;
        const m = String(gps || '').match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
        const dKm = numKm(row);
        if (dKm <= 0) return;
        const key = m ? `${parseFloat(m[1]).toFixed(4)},${parseFloat(m[2]).toFixed(4)}` : lbl.toLowerCase().slice(0, 28);
        if (!seen.has(key)) seen.set(key, [dKm + ' km', tr || tag, Array.isArray(bgs) ? bgs : [], typ || 'comm', lbl, gps || '']);
      };
      D.recap.forEach(x => add(x, 'Hors-T'));
      (D.trips || []).forEach((t, i) => (Array.isArray(t[3]) ? t[3] : []).forEach(s => add(s, 'T' + (i + 1))));
      let all = [...seen.values()];
      const cap = Math.max(...all.filter(x => /saint[- ]porchaire|gilou/i.test(x[4])).map(numKm), 0);
      if (cap > 0) all = all.filter(x => numKm(x) < cap || /saint[- ]porchaire|gilou/i.test(x[4]));
      D.recap = all; window._zMerged = true;
    }
    if (typeof D !== 'undefined' && Array.isArray(D.recap)) D.recap.sort((a, b) => zAsc ? numKm(a) - numKm(b) : numKm(b) - numKm(a));
    if (origR) origR();
    const box = document.getElementById('l-recap');
    if (box && !document.getElementById('z-sort-bar')) box.insertAdjacentHTML('afterbegin', `<div id="z-sort-bar" style="display:flex;gap:8px;margin-bottom:10px"><button class="${zAsc?'act':''}" onclick="zSetSort(true)">⬆️ Du moins au plus</button><button class="${!zAsc?'act':''}" onclick="zSetSort(false)">⬇️ Du plus au moins</button></div>`);
  };
  if (document.getElementById('l-recap')) window.rRecap();
})();

/* ZOE_FORCE_PURGE */
window.zForcePurgeReload = async function() {
  try {
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      for (const reg of regs) await reg.unregister();
    }
    if ('caches' in window) {
      const keys = await caches.keys();
      for (const k of keys) await caches.delete(k);
    }
  } catch (e) {}
  setTimeout(() => { location.reload(true); }, 1200);
};

/* ZOE_TAB_KEEP */
(function(){
  const keep = sessionStorage.getItem('z_keep_tab');
  if (keep && document.getElementById(keep)) { setTimeout(() => document.getElementById(keep).click(), 80); }
})();

/* ZOE_CHARGE_LOG */
(function(){
  const KEY = 'zoe_charges_v1';
  const is2027 = () => new Date() >= new Date('2027-01-04T00:00:00');
  window.zAddCharge = () => {
    const kwh = parseFloat(document.getElementById('zc-kwh')?.value || 0);
    const rate = parseFloat(document.getElementById('zc-op')?.value || 0);
    const lieu = (document.getElementById('zc-lieu')?.value || 'Borne AC 22 kW').trim();
    if (kwh <= 0) return;
    const arr = JSON.parse(localStorage.getItem(KEY) || '[]');
    arr.unshift({ id: Date.now(), d: new Date().toLocaleDateString('fr-FR'), lieu, kwh, rate, eur: +(kwh * rate).toFixed(2) });
    localStorage.setItem(KEY, JSON.stringify(arr));
    window.zRenderCharges();
  };
  window.zDelCharge = (id) => {
    localStorage.setItem(KEY, JSON.stringify(JSON.parse(localStorage.getItem(KEY) || '[]').filter(x => x.id !== id)));
    window.zRenderCharges();
  };
  window.zRenderCharges = () => {
    const sec = document.getElementById('v-rules'); if (!sec) return;
    let box = document.getElementById('z-charge-box');
    if (!box) { box = document.createElement('div'); box.id = 'z-charge-box'; box.className = 'card'; box.style.marginTop = '12px'; sec.appendChild(box); }
    const arr = JSON.parse(localStorage.getItem(KEY) || '[]');
    const totK = arr.reduce((s, x) => s + x.kwh, 0).toFixed(1), totE = arr.reduce((s, x) => s + x.eur, 0).toFixed(2);
    const opts = [['0.180','Lidl Plus (0,180 €)'],['0.291','Lidl Chargemap (0,291 €)'],['0.300','Sowatt (0,300 €)'],...(is2027()?[]:[['0.316','Promo Plug Inn/Allego (0,316 €)']]),['0.336','Powerdot (0,336 €)'],['0.351','Super Partners (0,351 €)']].map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('');
    box.innerHTML = `<strong>⚡ Suivi des recharges & coûts (${totK} kWh · ${totE} €)</strong><div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0"><select id="zc-op">${opts}</select><input id="zc-kwh" type="number" step="0.1" placeholder="kWh" style="width:76px"><input id="zc-lieu" placeholder="Lieu / Borne" style="flex:1;min-width:120px"><button class="act" onclick="zAddCharge()">➕ Ajouter</button></div>` +
      arr.map(x => `<div class="row" style="display:flex;justify-content:space-between;align-items:center;padding:5px 0;font-size:12px"><span><b>${x.d}</b> · ${x.lieu} (${x.kwh} kWh)</span><span><b>${x.eur.toFixed(2)} €</b> <button onclick="zDelCharge(${x.id})" style="padding:1px 6px;margin-left:4px">✕</button></span></div>`).join('');
  };
  setInterval(() => { if (!document.getElementById('z-charge-box')) window.zRenderCharges(); }, 500);
})();

/* ZOE_GDRIVE_SYNC */
(function(){
  const QKEY = 'zoe_gdrive_queue';
  window.zFlushGDrive = async () => {
    if (!navigator.onLine) return;
    const q = JSON.parse(localStorage.getItem(QKEY) || '[]');
    if (!q.length) return;
    const rest = [];
    for (const item of q) {
      try {
        const res = await fetch('/api/save-export', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(item) });
        if (!res.ok) rest.push(item);
      } catch (_) { rest.push(item); }
    }
    localStorage.setItem(QKEY, JSON.stringify(rest));
  };
  window.zAutoSaveDrive = async (name, content, mime='text/plain') => {
    const q = JSON.parse(localStorage.getItem(QKEY) || '[]');
    q.push({ name, content, ts: Date.now() });
    localStorage.setItem(QKEY, JSON.stringify(q.slice(-30)));
    await window.zFlushGDrive();
    const file = new File([content], name, { type: mime });
    if (/iPhone|iPad|iPod/i.test(navigator.userAgent) && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: name }); } catch (_) {}
    }
  };
  window.addEventListener('online', window.zFlushGDrive);
  setInterval(window.zFlushGDrive, 8000);
})();

/* ZOE_AUTO_EXPORT_ALL */
(function(){
  const origPdf = window.zExportPDF;
  window.zExportPDF = function(title) {
    const sim = document.getElementById('trip-sim-out');
    if (sim && window.zAutoSaveDrive) {
      const dt = new Date().toISOString().slice(0,16).replace(/[:T]/g,'-');
      window.zAutoSaveDrive(`Feuille_Route_Zoe_${dt}.html`, `<!doctype html><meta charset="utf-8"><title>${title||'Feuille Route Zoe'}</title><body style="font-family:sans-serif;padding:20px">${sim.innerHTML}</body>`, 'text/html');
    }
    if (origPdf) origPdf(title);
  };
  window.zExportChargesDrive = () => {
    const arr = JSON.parse(localStorage.getItem('zoe_charges_v1') || '[]');
    const csv = 'Date;Lieu;kWh;Tarif_EUR;Total_EUR\n' + arr.map(x => `${x.d};"${x.lieu}";${x.kwh};${x.rate};${x.eur}`).join('\n');
    if (window.zAutoSaveDrive) {
      window.zAutoSaveDrive('Suivi_Recharges_Zoe.csv', csv, 'text/csv');
      window.zAutoSaveDrive('Suivi_Recharges_Zoe.json', JSON.stringify(arr, null, 2), 'application/json');
    }
  };
  const origAdd = window.zAddCharge;
  window.zAddCharge = () => { if (origAdd) origAdd(); window.zExportChargesDrive(); };
  setInterval(() => {
    const box = document.getElementById('z-charge-box');
    if (box && !document.getElementById('z-btn-gd')) {
      const q = JSON.parse(localStorage.getItem('zoe_gdrive_queue') || '[]').length;
      box.querySelector('strong')?.insertAdjacentHTML('afterend', ` <button id="z-btn-gd" onclick="zExportChargesDrive()" style="font-size:11px;padding:3px 8px;margin-left:6px;border-radius:6px;background:#2563eb;color:#fff;border:0">☁️ Sync Drive (${q ? '🟠 '+q+' en attente' : '🟢 OK'})</button>`);
    }
  }, 600);
})();
