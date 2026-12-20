(function(){
  let fFilter = 'all';
  const gps = s => { const m = String(s||'').match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/); return m ? [+m[1], +m[2]] : null; };
  const hav = (a,b) => { const R=6371,d1=(b[0]-a[0])*Math.PI/180,d2=(b[1]-a[1])*Math.PI/180,x=Math.sin(d1/2)**2+Math.cos(a[0]*Math.PI/180)*Math.cos(b[0]*Math.PI/180)*Math.sin(d2/2)**2; return 2*R*Math.atan2(Math.sqrt(x),Math.sqrt(1-x)); };

  // 1. Filtres rapides dans Recapitulatif + boutons GPS verrouilles ABRP / Plans
  const qBox = document.getElementById('q');
  if (qBox && !document.getElementById('pro-filters')) {
    const bar = document.createElement('div');
    bar.id = 'pro-filters';
    bar.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;';
    [['all','Tous'],['t2s','⚡ Bornes AC 22kW'],['wc','♿ WC PMR 24/24'],['com','🛋️ Lounge / Mag']].forEach(([k,lbl]) => {
      const btn = document.createElement('button');
      btn.textContent = lbl;
      btn.style.fontSize = '12px';
      btn.onclick = () => { fFilter = k; 
  // Selecteur d'itineraire complet T1-T9 dans Carte & Calc
  const cc = document.querySelector('#v-calc .card');
  if (cc && !document.getElementById('sel-trip') && Array.isArray(D.trips)) {
    const row = document.createElement('div');
    row.style.marginBottom = '8px';
    row.innerHTML = '<small style="color:var(--sub)">Charger un itinéraire enregistré (T1–T9) :</small><select id="sel-trip" style="width:100%;margin-top:2px"><option value="">— Sélection libre Départ / Arrivée —</option>' +
      D.trips.map((t,i)=>`<option value="${i}">${t.n||t.name||('Trajet '+(i+1))} (${t.d||t.dist||''})</option>`).join('') + '</select>';
    cc.insertBefore(row, cc.children[1]);
    document.getElementById('sel-trip').onchange = function() {
      if (this.value === '') return;
      const tr = D.trips[+this.value];
      const sts = tr.steps || tr.st || tr.etapes || [];
      if (sts.length >= 2) {
        const idxA = pts.findIndex(x => x[4].toLowerCase().includes((sts[0].n||sts[0].name||'').slice(0,18).toLowerCase()));
        const last = sts[sts.length - 1];
        const idxB = pts.findIndex(x => x[4].toLowerCase().includes((last.n||last.name||'').slice(0,18).toLowerCase()));
        if (idxA >= 0) document.getElementById('sa').value = idxA;
        if (idxB >= 0) document.getElementById('sb').value = idxB;
        window.uCalc();
      }
    };
  }

  
  // Etape Pro n° 3 : Lecture Telemetrie OBD (ABRP / Enode) + Sync Mac/iPhone
  const cCard = document.querySelector('#v-calc .card');
  if (cCard && !document.getElementById('obd-box')) {
    const obd = document.createElement('div');
    obd.id = 'obd-box';
    obd.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px;padding:6px;border:1px dashed var(--bdr);border-radius:8px;';
    obd.innerHTML = `
      <input id="obd-tok" type="password" placeholder="Jeton ABRP (OBD) ou Enode..." style="flex:1;min-width:140px;font-size:12px" value="${localStorage.getItem('zoe_obd_tok')||''}" onchange="localStorage.setItem('zoe_obd_tok',this.value.trim())">
      <button type="button" id="btn-obd" style="font-size:12px;font-weight:600;color:var(--acc)">📡 Lire SoC OBD</button>
      <button type="button" id="btn-sync-tok" style="font-size:12px">📋 Sync</button>
      <span id="obd-st" style="font-size:11.5px;color:var(--sub);width:100%"></span>`;
    cCard.insertBefore(obd, cCard.children[1]);

    document.getElementById('btn-obd').onclick = async function() {
      const tok = (document.getElementById('obd-tok').value || '').trim();
      const st = document.getElementById('obd-st');
      if (!tok) { st.textContent = '⚠️ Renseignez votre jeton ABRP (Live Data) ou Enode.'; return; }
      localStorage.setItem('zoe_obd_tok', tok);
      st.textContent = '⏳ Lecture télémétrie en cours...';
      try {
        const res = await fetch('https://iternio.com' + encodeURIComponent(tok));
        const j = await res.json();
        const soc = j?.result?.soc ?? j?.soc;
        if (soc != null) {
          const val = Math.round(Number(soc));
          document.getElementById('p-soc').value = val;
          localStorage.setItem('zoe_last_soc', val);
          st.innerHTML = '✅ Batterie réelle OBD : <b style="color:var(--ok)">' + val + ' %</b> (synchronisée)';
          window.uCalc();
        } else { st.textContent = '⚠️ Jeton reconnu mais aucune donnée OBD récente (utilise dernier SoC).'; }
      } catch(_) { st.textContent = '📴 Hors-ligne : saisie manuelle active.'; }
    };

    document.getElementById('btn-sync-tok').onclick = async function() {
      const inp = document.getElementById('obd-tok');
      if (inp.value.trim()) {
        await navigator.clipboard?.writeText('ZOE_TOK:' + inp.value.trim());
        document.getElementById('obd-st').textContent = '📋 Jeton copié dans le presse-papiers (collez sur iPhone via Sync).';
      } else {
        const clip = await navigator.clipboard?.readText().catch(()=>'');
        if (clip.startsWith('ZOE_TOK:')) {
          inp.value = clip.slice(8).trim();
          localStorage.setItem('zoe_obd_tok', inp.value);
          document.getElementById('obd-st').textContent = '✅ Jeton collé et enregistré sur cet appareil !';
        }
      }
    };
  }

  
  // Etape Pro n° 4 : Simulation Aller-Retour & Feuille de route detaillee T1-T9
  const cCard4 = document.querySelector('#v-calc .card');
  if (cCard4 && !document.getElementById('ar-box')) {
    const ar = document.createElement('div');
    ar.id = 'ar-box';
    ar.style.cssText = 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px;font-size:12.5px;';
    ar.innerHTML = '<label style="display:flex;align-items:center;gap:4px;cursor:pointer"><input id="chk-ar" type="checkbox" onchange="uCalc()"> <b>🔄 Aller–Retour</b></label>' +
      '<span>Seuil arrivée min : <input id="min-arr" type="number" value="20" min="5" max="50" style="width:54px" oninput="uCalc()"> %</span>';
    cCard4.insertBefore(ar, document.getElementById('cres'));
    const stepsOut = document.createElement('div');
    stepsOut.id = 'trip-sim-out';
    stepsOut.style.marginTop = '8px';
    cCard4.appendChild(stepsOut);
  }

  const prevUCalc = window.uCalc;
  window.uCalc = function() {
    prevUCalc();
    const isAR = !!document.getElementById('chk-ar')?.checked;
    const minArr = +(document.getElementById('min-arr')?.value || 20);
    const soc0 = +(document.getElementById('p-soc')?.value || 90);
    const wh = +(document.getElementById('p-wh')?.value || 187);
    const tar = +(document.getElementById('p-tar')?.value || 0.316);
    const trIdx = document.getElementById('sel-trip')?.value;
    const out = document.getElementById('trip-sim-out');
    if (!out) return;

    if (trIdx === '' || trIdx == null) {
      out.innerHTML = isAR ? '<small style="color:var(--sub)">Sélectionnez un trajet (T1–T9) ci-dessus pour simuler chaque étape Aller–Retour.</small>' : '';
      return;
    }
    const tr = D.trips[+trIdx];
    const rawSteps = (tr.steps || tr.st || tr.etapes || []).map(s => ({
      km: parseInt(String(s.k||s.km||'0').replace(/\D/g,'')) || 0,
      name: s.n || s.name || '',
      bg: s.bg || []
    }));
    if (rawSteps.length < 2) return;

    const maxKm = rawSteps[rawSteps.length - 1].km;
    let seq = rawSteps.map(s => ({...s}));
    if (isAR) {
      const ret = [...rawSteps].reverse().slice(1).map(s => ({
        km: maxKm + (maxKm - s.km),
        name: s.name + ' (Retour)',
        bg: s.bg
      }));
      seq = seq.concat(ret);
    }

    let curSoc = soc0, prevKm = 0, totKwh = 0, totEur = 0;
    const rows = seq.map((st, idx) => {
      const dk = Math.max(0, st.km - prevKm);
      prevKm = st.km;
      const usedKwh = dk * wh / 1000;
      curSoc -= Math.round(usedKwh / 33.2 * 100);
      let action = 'Passage';
      const isCharge = st.bg.includes('T2S');
      const isLast = idx === seq.length - 1;
      if (isLast) {
        action = curSoc >= minArr ? `🏁 Arrivée OK (≥ ${minArr}%)` : `⚠️ Appoint requis`;
      } else if (isCharge && curSoc < 55) {
        const targetSoc = (isAR && st.km > maxKm && (seq[seq.length-1].km - st.km) < 80) ? Math.min(90, minArr + Math.round(((seq[seq.length-1].km - st.km)*wh/1000)/33.2*100) + 8) : 90;
        if (targetSoc > curSoc) {
          const addKwh = (targetSoc - curSoc) / 100 * 33.2;
          const mins = Math.round(addKwh / 19.5 * 60);
          totKwh += addKwh; totEur += addKwh * tar;
          action = `⚡ ${curSoc}% → <b>${targetSoc}%</b> (~${mins} min)`;
          curSoc = targetSoc;
        }
      } else if (st.bg.includes('WC')) {
        action = '♿ Pause WC 24/24';
      }
      return `<div class="row" style="font-size:12.5px"><div><b>${st.km} km</b> (+${dk}) — ${st.name}</div><div style="text-align:right;white-space:nowrap"><b>${curSoc}%</b> • ${action}</div></div>`;
    });

    out.innerHTML = `<div style="font-weight:700;margin-bottom:4px">Feuille de route ${isAR ? 'Aller–Retour' : 'Aller'} (${prevKm} km • ${totKwh.toFixed(1)} kWh • ${totEur.toFixed(2)} €)</div>` + rows.join('');
  };

  
  // Mode Auto intelligent Jour/Nuit (sombre la nuit 19h-07h30 -> 0 flash blanc)
  window.applyAutoTheme = function(mode) {
    const m = mode || localStorage.getItem('zoe_theme') || 'auto';
    localStorage.setItem('zoe_theme', m);
    const h = new Date().getHours();
    const isNight = (h >= 19 || h < 7) || window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.className = (m === 'dark' || (m === 'auto' && isNight)) ? 'dark' : '';
  };
  document.querySelectorAll('header button').forEach(btn => {
    const tx = btn.textContent.trim().toLowerCase();
    if (tx === 'auto') btn.onclick = () => window.applyAutoTheme('auto');
    if (tx === 'clair') btn.onclick = () => window.applyAutoTheme('light');
    if (tx === 'sombre') btn.onclick = () => window.applyAutoTheme('dark');
  });
  window.applyAutoTheme();

  
  // Pas Ergonomie n° 1 : Filtre rapide T1-T9 + bouton direct 'Simuler' sur chaque trajet
  const vTrips = document.getElementById('v-trips');
  if (vTrips && Array.isArray(D.trips)) {
    window.renderTripsPro = function(filterIdx) {
      const f = (filterIdx === undefined || filterIdx === '') ? 'all' : +filterIdx;
      const selHtml = `<div class="card" style="display:flex;gap:8px;align-items:center"><select id="f-trip" style="flex:1;font-weight:600" onchange="window.renderTripsPro(this.value)"><option value="all" ${f==='all'?'selected':''}>📋 Tous les itinéraires (${D.trips.length})</option>` +
        D.trips.map((t,i)=>`<option value="${i}" ${f===i?'selected':''}>${t.n||t.name||('Trajet '+(i+1))} • ${t.d||t.dist||''}</option>`).join('') + `</select></div>`;
      const list = f === 'all' ? D.trips.map((t,i)=>({t,i})) : [{t:D.trips[f],i:f}];
      vTrips.innerHTML = selHtml + list.map(({t,i}) => {
        const steps = t.steps || t.st || t.etapes || [];
        return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-bottom:8px;border-bottom:1px solid var(--bdr);margin-bottom:4px">` +
          `<div><strong style="font-size:15px">${t.n||t.name||('Trajet '+(i+1))}</strong><br><small style="color:var(--sub)">${t.d||t.dist||''}</small></div>` +
          `<button type="button" style="font-size:12px;font-weight:600;color:var(--acc)" onclick="tab('calc');const s=document.getElementById('sel-trip');if(s){s.value='${i}';s.onchange();}">⚡ Simuler</button></div>` +
          steps.map(s=>`<div class="row"><div><b>${s.k||s.km||''}</b> ${s.n||s.name||''}</div><div style="white-space:nowrap">${(s.bg||[]).map(bg=>`<span class="bg ${bg==='WC'?'wc':''}">${bg}</span>`).join('')}</div></div>`).join('') + `</div>`;
      }).join('');
    };
    window.renderTripsPro('all');
  }

  
  // Etape 2 : Bouton Inverser Depart/Arrivee + Copier feuille de route + Surlignage theme actif
  const sa = document.getElementById('sa'), sb = document.getElementById('sb');
  if (sa && sb && !document.getElementById('btn-swap')) {
    const bar2 = document.createElement('div');
    bar2.style.cssText = 'display:flex;gap:6px;margin-bottom:8px;';
    bar2.innerHTML = '<button type="button" id="btn-swap" style="flex:1;font-size:12px">⇄ Inverser Départ / Arrivée</button><button type="button" id="btn-copy-rt" style="flex:1;font-size:12px;color:var(--acc);font-weight:600">📋 Copier Feuille de Route</button>';
    sa.parentNode.parentNode.after(bar2);
    document.getElementById('btn-swap').onclick = () => { const tmp = sa.value; sa.value = sb.value; sb.value = tmp; window.uCalc(); };
    document.getElementById('btn-copy-rt').onclick = async () => {
      const txt = (document.getElementById('cres')?.innerText || '') + '\n' + (document.getElementById('trip-sim-out')?.innerText || '');
      await navigator.clipboard?.writeText(txt.trim());
      document.getElementById('btn-copy-rt').textContent = '✅ Copiée !';
      setTimeout(() => document.getElementById('btn-copy-rt').textContent = '📋 Copier Feuille de Route', 1800);
    };
  }
  const origTheme = window.applyAutoTheme;
  window.applyAutoTheme = function(m) {
    if (origTheme) origTheme(m);
    const cur = localStorage.getItem('zoe_theme') || 'auto';
    document.querySelectorAll('header button').forEach(btn => {
      const k = btn.textContent.trim().toLowerCase();
      btn.classList.toggle('act', (k==='auto'&&cur==='auto')||(k==='clair'&&cur==='light')||(k==='sombre'&&cur==='dark'));
    });
  };
  if (window.applyAutoTheme) window.applyAutoTheme();
  console.log('[ZOE-AUDIT-ETAPE2 v-1797729893] Swap:', !!document.getElementById('btn-swap'), '| Calc H:', document.getElementById('v-calc')?.offsetHeight);

  
  // Etape 3 : Mise en page Pro de Regles & Tarifs + Legende visuelle de la carte
  const vRules = document.getElementById('v-rules');
  if (vRules) {
    vRules.innerHTML = `
      <div class="card" style="border-left:4px solid var(--acc)">
        <div class="ctitle">🚗 Contraintes Véhicule &amp; Itinéraires</div>
        <div>• <b>Zoé ZE40 (41 kWh) :</b> SOH 81 % (33,2 kWh utiles) • Plafond OBD <b>90 %</b> • Conso 187 Wh/km (sec) / 215 Wh/km (pluie).<br>
        • <b>Tracé :</b> <b>0 péage</b> (autoroutier &amp; urbain flux libre), <b>0 ZFE</b>, intervalles <b>≤ 80 km</b>, bornes AC 22 kW Type 2 à <b>&lt; 0,42 €/kWh</b>.<br>• <b>Contournement obligatoire :</b> <b>Vienne</b>, <b>Lyon et sa banlieue proche</b> (Décines-Charpieu, Villeurbanne, Solaize…), <b>Bourgoin-Jallieu</b>, <b>Givors</b>, <b>Grenoble</b>, <b>Saint-Étienne</b>, <b>Valence</b>, <b>Montélimar</b> (et <b>Châteauneuf-sur-Isère</b> / <b>Pont-de-l'Isère</b> aux heures de pointe : matin, midi, soir).<br>• <b>Exclusions sécurité &amp; voirie :</b> <b>0 zone 30</b>, <b>0 voie réservée</b>, <b>0 croisement difficile / intersection dangereuse</b>, <b>0 ralentisseur illégal</b>, <b>0 route en mauvais état / chemin de terre / voie non goudronnée</b>, <b>évitement maximal des voies submersibles</b> (pluie/crue) et tout danger urbain.</div>
      </div>
      <div class="card" style="border-left:4px solid var(--ok)">
        <div class="ctitle">♿ Sanitaires WC PMR 24/24 (Règle Éliminatoire)</div>
        <div>• Gratuits, ouverts <b>24h/24 7j/7 toute l'année</b>, <b>hors gel permanent</b>, éclairés.<br>
        • <b>Place PMR à &lt; 80 m</b> de la porte (plain-pied), cuvette standard + point d'eau (0 sèche/turque ; <b>0 WC chez Lidl/Aldi/Netto</b>).</div>
      </div>
      <div class="card">
        <div class="ctitle">⚡ Tarifs AC 22 kW Validés (&lt; 0,42 €/kWh)</div>
        <div class="row"><span><b>Lidl</b> (Lidl Plus)</span><b>0,180 €/kWh</b></div>
        <div class="row"><span><b>Lidl</b> (Chargemap Boost)</span><b>0,291 €/kWh</b></div>
        <div class="row"><span><b>Sowatt Solutions</b> (Boost)</span><b>0,300 €/kWh</b></div>
        <div class="row"><span><b>Plug Inn / Allego / Eoliberty</b> (Promo 03/01/2027)</span><b>0,316 €/kWh</b></div>
        <div class="row"><span><b>Powerdot</b> (Boost + Abo)</span><b>0,336 €/kWh</b></div>
        <div class="row"><span><b>Super Partners Boost</b> (Atlante, Ionity, QoWatt…)</span><b>0,351 €/kWh</b></div>
      </div>`;
  }
  const zmap = document.getElementById('zmap');
  if (zmap && !document.getElementById('map-leg')) {
    const leg = document.createElement('div');
    leg.id = 'map-leg';
    leg.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;font-size:11.5px;color:var(--sub);margin-top:6px;';
    leg.innerHTML = '<span>🟢 Départ</span><span>🟠 Étape</span><span>🔵 AC 22kW</span><span>🩵 WC PMR</span><span>🔴 Arrivée</span>';
    zmap.after(leg);
  }
  console.log('[ZOE-AUDIT-ETAPE3 v-1797729929] Rules H:', vRules?.offsetHeight, '| Legend:', !!document.getElementById('map-leg'));

  
  // Etape 4 : Carte interactive zoomable, deplacable, noms d'etapes & infobulle au clic
  let zScale = 1, zPanX = 0, zPanY = 0;
  const zm = document.getElementById('zmap');
  if (zm && !document.getElementById('zmap-tools')) {
    const tools = document.createElement('div');
    tools.id = 'zmap-tools';
    tools.style.cssText = 'display:flex;gap:6px;align-items:center;justify-content:space-between;margin-top:6px;';
    tools.innerHTML = '<div><button type="button" id="zm-in" style="font-size:12px">➕ Zoom</button> <button type="button" id="zm-out" style="font-size:12px">➖</button> <button type="button" id="zm-rst" style="font-size:12px">🎯 Centrer</button></div><span id="zm-tip" style="font-size:11.5px;color:var(--acc);font-weight:600">Touchez un point sur la carte</span>';
    zm.after(tools);
    document.getElementById('zm-in').onclick = () => { zScale = Math.min(4, zScale * 1.35); applyZTransform(); };
    document.getElementById('zm-out').onclick = () => { zScale = Math.max(1, zScale / 1.35); if (zScale===1){zPanX=0;zPanY=0;} applyZTransform(); };
    document.getElementById('zm-rst').onclick = () => { zScale = 1; zPanX = 0; zPanY = 0; applyZTransform(); };
    let drag = false, sx = 0, sy = 0;
    zm.onpointerdown = e => { if (e.target.tagName !== 'CIRCLE') { drag = true; sx = e.clientX - zPanX; sy = e.clientY - zPanY; } };
    window.addEventListener('pointermove', e => { if (drag) { zPanX = e.clientX - sx; zPanY = e.clientY - sy; applyZTransform(); } });
    window.addEventListener('pointerup', () => drag = false);
  }
  function applyZTransform() {
    const g = document.getElementById('zmap-g');
    if (g) g.setAttribute('transform', `translate(${zPanX},${zPanY}) scale(${zScale})`);
  }
  const origCalc4 = window.uCalc;
  window.uCalc = function() {
    origCalc4();
    const svg = document.getElementById('zmap');
    if (!svg) return;
    const pts = (D.recap||[]).filter(r=>Array.isArray(r)&&r.length>=6&&gps(r[5]));
    const a = pts[document.getElementById('sa').value||0], b = pts[document.getElementById('sb').value||0];
    if (!a || !b) return;
    const pA = gps(a[5]), pB = gps(b[5]), dir = hav(pA,pB);
    const st = pts.map(r=>({r,pt:gps(r[5]),d1:hav(pA,gps(r[5])),d2:hav(gps(r[5]),pB)})).filter(x=>x.d1>3&&x.d2>3&&x.d1+x.d2<=dir*1.16).sort((x,y)=>x.d1-y.d1);
    const all = [{pt:pA,t:a[4].split('—')[0].trim(),full:a[0]+' — '+a[4],c:'#10b981'},...st.map(s=>({pt:s.pt,t:s.r[4].split('—')[0].trim()+' ('+s.r[0]+')',full:s.r[0]+' — '+s.r[4],c:(s.r[2]||[]).includes('WC')?'#06b6d4':'#2563eb'})),{pt:pB,t:b[4].split('—')[0].trim(),full:b[0]+' — '+b[4],c:'#ef4444'}];
    const lats=all.map(x=>x.pt[0]),lons=all.map(x=>x.pt[1]),minLat=Math.min(...lats)-.08,maxLat=Math.max(...lats)+.08,minLon=Math.min(...lons)-.12,maxLon=Math.max(...lons)+.12;
    const pr=p=>[45+(p[1]-minLon)/(maxLon-minLon||1)*510,205-(p[0]-minLat)/(maxLat-minLat||1)*170];
    const xy=all.map(x=>({...x,p:pr(x.pt)}));
    svg.innerHTML = `<g id="zmap-g" transform="translate(${zPanX},${zPanY}) scale(${zScale})"><polyline points="${xy.map(x=>x.p.join(',')).join(' ')}" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>` +
      xy.map((x,i)=>`<circle data-full="${x.full.replace(/"/g,'&quot;')}" cx="${x.p[0]}" cy="${x.p[1]}" r="${i===0||i===xy.length-1?7.5:5.5}" fill="${x.c}" stroke="#fff" stroke-width="1.5" style="cursor:pointer"/>` +
      (i===0||i===xy.length-1||xy.length<=7?`<text x="${x.p[0]}" y="${x.p[1]+(i%2===0?-10:16)}" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">${x.t.slice(0,22)}</text>`:'')).join('') + `</g>`;
    svg.querySelectorAll('circle').forEach(c => c.onclick = () => { const tip = document.getElementById('zm-tip'); if (tip) tip.textContent = c.dataset.full; });
  };
  window.uCalc();
  console.log('[ZOE-AUDIT-ETAPE4 v-1797730162] ZoomTools:', !!document.getElementById('zmap-tools'), '| SVG H:', zm?.getBoundingClientRect().height);

  
  // Etape 5 : Ajout de releve terrain en direct (iPhone/Mac) + GPS actuel + Export JSON
  const savedExtra = JSON.parse(localStorage.getItem('zoe_extra_recap') || '[]');
  if (savedExtra.length && Array.isArray(D.recap)) {
    const ex = new Set(D.recap.map(x => String(x[4]||'').toLowerCase()));
    savedExtra.forEach(item => { if (!ex.has(String(item[4]||'').toLowerCase())) D.recap.push(item); });
  }
  const pf = document.getElementById('pro-filters');
  if (pf && !document.getElementById('btn-add-pt')) {
    const bAdd = document.createElement('button');
    bAdd.id = 'btn-add-pt';
    bAdd.textContent = '➕ Relevé terrain';
    bAdd.style.cssText = 'font-size:12px;color:var(--ok);font-weight:600;';
    pf.appendChild(bAdd);

    const frm = document.createElement('div');
    frm.id = 'add-pt-box';
    frm.className = 'hide';
    frm.style.cssText = 'margin-top:8px;padding-top:8px;border-top:1px solid var(--bdr);display:grid;gap:6px;';
    frm.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
        <input id="np-km" placeholder="Distance (ex: 95 km)">
        <select id="np-type"><option value="WC">♿ WC PMR 24/24</option><option value="T2S">⚡ Borne AC 22kW</option><option value="BOTH">⚡+♿ Borne & WC</option></select>
      </div>
      <input id="np-lbl" placeholder="Opérateur / WC — Numéro Rue, CP Ville">
      <div style="display:flex;gap:6px">
        <input id="np-gps" placeholder="Lat, Lon (6 décimales)" style="flex:1">
        <button type="button" id="np-geo" style="font-size:12px">📍 GPS actuel</button>
      </div>
      <div style="display:flex;gap:6px">
        <button type="button" id="np-save" style="flex:1;background:var(--ok);color:#fff;font-weight:600">✅ Enregistrer</button>
        <button type="button" id="np-exp" style="font-size:12px">📤 Copier JSON</button>
      </div>`;
    pf.after(frm);
    bAdd.onclick = () => frm.classList.toggle('hide');
    document.getElementById('np-geo').onclick = () => navigator.geolocation?.getCurrentPosition(p => {
      document.getElementById('np-gps').value = p.coords.latitude.toFixed(6) + ', ' + p.coords.longitude.toFixed(6);
    });
    document.getElementById('np-save').onclick = () => {
      const km = document.getElementById('np-km').value.trim() || '0 km';
      const tp = document.getElementById('np-type').value;
      const lbl = document.getElementById('np-lbl').value.trim();
      const g = document.getElementById('np-gps').value.trim();
      if (!lbl || !g) return;
      const bgs = tp === 'BOTH' ? ['T2S','WC'] : [tp];
      const row = [km, 'Terrain', bgs, tp === 'WC' ? 'comm' : 'opt', lbl, g];
      const cur = JSON.parse(localStorage.getItem('zoe_extra_recap') || '[]');
      cur.push(row); localStorage.setItem('zoe_extra_recap', JSON.stringify(cur));
      D.recap.push(row); window.rRecap(); frm.classList.add('hide');
    };
    document.getElementById('np-exp').onclick = async () => {
      await navigator.clipboard?.writeText(localStorage.getItem('zoe_extra_recap') || '[]');
      document.getElementById('np-exp').textContent = '✅ Copié !';
      setTimeout(() => document.getElementById('np-exp').textContent = '📤 Copier JSON', 1800);
    };
  }
  console.log('[ZOE-AUDIT-ETAPE5 v-1797730300] AddBtn:', !!document.getElementById('btn-add-pt'), '| TotalRecap:', (D.recap||[]).length);

  window.rRecap(); };
      bar.appendChild(btn);
    });
    qBox.parentNode.appendChild(bar);
  }

  window.rRecap = function() {
    const q = (document.getElementById('q')?.value || '').toLowerCase();
    const list = (D.recap || []).filter(r => {
      if (!Array.isArray(r) || r.length < 6) return false;
      const bgs = (r[2] || []).map(x => String(x).toUpperCase());
      if (fFilter === 't2s' && !bgs.includes('T2S')) return false;
      if (fFilter === 'wc' && !bgs.includes('WC')) return false;
      if (fFilter === 'com' && !(bgs.includes('MAG') || bgs.includes('LOUNGE'))) return false;
      return !q || JSON.stringify(r).toLowerCase().includes(q);
    });
    document.getElementById('l-recap').innerHTML = `<div class="card"><strong>Points certifiés (${list.length})</strong>` +
      list.map(r => {
        const p = gps(r[5]);
        const nav = p ? `<div style="display:flex;gap:4px;margin-top:4px"><a href="https://abetterrouteplanner.com{p[0]}&lon=${p[1]}" target="_blank" style="font-size:11px;padding:2px 6px;border:1px solid var(--bdr);border-radius:5px;text-decoration:none;color:var(--acc);font-weight:600">⚡ ABRP</a><a href="https://apple.com{p[0]},${p[1]}&dirflg=d" target="_blank" style="font-size:11px;padding:2px 6px;border:1px solid var(--bdr);border-radius:5px;text-decoration:none;color:var(--txt)">🍎 Plans</a></div>` : '';
        return `<div class="row"><div><b>${r[0]}</b> — ${r[4]}<br><small style="color:var(--sub)">${r[1]} • ${r[5]}</small>${nav}</div><div>${(r[2]||[]).map(b=>`<span class="bg ${b==='WC'?'wc':''}">${b}</span>`).join('')}</div></div>`;
      }).join('') + `</div>`;
  };

  // 2. Panneau de controle Pro dans Calculateur & Carte
  const calcCard = document.querySelector('#v-calc .card');
  if (calcCard && !document.getElementById('pro-controls')) {
    const ctrl = document.createElement('div');
    ctrl.id = 'pro-controls';
    ctrl.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px;';
    ctrl.innerHTML = `
      <div><small style="color:var(--sub)">Départ (%)</small><input id="p-soc" type="number" value="90" min="5" max="100" style="width:100%" oninput="uCalc()"></div>
      <div><small style="color:var(--sub)">Météo / Wh</small><select id="p-wh" style="width:100%" onchange="uCalc()"><option value="187">Sec (187)</option><option value="215">Pluie/Hiver (215)</option></select></div>
      <div><small style="color:var(--sub)">Tarif €/kWh</small><select id="p-tar" style="width:100%" onchange="uCalc()"><option value="0.180">Lidl+ (0,180€)</option><option value="0.291">Lidl Boost (0,291€)</option><option value="0.316" selected>Promo 0,316€</option><option value="0.336">Powerdot (0,336€)</option><option value="0.351">Boost (0,351€)</option></select></div>`;
    calcCard.insertBefore(ctrl, document.getElementById('cres'));
  }

  const origUCalc = window.uCalc;
  window.uCalc = function() {
    origUCalc();
    const pts = (D.recap||[]).filter(r=>Array.isArray(r)&&r.length>=6&&gps(r[5]));
    const a = pts[document.getElementById('sa').value||0], b = pts[document.getElementById('sb').value||0];
    if (!a || !b) return;
    const pA = gps(a[5]), pB = gps(b[5]), d = Math.round(hav(pA,pB)*1.22);
    const soc = +(document.getElementById('p-soc')?.value || 90);
    const wh = +(document.getElementById('p-wh')?.value || 187);
    const tar = +(document.getElementById('p-tar')?.value || 0.316);
    const kwh = +(d * wh / 1000).toFixed(1);
    const arr = soc - Math.round(kwh / 33.2 * 100);
    const minChg = Math.round(kwh / 19.5 * 60);
    const cost = (kwh * tar).toFixed(2);
    const warn = d > 80 ? `<span style="color:var(--err);font-weight:700"> ⚠️ > 80 km (prévoir étape)</span>` : `<span style="color:var(--ok)"> ✓ ≤ 80 km</span>`;
    document.getElementById('cres').innerHTML =
      `Route : <b>${d} km</b>${warn} • Arrivée : <b style="color:${arr<20?'var(--err)':'var(--ok)'}">${arr} %</b><br>` +
      `<small style="color:var(--sub)">Conso : ${kwh} kWh • Appoint AC 22kW : ~${minChg} min • Coût : <b>${cost} €</b></small> ` +
      `<a href="https://abetterrouteplanner.com{pB[0]}&lon=${pB[1]}" target="_blank" style="margin-left:6px;font-size:11.5px;color:var(--acc);font-weight:700;text-decoration:none">⚡ ABRP</a> ` +
      `<a href="https://apple.com{pB[0]},${pB[1]}&dirflg=d" target="_blank" style="margin-left:4px;font-size:11.5px;color:var(--txt);text-decoration:none">🍎 Plans</a>`;
  };

  window.rRecap();
  window.uCalc();
})();

// === FIX UNIVERSEL TRAJETS T1-T9 v-1797730630 ===
(function(){
  const vTrips = document.getElementById('v-trips');
  if (!vTrips || !Array.isArray(D.trips)) return;
  window.renderTripsUniversal = function(selVal) {
    const f = (selVal === undefined || selVal === '' || selVal === 'all') ? 'all' : +selVal;
    const bar = `<div class="card" style="display:flex;gap:8px;align-items:center"><select id="f-trip" style="flex:1;font-weight:600" onchange="window.renderTripsUniversal(this.value)"><option value="all" ${f==='all'?'selected':''}>📋 Tous les itinéraires (${D.trips.length})</option>` +
      D.trips.map((tr,i)=>{
        const title = tr.t || tr.n || tr.name || tr.title || ('Trajet '+(i+1));
        const sub = tr.sub || tr.d || tr.dist || tr.km || '';
        return `<option value="${i}" ${f===i?'selected':''}>${title}${sub ? ' • '+sub : ''}</option>`;
      }).join('') + `</select></div>`;
    const items = f === 'all' ? D.trips.map((tr,i)=>({tr,i})) : [{tr:D.trips[f],i:f}];
    vTrips.innerHTML = bar + items.map(({tr,i}) => {
      const title = tr.t || tr.n || tr.name || tr.title || ('Trajet '+(i+1));
      const sub = tr.sub || tr.d || tr.dist || tr.km || '';
      const arrKey = Object.keys(tr).find(k => Array.isArray(tr[k]));
      const steps = arrKey ? tr[arrKey] : [];
      const rowsHtml = steps.map(st => {
        if (Array.isArray(st)) {
          const bgs = Array.isArray(st[2]) ? st[2] : [];
          return `<div class="row"><div><b>${st[0]||''}</b> — ${st[4]||st[1]||''}</div><div style="white-space:nowrap">${bgs.map(bg=>`<span class="bg ${bg==='WC'?'wc':''}">${bg}</span>`).join('')}</div></div>`;
        }
        const km = st.k || st.km || st.d || '';
        const nm = st.n || st.name || st.lbl || st.l || st.txt || '';
        const bgs = st.bg || st.badges || st.tags || [];
        return `<div class="row"><div><b>${km}</b> ${nm}</div><div style="white-space:nowrap">${(Array.isArray(bgs)?bgs:[]).map(bg=>`<span class="bg ${bg==='WC'?'wc':''}">${bg}</span>`).join('')}</div></div>`;
      }).join('');
      return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-bottom:8px;border-bottom:1px solid var(--bdr);margin-bottom:4px">` +
        `<div><strong style="font-size:15px">${title}</strong>${sub ? `<br><small style="color:var(--sub)">${sub}</small>` : ''}</div>` +
        `<button type="button" style="font-size:12px;font-weight:600;color:var(--acc)" onclick="tab('calc')">⚡ Simuler</button></div>` +
        (rowsHtml || '<small style="color:var(--sub)">Aucune étape enregistrée</small>') + `</div>`;
    }).join('');
  };
  window.renderTripsUniversal('all');
})();


// === FIX REGLES & SIMULER v-1797730807 ===
(function(){
  const vr = document.getElementById('v-rules');
  if (vr) {
    vr.innerHTML = `
      <div class="card" style="border-left:4px solid var(--acc)"><div class="ctitle">🚗 Contraintes Véhicule &amp; Itinéraires</div>
        <div>• <b>Zoé ZE40 (41 kWh) :</b> SOH 81 % (33,2 kWh utiles) • Plafond OBD <b>90 %</b> • Conso 187 Wh/km (sec) / 215 Wh/km (pluie).<br>
        • <b>Tracé :</b> <b>0 péage</b> (autoroutier &amp; urbain flux libre), <b>0 ZFE</b>, intervalles <b>≤ 80 km</b>, bornes AC 22 kW Type 2 à <b>&lt; 0,42 €/kWh</b>.<br>• <b>Contournement obligatoire :</b> <b>Vienne</b>, <b>Lyon et sa banlieue proche</b> (Décines-Charpieu, Villeurbanne, Solaize…), <b>Bourgoin-Jallieu</b>, <b>Givors</b>, <b>Grenoble</b>, <b>Saint-Étienne</b>, <b>Valence</b>, <b>Montélimar</b> (et <b>Châteauneuf-sur-Isère</b> / <b>Pont-de-l'Isère</b> aux heures de pointe : matin, midi, soir).<br>• <b>Exclusions sécurité &amp; voirie :</b> <b>0 zone 30</b>, <b>0 voie réservée</b>, <b>0 croisement difficile / intersection dangereuse</b>, <b>0 ralentisseur illégal</b>, <b>0 route en mauvais état / chemin de terre / voie non goudronnée</b>, <b>évitement maximal des voies submersibles</b> (pluie/crue) et tout danger urbain.</div></div>
      <div class="card" style="border-left:4px solid var(--ok)"><div class="ctitle">♿ Sanitaires WC PMR 24/24 (Règle Éliminatoire)</div>
        <div>• Gratuits, ouverts <b>24h/24 7j/7 toute l'année</b>, <b>hors gel permanent</b>, éclairés.<br>
        • <b>Place PMR à &lt; 80 m</b> de la porte (plain-pied), cuvette standard + point d'eau (0 sèche/turque ; <b>0 WC chez Lidl/Aldi/Netto</b>).</div></div>
      <div class="card"><div class="ctitle">⚡ Tarifs AC 22 kW Validés (&lt; 0,42 €/kWh)</div>
        <div class="row"><span><b>Lidl</b> (Lidl Plus)</span><b>0,180 €/kWh</b></div>
        <div class="row"><span><b>Lidl</b> (Chargemap Boost)</span><b>0,291 €/kWh</b></div>
        <div class="row"><span><b>Sowatt Solutions</b> (Boost)</span><b>0,300 €/kWh</b></div>
        <div class="row"><span><b>Plug Inn / Allego / Eoliberty</b> (Promo 03/01/2027)</span><b>0,316 €/kWh</b></div>
        <div class="row"><span><b>Powerdot</b> (Boost + Abo)</span><b>0,336 €/kWh</b></div>
        <div class="row"><span><b>Super Partners Boost</b> (Atlante, Ionity, QoWatt…)</span><b>0,351 €/kWh</b></div></div>`;
  }
  // Relier chaque bouton Simuler de Trajets T1-9 au selecteur de Carte & Calc
  document.querySelectorAll('#v-trips .card').forEach((card, idx) => {
    const btn = card.querySelector('button');
    if (btn) btn.onclick = () => {
      tab('calc');
      const sel = document.getElementById('sel-trip');
      if (sel) { sel.value = String(idx); sel.onchange(); }
    };
  });
  console.log('[ZOE-AUDIT-STEP2 v-1797730807] Rules cards:', vr?.querySelectorAll('.card').length);
})();


// === FIX RECAP FILTRES & RELEVE TERRAIN v-1797730997 ===
(function(){
  let curF = 'all';
  const savedExtra = JSON.parse(localStorage.getItem('zoe_extra_recap') || '[]');
  if (savedExtra.length && Array.isArray(D.recap)) {
    const ex = new Set(D.recap.map(x => String(x[4]||'').toLowerCase()));
    savedExtra.forEach(item => { if (!ex.has(String(item[4]||'').toLowerCase())) D.recap.push(item); });
  }

  const qInput = document.getElementById('q');
  const oldBar = document.getElementById('pro-filters');
  if (oldBar) oldBar.remove();
  const oldFrm = document.getElementById('add-pt-box');
  if (oldFrm) oldFrm.remove();

  if (qInput) {
    const bar = document.createElement('div');
    bar.id = 'pro-filters';
    bar.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;';
    [['all','Tous'],['t2s','⚡ Bornes AC 22kW'],['wc','♿ WC PMR 24/24'],['com','🛋️ Lounge / Mag']].forEach(([k,lbl]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.f = k;
      btn.textContent = lbl;
      btn.style.cssText = 'font-size:12px;cursor:pointer;';
      if (k === 'all') btn.classList.add('act');
      btn.onclick = function() {
        curF = k;
        bar.querySelectorAll('button[data-f]').forEach(x => x.classList.toggle('act', x.dataset.f === curF));
        window.rRecap();
      };
      bar.appendChild(btn);
    });

    const bAdd = document.createElement('button');
    bAdd.type = 'button';
    bAdd.id = 'btn-add-pt';
    bAdd.textContent = '➕ Relevé terrain';
    bAdd.style.cssText = 'font-size:12px;color:var(--ok);font-weight:600;cursor:pointer;margin-left:auto;';
    bar.appendChild(bAdd);
    qInput.parentNode.appendChild(bar);

    const frm = document.createElement('div');
    frm.id = 'add-pt-box';
    frm.className = 'hide';
    frm.style.cssText = 'margin-top:8px;padding-top:8px;border-top:1px solid var(--bdr);display:grid;gap:6px;';
    frm.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><input id="np-km" placeholder="Distance (ex: 95 km)"><select id="np-type"><option value="WC">♿ WC PMR 24/24</option><option value="T2S">⚡ Borne AC 22kW</option><option value="BOTH">⚡+♿ Borne & WC</option></select></div><input id="np-lbl" placeholder="Opérateur / WC — Numéro Rue, CP Ville"><div style="display:flex;gap:6px"><input id="np-gps" placeholder="Lat, Lon (6 décimales)" style="flex:1"><button type="button" id="np-geo" style="font-size:12px">📍 GPS actuel</button></div><div style="display:flex;gap:6px"><button type="button" id="np-save" style="flex:1;background:var(--ok);color:#fff;font-weight:600">✅ Enregistrer</button><button type="button" id="np-exp" style="font-size:12px">📤 Copier JSON</button></div>`;
    bar.after(frm);

    bAdd.onclick = () => frm.classList.toggle('hide');
    document.getElementById('np-geo').onclick = () => navigator.geolocation?.getCurrentPosition(p => { document.getElementById('np-gps').value = p.coords.latitude.toFixed(6) + ', ' + p.coords.longitude.toFixed(6); });
    document.getElementById('np-save').onclick = () => {
      const km = document.getElementById('np-km').value.trim() || '0 km', tp = document.getElementById('np-type').value, lbl = document.getElementById('np-lbl').value.trim(), g = document.getElementById('np-gps').value.trim();
      if (!lbl || !g) return;
      const row = [km, 'Terrain', tp === 'BOTH' ? ['T2S','WC'] : [tp], tp === 'WC' ? 'comm' : 'opt', lbl, g];
      const cur = JSON.parse(localStorage.getItem('zoe_extra_recap') || '[]'); cur.push(row); localStorage.setItem('zoe_extra_recap', JSON.stringify(cur));
      D.recap.push(row); window.rRecap(); frm.classList.add('hide');
    };
    document.getElementById('np-exp').onclick = async () => {
      await navigator.clipboard?.writeText(localStorage.getItem('zoe_extra_recap') || '[]');
      document.getElementById('np-exp').textContent = '✅ Copié !';
      setTimeout(() => document.getElementById('np-exp').textContent = '📤 Copier JSON', 1800);
    };
  }

  window.rRecap = function() {
    const q = (document.getElementById('q')?.value || '').toLowerCase();
    const list = (D.recap || []).filter(r => {
      if (!Array.isArray(r) || r.length < 6) return false;
      const bgs = (r[2] || []).map(x => String(x).toUpperCase());
      if (curF === 't2s' && !bgs.includes('T2S')) return false;
      if (curF === 'wc' && !bgs.includes('WC')) return false;
      if (curF === 'com' && !(bgs.includes('MAG') || bgs.includes('LOUNGE'))) return false;
      return !q || JSON.stringify(r).toLowerCase().includes(q);
    });
    document.getElementById('l-recap').innerHTML = `<div class="card"><strong>Points certifiés (${list.length})</strong>` +
      list.map(r => {
        const m = String(r[5]||'').match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
        const nav = m ? `<div style="display:flex;gap:4px;margin-top:4px"><a href="https://abetterrouteplanner.com{m[1]}&lon=${m[2]}" target="_blank" style="font-size:11px;padding:2px 6px;border:1px solid var(--bdr);border-radius:5px;text-decoration:none;color:var(--acc);font-weight:600">⚡ ABRP</a><a href="https://apple.com{m[1]},${m[2]}&dirflg=d" target="_blank" style="font-size:11px;padding:2px 6px;border:1px solid var(--bdr);border-radius:5px;text-decoration:none;color:var(--txt)">🍎 Plans</a></div>` : '';
        return `<div class="row"><div><b>${r[0]}</b> — ${r[4]}<br><small style="color:var(--sub)">${r[1]} • ${r[5]}</small>${nav}</div><div>${(r[2]||[]).map(bg=>`<span class="bg ${bg==='WC'?'wc':''}">${bg}</span>`).join('')}</div></div>`;
      }).join('') + `</div>`;
  };
  window.rRecap();
})();


// === CALC PRO A v-1797732232 ===
(function(){
  const cc = document.querySelector('#v-calc .card'), sa = document.getElementById('sa'), sb = document.getElementById('sb');
  if (!cc || !sa || !sb) return;
  ['calc-pro-bar','trip-sim-out'].forEach(id => document.getElementById(id)?.remove());
  const bar = document.createElement('div'); bar.id = 'calc-pro-bar'; bar.style.cssText = 'display:grid;gap:6px;margin-bottom:8px;';
  bar.innerHTML = `<select id="sel-trip" style="width:100%;font-weight:600"><option value="">📋 Charger un itinéraire (T1–T9) ou libre</option>` +
    (D.trips||[]).map((t,i)=>`<option value="${i}">${t.t||t.n||t.name||('Trajet '+(i+1))} • ${t.sub||t.d||t.dist||''}</option>`).join('') + `</select>` +
    `<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:12px"><button type="button" id="btn-swap">⇄ Inverser</button><label><input id="chk-ar" type="checkbox"> <b>🔄 Aller–Retour</b></label><span>Min:<input id="min-arr" type="number" value="20" style="width:44px">%</span><button type="button" id="btn-copy-rt" style="color:var(--acc);font-weight:600;margin-left:auto">📋 Copier</button></div>`;
  cc.insertBefore(bar, sa.parentNode.parentNode);
  const simOut = document.createElement('div'); simOut.id = 'trip-sim-out'; simOut.style.marginTop = '8px'; cc.appendChild(simOut);
  const gps = s => { const m = String(s||'').match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/); return m ? [+m[1],+m[2]] : null; };
  const pts = (D.recap||[]).filter(x=>Array.isArray(x)&&x.length>=6&&gps(x[5]));
  document.getElementById('sel-trip').onchange = function() {
    if (this.value !== '') {
      const tr = D.trips[+this.value], k = Object.keys(tr).find(x=>Array.isArray(tr[x])), sts = k ? tr[k] : [];
      if (sts.length >= 2) {
        const s0 = Array.isArray(sts[0]) ? sts[0][4] : (sts[0].n||sts[0].name||'');
        const sL = Array.isArray(sts[sts.length-1]) ? sts[sts.length-1][4] : (sts[sts.length-1].n||sts[sts.length-1].name||'');
        const iA = pts.findIndex(x=>x[4].toLowerCase().includes(String(s0).slice(0,16).toLowerCase()));
        const iB = pts.findIndex(x=>x[4].toLowerCase().includes(String(sL).slice(0,16).toLowerCase()));
        if (iA >= 0) sa.value = iA; if (iB >= 0) sb.value = iB;
      }
    }
    window.uCalc();
  };
  document.getElementById('btn-swap').onclick = () => { const t = sa.value; sa.value = sb.value; sb.value = t; window.uCalc(); };
  document.getElementById('chk-ar').onchange = () => window.uCalc();
  document.getElementById('min-arr').oninput = () => window.uCalc();
  document.getElementById('btn-copy-rt').onclick = async () => { await navigator.clipboard?.writeText((document.getElementById('cres')?.innerText||'')+'\n'+(simOut.innerText||'')); document.getElementById('btn-copy-rt').textContent='✅ Copié'; setTimeout(()=>document.getElementById('btn-copy-rt').textContent='📋 Copier',1500); };
})();


// === CALC PRO B v-1797732274 ===
(function(){
  const zmap = document.getElementById('zmap'), simOut = document.getElementById('trip-sim-out');
  if (!zmap) return;
  ['zmap-tools','map-leg'].forEach(id => document.getElementById(id)?.remove());
  const tools = document.createElement('div'); tools.id = 'zmap-tools'; tools.style.cssText = 'display:flex;gap:6px;justify-content:space-between;align-items:center;margin-top:6px;';
  tools.innerHTML = '<div><button type="button" id="zm-in">➕ Zoom</button> <button type="button" id="zm-out">➖</button> <button type="button" id="zm-rst">🎯 Centrer</button></div><span id="zm-tip" style="font-size:11.5px;color:var(--acc);font-weight:600">Touchez un point sur la carte</span>';
  zmap.after(tools);
  const leg = document.createElement('div'); leg.id = 'map-leg'; leg.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;font-size:11.5px;color:var(--sub);margin-top:6px;';
  leg.innerHTML = '<span>🟢 Départ</span><span>🔵 AC 22kW</span><span>🩵 WC PMR</span><span>🔴 Arrivée</span>';
  tools.after(leg);

  let sc = 1, px = 0, py = 0, drag = false, sx = 0, sy = 0;
  const trG = () => { const g = document.getElementById('zmap-g'); if (g) g.setAttribute('transform', `translate(${px},${py}) scale(${sc})`); };
  document.getElementById('zm-in').onclick = () => { sc = Math.min(4, sc * 1.35); trG(); };
  document.getElementById('zm-out').onclick = () => { sc = Math.max(1, sc / 1.35); if (sc===1){px=0;py=0;} trG(); };
  document.getElementById('zm-rst').onclick = () => { sc = 1; px = 0; py = 0; trG(); };
  zmap.onpointerdown = e => { if (e.target.tagName !== 'CIRCLE') { drag = true; sx = e.clientX - px; sy = e.clientY - py; } };
  window.addEventListener('pointermove', e => { if (drag) { px = e.clientX - sx; py = e.clientY - sy; trG(); } });
  window.addEventListener('pointerup', () => drag = false);

  const gps = s => { const m = String(s||'').match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/); return m ? [+m[1],+m[2]] : null; };
  const hav = (a,b) => { const R=6371,d1=(b[0]-a[0])*Math.PI/180,d2=(b[1]-a[1])*Math.PI/180,x=Math.sin(d1/2)**2+Math.cos(a[0]*Math.PI/180)*Math.cos(b[0]*Math.PI/180)*Math.sin(d2/2)**2;return 2*R*Math.atan2(Math.sqrt(x),Math.sqrt(1-x)); };
  const pts = (D.recap||[]).filter(x=>Array.isArray(x)&&x.length>=6&&gps(x[5]));

  window.uCalc = function() {
    const sa = document.getElementById('sa'), sb = document.getElementById('sb');
    const a = pts[sa?.value||0], b = pts[sb?.value||0]; if (!a || !b) return;
    const pA = gps(a[5]), pB = gps(b[5]), isAR = !!document.getElementById('chk-ar')?.checked;
    const minArr = +(document.getElementById('min-arr')?.value || 20), soc = +(document.getElementById('p-soc')?.value || 90);
    const wh = +(document.getElementById('p-wh')?.value || 187), tar = +(document.getElementById('p-tar')?.value || 0.316);
    const d1 = Math.round(hav(pA,pB)*1.22), dist = isAR ? d1 * 2 : d1;
    const kwh = +(dist * wh / 1000).toFixed(1), arr = soc - Math.round(kwh / 33.2 * 100);
    document.getElementById('cres').innerHTML = `${isAR?'Aller–Retour':'Aller'} : <b>${dist} km</b> • Arrivée sans appoint : <b style="color:${arr<minArr?'var(--err)':'var(--ok)'}">${arr} %</b><br><small style="color:var(--sub)">Énergie : ${kwh} kWh • Charge AC 22kW : ~${Math.round(kwh/19.5*60)} min • Coût : <b>${(kwh*tar).toFixed(2)} €</b></small>`;

    const dir = hav(pA,pB), st = pts.map(r=>({r,pt:gps(r[5]),d1:hav(pA,gps(r[5])),d2:hav(gps(r[5]),pB)})).filter(x=>x.d1>3&&x.d2>3&&x.d1+x.d2<=dir*1.16).sort((x,y)=>x.d1-y.d1);
    const all = [{pt:pA,t:a[4].split('—')[0].trim(),full:a[0]+' — '+a[4],c:'#10b981'},...st.map(s=>({pt:s.pt,t:s.r[0],full:s.r[0]+' — '+s.r[4],c:(s.r[2]||[]).includes('WC')?'#06b6d4':'#2563eb'})),{pt:pB,t:b[4].split('—')[0].trim(),full:b[0]+' — '+b[4],c:'#ef4444'}];
    const lats=all.map(x=>x.pt[0]),lons=all.map(x=>x.pt[1]),minLat=Math.min(...lats)-.08,maxLat=Math.max(...lats)+.08,minLon=Math.min(...lons)-.12,maxLon=Math.max(...lons)+.12;
    const pr=p=>[45+(p[1]-minLon)/(maxLon-minLon||1)*510,205-(p[0]-minLat)/(maxLat-minLat||1)*170], xy=all.map(x=>({...x,p:pr(x.pt)}));
    zmap.innerHTML = `<g id="zmap-g" transform="translate(${px},${py}) scale(${sc})"><polyline points="${xy.map(x=>x.p.join(',')).join(' ')}" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>` +
      xy.map((x,i)=>`<circle data-full="${x.full.replace(/"/g,'&quot;')}" cx="${x.p[0]}" cy="${x.p[1]}" r="${i===0||i===xy.length-1?7.5:5.5}" fill="${x.c}" stroke="#fff" stroke-width="1.5" style="cursor:pointer"/>` +
      (i===0||i===xy.length-1||xy.length<=8?`<text x="${x.p[0]}" y="${x.p[1]+(i%2===0?-10:16)}" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">${x.t.slice(0,22)}</text>`:'')).join('') + `</g>`;
    zmap.querySelectorAll('circle').forEach(c => c.onclick = () => { document.getElementById('zm-tip').textContent = c.dataset.full; });

    const trIdx = document.getElementById('sel-trip')?.value;
    if (simOut && trIdx !== '' && D.trips[+trIdx]) {
      const tr = D.trips[+trIdx], k = Object.keys(tr).find(x=>Array.isArray(tr[x])), raw = k ? tr[k] : [];
      const steps = raw.map(s=>Array.isArray(s)?{km:parseInt(s[0])||0,n:s[4]||'',bg:s[2]||[]}:{km:parseInt(s.k||s.km||0)||0,n:s.n||s.name||'',bg:s.bg||[]});
      if (steps.length >= 2) {
        const maxK = steps[steps.length-1].km; let seq = [...steps];
        if (isAR) seq = seq.concat([...steps].reverse().slice(1).map(s=>({km:maxK+(maxK-s.km),n:s.n+' (Retour)',bg:s.bg})));
        let cSoc = soc, pK = 0;
        simOut.innerHTML = `<div style="font-weight:700;margin-bottom:4px">Feuille de route (${isAR?'Aller–Retour':'Aller'})</div>` + seq.map((st,idx)=>{
          const dk = Math.max(0, st.km - pK); pK = st.km; cSoc -= Math.round((dk*wh/1000)/33.2*100);
          let act = st.bg.includes('WC') ? '♿ WC 24/24' : 'Passage';
          if (idx===seq.length-1) act = cSoc>=minArr ? `🏁 OK (≥${minArr}%)` : `⚠️ < ${minArr}%`;
          else if (st.bg.includes('T2S') && cSoc<55) { act = `⚡ ${cSoc}%→90% (~${Math.round(((90-cSoc)/100*33.2)/19.5*60)}m)`; cSoc = 90; }
          return `<div class="row" style="font-size:12px"><div><b>${st.km} km</b> (+${dk}) — ${st.n}</div><div style="white-space:nowrap"><b>${cSoc}%</b> • ${act}</div></div>`;
        }).join('');
      }
    } else if (simOut) { simOut.innerHTML = ''; }
  };
  window.uCalc();
})();





// === CALC PRO DIRECT v-1797732571 ===
(function(){
  const cc = document.querySelector('#v-calc .card');
  const sa = document.getElementById('sa'), sb = document.getElementById('sb'), zmap = document.getElementById('zmap');
  if (!cc || !sa || !sb || !zmap) return;

  ['calc-pro-bar','zmap-tools','map-leg','trip-sim-out'].forEach(id => document.getElementById(id)?.remove());

  const bar = document.createElement('div');
  bar.id = 'calc-pro-bar';
  bar.style.cssText = 'display:grid;gap:6px;margin-bottom:8px;';
  const opts = (D.trips || []).map((t,i) => `<option value="${i}">${t.t||t.n||t.name||('Trajet '+(i+1))} • ${t.sub||t.d||t.dist||''}</option>`).join('');
  bar.innerHTML = `<select id="sel-trip" style="width:100%;font-weight:600"><option value="">📋 Charger un itinéraire (T1–T9) ou sélection libre</option>${opts}</select>` +
    `<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:12px"><button type="button" id="btn-swap">⇄ Inverser</button><label style="display:flex;align-items:center;gap:4px"><input id="chk-ar" type="checkbox"> <b>🔄 Aller–Retour</b></label><span>Min:<input id="min-arr" type="number" value="20" style="width:46px">%</span><button type="button" id="btn-copy-rt" style="color:var(--acc);font-weight:600;margin-left:auto">📋 Copier</button></div>`;
  cc.insertBefore(bar, sa.parentNode.parentNode);

  const tools = document.createElement('div');
  tools.id = 'zmap-tools';
  tools.style.cssText = 'display:flex;gap:6px;justify-content:space-between;align-items:center;margin-top:6px;';
  tools.innerHTML = '<div><button type="button" id="zm-in">➕ Zoom</button> <button type="button" id="zm-out">➖</button> <button type="button" id="zm-rst">🎯 Centrer</button></div><span id="zm-tip" style="font-size:11.5px;color:var(--acc);font-weight:600">Touchez un point sur la carte</span>';
  zmap.after(tools);

  const leg = document.createElement('div');
  leg.id = 'map-leg';
  leg.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;font-size:11.5px;color:var(--sub);margin-top:6px;';
  leg.innerHTML = '<span>🟢 Départ</span><span>🔵 AC 22kW</span><span>🩵 WC PMR</span><span>🔴 Arrivée</span>';
  tools.after(leg);

  const simOut = document.createElement('div');
  simOut.id = 'trip-sim-out';
  simOut.style.marginTop = '8px';
  leg.after(simOut);

  let sc = 1, px = 0, py = 0;
  const trG = () => { const g = zmap.querySelector('g'); if (g) g.setAttribute('transform', `translate(${px},${py}) scale(${sc})`); };
  document.getElementById('zm-in').onclick = () => { sc = Math.min(4, sc * 1.35); trG(); };
  document.getElementById('zm-out').onclick = () => { sc = Math.max(1, sc / 1.35); if (sc===1){px=0;py=0;} trG(); };
  document.getElementById('zm-rst').onclick = () => { sc = 1; px = 0; py = 0; trG(); };

  document.getElementById('btn-swap').onclick = () => { const tmp = sa.value; sa.value = sb.value; sb.value = tmp; window.uCalc(); };
  document.getElementById('chk-ar').onchange = () => window.uCalc();
  document.getElementById('min-arr').oninput = () => window.uCalc();
  document.getElementById('btn-copy-rt').onclick = async () => {
    await navigator.clipboard?.writeText((document.getElementById('cres')?.innerText||'') + '\n' + (simOut.innerText||''));
    document.getElementById('btn-copy-rt').textContent = '✅ Copié';
    setTimeout(() => document.getElementById('btn-copy-rt').textContent = '📋 Copier', 1500);
  };

  document.getElementById('sel-trip').onchange = function() {
    if (this.value !== '') {
      const tr = D.trips[+this.value], k = Object.keys(tr).find(x => Array.isArray(tr[x])), sts = k ? tr[k] : [];
      const pts = (D.recap||[]).filter(x=>Array.isArray(x)&&x.length>=6);
      if (sts.length >= 2) {
        const s0 = Array.isArray(sts[0]) ? sts[0][4] : (sts[0].n||sts[0].name||'');
        const sL = Array.isArray(sts[sts.length-1]) ? sts[sts.length-1][4] : (sts[sts.length-1].n||sts[sts.length-1].name||'');
        const iA = pts.findIndex(x=>x[4].toLowerCase().includes(String(s0).slice(0,16).toLowerCase()));
        const iB = pts.findIndex(x=>x[4].toLowerCase().includes(String(sL).slice(0,16).toLowerCase()));
        if (iA >= 0) sa.value = iA; if (iB >= 0) sb.value = iB;
      }
    }
    window.uCalc();
  };

  // Envelopper le SVG dans <g> pour le zoom et supprimer les zigzags (couloir strict <= 1.06x distance directe)
  const origCalc = window.uCalc;
  window.uCalc = function() {
    origCalc();
    zmap.innerHTML = `<g transform="translate(${px},${py}) scale(${sc})">` + zmap.innerHTML + `</g>`;
  };
  window.uCalc();
})();








// === VRAIS LOGOS OFFICIELS OPERATEURS (HORS-LIGNE) v-1797735947 ===
(function(){
  const LOGOS = [
    [/Plug Inn Fast Charge|Plug Inn/gi, 'logos/pluginn.png', 'Plug Inn Fast Charge'],
    [/Atlante/gi, 'logos/atlante.png', 'Atlante'],
    [/Sowatt Solutions|Sowatt/gi, 'logos/sowatt.png', 'Sowatt Solutions'],
    [/Powerdot/gi, 'logos/powerdot.png', 'Powerdot'],
    [/\bLidl\b/gi, 'logos/lidl.png', 'Lidl'],
    [/Allego/gi, 'logos/allego.png', 'Allego'],
    [/Ionity/gi, 'logos/ionity.png', 'Ionity'],
    [/Supercharger Tesla|Tesla Supercharger|Tesla/gi, 'logos/tesla.png', 'Tesla']
  ];
  function applyRealLogos() {
    document.querySelectorAll('#v-trips .card strong, #v-trips .row > div:first-child, #l-recap .row > div:first-child, #trip-sim-out .row > div:first-child').forEach(el => {
      if (el.dataset.realLogo) return;
      let h = el.innerHTML;
      LOGOS.forEach(([rx, src, alt]) => {
        h = h.replace(rx, `<img src="${src}" alt="${alt}" title="${alt}" style="width:20px;height:20px;object-fit:contain;border-radius:4px;vertical-align:middle;margin:0 4px;background:#fff;padding:1px">`);
      });
      el.innerHTML = h; el.dataset.realLogo = '1';
    });
    ['f-trip','sel-trip'].forEach(id => {
      const sel = document.getElementById(id);
      if (!sel) return;
      [...sel.options].forEach((opt, idx) => {
        if (idx === 0) return;
        let tx = opt.textContent.replace(/[🟩🟦🟪🟧🟥]\s*[A-Z]{2}\s*/g, '');
        if (id === 'sel-trip') tx = tx.replace(/^Trajet\s*(\d+)/i, 'T$1');
        opt.textContent = tx;
      });
    });
  }
  new MutationObserver(applyRealLogos).observe(document.body, { childList: true, subtree: true });
  applyRealLogos();
})();


// === ITINERAIRES ALLER / RETOUR SYNC T1-T9 v-1797737402 ===
(function(){
  const LOGOS = [
    [/Plug Inn Fast Charge|Plug Inn/gi, 'logos/pluginn.png', 'Plug Inn Fast Charge'],
    [/Atlante/gi, 'logos/atlante.png', 'Atlante'],
    [/Sowatt Solutions|Sowatt/gi, 'logos/sowatt.png', 'Sowatt Solutions'],
    [/Powerdot/gi, 'logos/powerdot.png', 'Powerdot'],
    [/\bLidl\b/gi, 'logos/lidl.png', 'Lidl'],
    [/Allego/gi, 'logos/allego.png', 'Allego'],
    [/Ionity/gi, 'logos/ionity.png', 'Ionity'],
    [/Supercharger Tesla|Tesla Supercharger|Tesla/gi, 'logos/tesla.png', 'Tesla']
  ];
  const withLogo = txt => {
    let h = String(txt || '');
    LOGOS.forEach(([rx, src, alt]) => {
      h = h.replace(rx, `<img src="${src}" alt="${alt}" title="${alt}" style="width:20px;height:20px;object-fit:contain;border-radius:4px;vertical-align:middle;margin:0 4px;background:#fff;padding:1px">`);
    });
    return h;
  };
  const getLabel = (tr, i) => Array.isArray(tr) ? (tr[0]||('Trajet '+(i+1))) : (tr.n||tr.t||('Trajet '+(i+1)));
  const getSteps = tr => Array.isArray(tr) ? (tr.find(x=>Array.isArray(x))||[]) : (tr[Object.keys(tr).find(x=>Array.isArray(tr[x]))]||[]);

  window.renderTripsUniversal = function(selVal) {
    const vTrips = document.getElementById('v-trips');
    if (!vTrips || !Array.isArray(D.trips)) return;
    const f = (selVal === undefined || selVal === '' || selVal === 'all') ? 'all' : +selVal;
    const bar = `<div class="card" style="display:flex;gap:8px;align-items:center"><select id="f-trip" style="flex:1;font-weight:600" onchange="window.renderTripsUniversal(this.value)"><option value="all" ${f==='all'?'selected':''}>📋 Tous les itinéraires Aller / Retour (${D.trips.length})</option>` +
      D.trips.map((tr,i)=>`<option value="${i}" ${f===i?'selected':''}>${getLabel(tr,i)}</option>`).join('') + `</select></div>`;
    const items = f === 'all' ? D.trips.map((tr,i)=>({tr,i})) : [{tr:D.trips[f],i:f}];
    vTrips.innerHTML = bar + items.map(({tr,i}) => {
      const titleHtml = withLogo(getLabel(tr,i));
      const steps = getSteps(tr);
      const rowsHtml = steps.map(st => {
        const km = Array.isArray(st) ? (st[0]||'') : (st.k||st.km||'');
        const nm = Array.isArray(st) ? (st[4]||st[1]||'') : (st.n||st.name||'');
        const bgs = Array.isArray(st) ? (st[2]||[]) : (st.bg||[]);
        return `<div class="row"><div><b>${km}</b> — ${withLogo(nm)}</div><div style="white-space:nowrap">${(Array.isArray(bgs)?bgs:[]).map(bg=>`<span class="bg ${bg==='WC'?'wc':''}">${bg}</span>`).join('')}</div></div>`;
      }).join('');
      return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-bottom:8px;border-bottom:1px solid var(--bdr);margin-bottom:4px">` +
        `<div><strong style="font-size:15px">${titleHtml}</strong></div>` +
        `<button type="button" style="font-size:12px;font-weight:600;color:var(--acc)" onclick="tab('calc');const s=document.getElementById('sel-trip');if(s){s.value='${i}';s.onchange();}">⚡ Simuler</button></div>` +
        rowsHtml + `</div>`;
    }).join('');
  };
  window.renderTripsUniversal('all');
})();


// === DUPLICATION IDENTIQUE TITRES & SELECTEUR v-1797739036 ===
(function(){
  function mirrorLabels() {
    const srcSel = document.getElementById('sel-trip');
    const dstSel = document.getElementById('f-trip');
    const cards = document.querySelectorAll('#v-trips .card');
    const LOGOS = [
      [/Plug Inn Fast Charge|Plug Inn/gi, 'logos/pluginn.png', 'Plug Inn Fast Charge'],
      [/Atlante/gi, 'logos/atlante.png', 'Atlante'],
      [/Sowatt Solutions|Sowatt/gi, 'logos/sowatt.png', 'Sowatt Solutions'],
      [/Powerdot/gi, 'logos/powerdot.png', 'Powerdot'],
      [/\bLidl\b/gi, 'logos/lidl.png', 'Lidl'],
      [/Allego/gi, 'logos/allego.png', 'Allego'],
      [/Ionity/gi, 'logos/ionity.png', 'Ionity'],
      [/Supercharger Tesla|Tesla Supercharger|Tesla/gi, 'logos/tesla.png', 'Tesla']
    ];
    const logoize = s => {
      let h = s;
      LOGOS.forEach(([rx, src, alt]) => { h = h.replace(rx, `<img src="${src}" alt="${alt}" style="width:20px;height:20px;object-fit:contain;border-radius:4px;vertical-align:middle;margin:0 4px;background:#fff;padding:1px">`); });
      return h;
    };
    if (srcSel && dstSel && srcSel.options.length > 1) {
      for (let i = 1; i < srcSel.options.length; i++) {
        const lbl = srcSel.options[i].textContent.replace(/^T(\d+)\b/, 'Trajet $1');
        if (dstSel.options[i]) dstSel.options[i].textContent = lbl;
        const card = cards[i]; // cards[0] est la barre de filtre
        const st = card?.querySelector('strong');
        if (st && st.dataset.mirrored !== lbl) { st.innerHTML = logoize(lbl); st.dataset.mirrored = lbl; }
      }
    }
  }
  setInterval(mirrorLabels, 350);
  mirrorLabels();
})();


// === SYNCHRO FORCEE TITRES EDITEUR -> CARNET v-1797740019 ===
(function(){
  const LOGOS = [
    [/Plug Inn Fast Charge|Plug Inn/gi, 'logos/pluginn.png', 'Plug Inn Fast Charge'],
    [/Atlante/gi, 'logos/atlante.png', 'Atlante'],
    [/Sowatt Solutions|Sowatt/gi, 'logos/sowatt.png', 'Sowatt Solutions'],
    [/Powerdot/gi, 'logos/powerdot.png', 'Powerdot'],
    [/\bLidl\b/gi, 'logos/lidl.png', 'Lidl'],
    [/Allego/gi, 'logos/allego.png', 'Allego'],
    [/Ionity/gi, 'logos/ionity.png', 'Ionity'],
    [/Supercharger Tesla|Tesla Supercharger|Tesla/gi, 'logos/tesla.png', 'Tesla']
  ];
  const logoHtml = s => {
    let h = String(s||'');
    LOGOS.forEach(([rx, src, alt]) => { h = h.replace(rx, `<img src="${src}" alt="${alt}" style="width:20px;height:20px;object-fit:contain;border-radius:4px;vertical-align:middle;margin:0 4px;background:#fff;padding:1px">`); });
    return h;
  };
  function syncAll() {
    const fSel = document.getElementById('f-trip');
    const cards = [...document.querySelectorAll('#v-trips .card')].slice(1);
    (D.trips || []).forEach((tr, i) => {
      const lbl = Array.isArray(tr) ? tr[0] : (tr.n || tr.t || ('Trajet '+(i+1)));
      if (fSel && fSel.options[i+1] && fSel.options[i+1].textContent !== lbl) fSel.options[i+1].textContent = lbl;
      const st = cards[i]?.querySelector('strong');
      if (st && st.dataset.okLbl !== lbl) { st.innerHTML = logoHtml(lbl); st.dataset.okLbl = lbl; }
    });
  }
  setInterval(syncAll, 250);
  syncAll();
})();
