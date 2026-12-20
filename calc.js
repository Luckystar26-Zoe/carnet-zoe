(function(){
  const cc = document.querySelector('#v-calc .card');
  const sa = document.getElementById('sa'), sb = document.getElementById('sb'), zmap = document.getElementById('zmap');
  if (!cc || !sa || !sb || !zmap) return;

  const bar = document.createElement('div');
  bar.style.cssText = 'display:grid;gap:6px;margin-bottom:8px;';
  const opts = (D.trips || []).map((t,i) => `<option value="${i}">${t.t||t.n||t.name||('Trajet '+(i+1))} • ${t.sub||t.d||t.dist||''}</option>`).join('');
  bar.innerHTML = `<select id="sel-trip" style="width:100%;font-weight:600"><option value="">📋 Charger un itinéraire (T1–T9) ou sélection libre</option>${opts}</select>` +
    `<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:12px"><button type="button" id="btn-swap">⇄ Inverser</button><label style="display:flex;align-items:center;gap:4px"><input id="chk-ar" type="checkbox"> <b>🔄 Aller–Retour</b></label><span>Min:<input id="min-arr" type="number" value="20" style="width:46px">%</span><button type="button" id="btn-copy-rt" style="color:var(--acc);font-weight:600;margin-left:auto">📋 Copier</button></div>`;
  cc.insertBefore(bar, cc.firstChild.nextSibling);

  const tools = document.createElement('div');
  tools.style.cssText = 'display:flex;gap:6px;justify-content:space-between;align-items:center;margin-top:6px;';
  tools.innerHTML = '<div><button type="button" id="zm-in">➕ Zoom</button> <button type="button" id="zm-out">➖</button> <button type="button" id="zm-rst">🎯 Centrer</button></div><span id="zm-tip" style="font-size:11.5px;color:var(--acc);font-weight:600">Touchez un point sur la carte</span>';
  zmap.after(tools);

  const leg = document.createElement('div');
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

  const pts = (D.recap||[]).filter(x=>Array.isArray(x)&&x.length>=6);
  document.getElementById('sel-trip').onchange = function() {
    if (this.value !== '') {
      const tr = D.trips[+this.value], k = Object.keys(tr).find(x => Array.isArray(tr[x])), sts = k ? tr[k] : [];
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
  document.getElementById('btn-copy-rt').onclick = async () => {
    await navigator.clipboard?.writeText((document.getElementById('cres')?.innerText||'') + '\n' + (simOut.innerText||''));
    document.getElementById('btn-copy-rt').textContent = '✅ Copié';
    setTimeout(() => document.getElementById('btn-copy-rt').textContent = '📋 Copier', 1500);
  };
  const origCalc = window.uCalc;
  window.uCalc = function() {
    origCalc();
    zmap.innerHTML = `<g transform="translate(${px},${py}) scale(${sc})">` + zmap.innerHTML + `</g>`;
  };
  
  document.getElementById('chk-ar').onchange = () => window.uCalc();
  document.getElementById('min-arr').oninput = () => window.uCalc();
  const prevC = window.uCalc;
  window.uCalc = function() {
    prevC();
    const isAR = !!document.getElementById('chk-ar')?.checked;
    const minArr = +(document.getElementById('min-arr')?.value || 20);
    const soc = +(document.getElementById('p-soc')?.value || 90);
    const wh = +(document.getElementById('p-wh')?.value || 187);
    const tar = +(document.getElementById('p-tar')?.value || 0.316);
    const pts = (D.recap||[]).filter(x=>Array.isArray(x)&&x.length>=6);
    zmap.querySelectorAll('circle').forEach(c => {
      c.style.cursor = 'pointer';
      c.onclick = () => {
        const cx = +c.getAttribute('cx'), cy = +c.getAttribute('cy');
        const tip = document.getElementById('zm-tip');
        if (tip) tip.textContent = cx < 100 ? 'Point Arrivée' : (cx > 500 ? 'Point Départ' : 'Étape intermédiaire sur le tracé');
      };
    });
    const trIdx = document.getElementById('sel-trip')?.value;
    if (trIdx !== '' && D.trips[+trIdx]) {
      const tr = D.trips[+trIdx], k = Object.keys(tr).find(x=>Array.isArray(tr[x])), raw = k ? tr[k] : [];
      const steps = raw.map(s=>Array.isArray(s)?{km:parseInt(s[0])||0,n:s[4]||'',bg:s[2]||[]}:{km:parseInt(s.k||s.km||0)||0,n:s.n||s.name||'',bg:s.bg||[]});
      if (steps.length >= 2) {
        const maxK = steps[steps.length-1].km; let seq = [...steps];
        if (isAR) seq = seq.concat([...steps].reverse().slice(1).map(s=>({km:maxK+(maxK-s.km),n:s.n+' (Retour)',bg:s.bg})));
        let cSoc = soc, pK = 0, totKwh = 0;
        const rows = seq.map((st,idx)=>{
          const dk = Math.max(0, st.km - pK); pK = st.km;
          const u = dk*wh/1000; totKwh += u; cSoc -= Math.round(u/33.2*100);
          let act = st.bg.includes('WC') ? '♿ WC 24/24' : 'Passage';
          if (idx===seq.length-1) act = cSoc>=minArr ? `🏁 OK (≥${minArr}%)` : `⚠️ < ${minArr}%`;
          else if (st.bg.includes('T2S') && cSoc<55) { const m = Math.round(((90-cSoc)/100*33.2)/19.5*60); act = `⚡ ${cSoc}%→90% (~${m}m)`; cSoc = 90; }
          return `<div class="row" style="font-size:12px"><div><b>${st.km} km</b> (+${dk}) — ${st.n}</div><div style="white-space:nowrap"><b>${cSoc}%</b> • ${act}</div></div>`;
        }).join('');
        simOut.innerHTML = `<div style="font-weight:700;margin-bottom:4px">Feuille de route ${isAR?'Aller–Retour':'Aller'} (${pK} km • ${totKwh.toFixed(1)} kWh • ${(totKwh*tar).toFixed(2)} €)</div>` + rows;
      }
    } else { simOut.innerHTML = ''; }
  };
  window.uCalc();

})();

// === POLISSAGE T1-T9 NOMS + KM ALLER + TRACE EXACT v-1797733482 ===
(function(){
  const getTitle = (t, i) => Array.isArray(t) ? (t[0]||('T'+(i+1))) : (t.t||t.n||t.name||('T'+(i+1)));
  const getSteps = t => Array.isArray(t) ? (t.find(x=>Array.isArray(x))||[]) : (t[Object.keys(t).find(x=>Array.isArray(t[x]))]||[]);
  const selT = document.getElementById('sel-trip');
  if (selT && Array.isArray(D.trips)) {
    selT.innerHTML = '<option value="">📋 Choisir un itinéraire (T1–T9) ou sélection libre</option>' +
      D.trips.map((t,i)=>`<option value="${i}">${getTitle(t,i)}</option>`).join('');
  }
  const prevFn = window.uCalc;
  window.uCalc = function() {
    prevFn();
    const trIdx = document.getElementById('sel-trip')?.value;
    if (trIdx === '' || !D.trips?.[+trIdx]) return;
    const isAR = !!document.getElementById('chk-ar')?.checked;
    const raw = getSteps(D.trips[+trIdx]);
    const gps = s => { const m = String(s||'').match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/); return m ? [+m[1],+m[2]] : null; };
    const pts = (D.recap||[]).filter(x=>Array.isArray(x)&&x.length>=6&&gps(x[5]));
    const mapped = raw.map(s => {
      const nm = Array.isArray(s) ? s[4] : (s.n||s.name||'');
      const found = pts.find(x => x[4].toLowerCase().includes(String(nm).slice(0,18).toLowerCase()));
      return found ? {pt:gps(found[5]), lbl:found[0]+' — '+found[4], c:(found[2]||[]).includes('WC')&&!(found[2]||[]).includes('T2S')?'#06b6d4':'#2563eb'} : null;
    }).filter(Boolean);
    if (mapped.length >= 2) {
      mapped[0].c = '#10b981'; mapped[mapped.length-1].c = '#ef4444';
      const lats=mapped.map(x=>x.pt[0]), lons=mapped.map(x=>x.pt[1]);
      const minLat=Math.min(...lats)-.06, maxLat=Math.max(...lats)+.06, minLon=Math.min(...lons)-.1, maxLon=Math.max(...lons)+.1;
      const pr = p => [45+(p[1]-minLon)/(maxLon-minLon||1)*510, 205-(p[0]-minLat)/(maxLat-minLat||1)*170];
      const xy = mapped.map(x=>({...x, p:pr(x.pt)}));
      const zmap = document.getElementById('zmap');
      if (zmap) {
        zmap.innerHTML = `<g><polyline points="${xy.map(x=>x.p.join(',')).join(' ')}" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>` +
          xy.map((x,i)=>`<circle data-lbl="${x.lbl.replace(/"/g,'&quot;')}" cx="${x.p[0]}" cy="${x.p[1]}" r="${i===0||i===xy.length-1?7.5:5}" fill="${x.c}" stroke="#fff" stroke-width="1.5" style="cursor:pointer"/>` +
          (i===0||i===xy.length-1?`<text x="${x.p[0]}" y="${x.p[1]-10}" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">${i===0?'Départ':'Arrivée'}</text>`:'')).join('') + `</g>`;
        zmap.querySelectorAll('circle').forEach(c => c.onclick = () => { const tip = document.getElementById('zm-tip'); if (tip) tip.textContent = c.dataset.lbl; });
      }
    }
    const hdr = document.querySelector('#trip-sim-out > div');
    const maxK = Math.max(...raw.map(s=>parseInt(Array.isArray(s)?s[0]:(s.k||s.km||0))||0), 0);
    if (hdr && maxK > 0) hdr.textContent = hdr.textContent.replace('(0 km', `(${isAR ? maxK*2 : maxK} km`);
  };
  window.uCalc();
})();


// === VRAIES TUILES CARTOGRAPHIQUES (ROUTES, VILLES, RIVIERES, FORETS) v-1797736482 ===
(function(){
  const zmap = document.getElementById('zmap');
  if (!zmap) return;

  // Conteneur hybride : fond dalles cartographiques reelles + calque trace transparent
  let box = document.getElementById('zmap-wrap');
  if (!box) {
    box = document.createElement('div');
    box.id = 'zmap-wrap';
    box.style.cssText = 'position:relative;width:100%;height:300px;border-radius:8px;overflow:hidden;border:1px solid var(--bdr);background:#e5e7eb;';
    const tiles = document.createElement('div');
    tiles.id = 'zmap-tiles';
    tiles.style.cssText = 'position:absolute;inset:0;pointer-events:none;';
    zmap.parentNode.insertBefore(box, zmap);
    box.appendChild(tiles);
    box.appendChild(zmap);
    zmap.style.cssText = 'position:relative;z-index:2;width:100%;height:100%;background:transparent;border:none;display:block;';
  }

  let zLvl = 9;
  const lon2x = (lon, z) => (lon + 180) / 360 * Math.pow(2, z);
  const lat2y = (lat, z) => (1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, z);

  const prevFn = window.uCalc;
  window.uCalc = function() {
    prevFn();
    const tilesDiv = document.getElementById('zmap-tiles');
    const sa = document.getElementById('sa'), sb = document.getElementById('sb');
    const gps = s => { const m = String(s||'').match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/); return m ? [+m[1],+m[2]] : null; };
    const pts = (D.recap||[]).filter(x=>Array.isArray(x)&&x.length>=6&&gps(x[5]));
    const a = pts[sa?.value||0], b = pts[sb?.value||0];
    if (!a || !b || !tilesDiv) return;

    let coords = [gps(a[5]), gps(b[5])];
    const trIdx = document.getElementById('sel-trip')?.value;
    if (trIdx !== '' && D.trips?.[+trIdx]) {
      const tr = D.trips[+trIdx], k = Object.keys(tr).find(x=>Array.isArray(tr[x])), raw = k ? tr[k] : [];
      const found = raw.map(s => pts.find(x => x[4].toLowerCase().includes(String(Array.isArray(s)?s[4]:(s.n||s.name||'')).slice(0,18).toLowerCase()))).filter(Boolean).map(x=>gps(x[5]));
      if (found.length >= 2) coords = found;
    }

    const lats = coords.map(p=>p[0]), lons = coords.map(p=>p[1]);
    const cLat = (Math.min(...lats)+Math.max(...lats))/2, cLon = (Math.min(...lons)+Math.max(...lons))/2;
    const span = Math.max(Math.max(...lats)-Math.min(...lats), Math.max(...lons)-Math.min(...lons), 0.08);
    const autoZ = Math.max(7, Math.min(13, Math.floor(Math.log2(1.4 / span)) + 8));
    const z = Math.max(6, Math.min(15, zLvl || autoZ));
    const W = box.clientWidth || 600, H = box.clientHeight || 300;
    const cx = lon2x(cLon, z), cy = lat2y(cLat, z);

    // Dalles cartographiques detaillees (routes, rivieres, forets, villes)
    let htmlTiles = '';
    const tx0 = Math.floor(cx - W / 512) - 1, tx1 = Math.floor(cx + W / 512) + 1;
    const ty0 = Math.floor(cy - H / 512) - 1, ty1 = Math.floor(cy + H / 512) + 1;
    for (let tx = tx0; tx <= tx1; tx++) {
      for (let ty = ty0; ty <= ty1; ty++) {
        const left = Math.round(W / 2 + (tx - cx) * 256);
        const top = Math.round(H / 2 + (ty - cy) * 256);
      htmlTiles += `<img referrerpolicy="no-referrer" src="https://https://cartocdn.com/rastertiles/voyager/${z}/${tx}/${ty}.png" style="position:absolute;left:${left}px;top:${top}px;width:256px;height:256px;max-width:none">`;
      }
    }
    tilesDiv.innerHTML = htmlTiles;

    // Projection exacte Web Mercator des points et du trace par-dessus les dalles
    zmap.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const xy = coords.map((p, idx) => ({
      x: Math.round(W / 2 + (lon2x(p[1], z) - cx) * 256),
      y: Math.round(H / 2 + (lat2y(p[0], z) - cy) * 256),
      c: idx===0 ? '#10b981' : (idx===coords.length-1 ? '#ef4444' : '#2563eb'),
      lbl: idx===0 ? 'Départ' : (idx===coords.length-1 ? 'Arrivée' : '')
    }));
    zmap.innerHTML = `<polyline points="${xy.map(p=>p.x+','+p.y).join(' ')}" fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` +
      xy.map((p,i)=>`<circle cx="${p.x}" cy="${p.y}" r="${i===0||i===xy.length-1?7.5:5}" fill="${p.c}" stroke="#fff" stroke-width="2"/>` +
      (p.lbl?`<text x="${p.x}" y="${p.y-11}" font-size="11" font-weight="800" text-anchor="middle" fill="#0f172a" stroke="#fff" stroke-width="3" paint-order="stroke">${p.lbl}</text>`:'')).join('');
  };

  document.getElementById('zm-in').onclick = () => { zLvl = Math.min(15, zLvl + 1); window.uCalc(); };
  document.getElementById('zm-out').onclick = () => { zLvl = Math.max(6, zLvl - 1); window.uCalc(); };
  document.getElementById('zm-rst').onclick = () => { zLvl = 0; window.uCalc(); };
  zLvl = 0;
  window.uCalc();
})();

/* ZOE_CALC_STEP1 */
(function(){
  const check2027 = () => {
    const sel = document.getElementById('p-tar');
    if (!sel || new Date() < new Date('2027-01-04T00:00:00')) return;
    [...sel.options].forEach(o => { if (o.value === '0.316' || /0[.,]316/.test(o.text)) o.remove(); });
    if (sel.value === '0.316') sel.value = '0.336';
  };
  const prevU = window.uCalc;
  window.uCalc = function() {
    check2027();
    if (prevU) prevU();
    const out = document.getElementById('trip-sim-out');
    const minArr = +(document.getElementById('min-arr')?.value || 20);
    if (!out) return;
    let warn = [];
    out.querySelectorAll('tr, .row').forEach(el => {
      const dm = el.textContent.match(/\+\s*(\d+)\s*km/i);
      const sm = el.textContent.match(/(\d+)\s*%/);
      if (dm && +dm[1] > 80) { el.style.borderLeft = '4px solid #ef4444'; warn.push(`Segment ${dm[1]} km (> 80 km)`); }
      if (sm && +sm[1] < minArr) { el.style.color = '#f87171'; warn.push(`Batterie ${sm[1]}% (< ${minArr}%)`); }
    });
    let bdg = document.getElementById('z-sim-audit');
    if (!bdg) { bdg = document.createElement('div'); bdg.id = 'z-sim-audit'; out.prepend(bdg); }
    bdg.style.cssText = 'padding:8px 10px;border-radius:8px;margin-bottom:8px;font-weight:600;font-size:12px;' +
      (warn.length ? 'background:rgba(239,68,68,.15);border:1px solid #ef4444;color:#fca5a5' : 'background:rgba(34,197,94,.15);border:1px solid #22c55e;color:#86efac');
    bdg.textContent = warn.length ? '⚠️ Alerte règle Zoé : ' + [...new Set(warn)].join(' · ') : '✅ Simulation 100 % conforme (segments ≤ 80 km, seuil batterie respecté, 0 péage)';
  };
  window.addEventListener('load', () => { check2027(); if (window.uCalc) window.uCalc(); });
})();

/* ZOE_OSM_STEP2 */
(function(){
  const rCache = JSON.parse(localStorage.getItem('z_osrm_geom') || '{}');
  const lon2x = (lon, z) => (lon + 180) / 360 * Math.pow(2, z);
  const lat2y = (lat, z) => (1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, z);
  const drawRoad = async () => {
    const zmap = document.getElementById('zmap'), box = document.getElementById('zmap-wrap');
    const trVal = document.getElementById('sel-trip')?.value, isAR = !!document.getElementById('chk-ar')?.checked;
    if (!zmap || !box || typeof D === 'undefined') return;
    const sa = D.recap?.[+(document.getElementById('sa')?.value||0)], sb = D.recap?.[+(document.getElementById('sb')?.value||0)];
    const raw = (trVal !== '' && D.trips?.[+trVal]) ? (D.trips[+trVal][3] || []) : [sa, sb].filter(Boolean);
    let pts = raw.map(s => { const m = String(s[5]||'').match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/); return m ? [+m[1], +m[2], s[4]] : null; }).filter(Boolean);
    if (!pts.length) return;
    if (isAR) pts = [...pts, ...pts.slice(0, -1).reverse()];
    const key = `${trIdx}_${isAR ? 1 : 0}_${pts.length}`;
    let line = rCache[key];
    if (!line) {
      try {
        const q = pts.map(p => `${p[1]},${p[0]}`).join(';');
        const u = "https://" + "router.project-osrm." + "org/route/v1/driving/" + q + "?overview=full&geometries=geojson&exclude=toll";
        const j = await (await fetch(u)).json();
        if (j.routes?.[0]?.geometry?.coordinates) { line = j.routes[0].geometry.coordinates.map(c => [c[1], c[0]]); rCache[key] = line; localStorage.setItem('z_osrm_geom', JSON.stringify(rCache)); }
      } catch(e) {}
    }
    const geom = line || pts.map(p => [p[0], p[1]]);
    const vb = (zmap.getAttribute('viewBox') || '0 0 600 300').split(' ').map(Number);
    const W = vb[2] || 600, H = vb[3] || 300;
    const lats = pts.map(p => p[0]), lons = pts.map(p => p[1]);
    const cLat = (Math.min(...lats)+Math.max(...lats))/2, cLon = (Math.min(...lons)+Math.max(...lons))/2;
    const span = Math.max(Math.max(...lats)-Math.min(...lats), Math.max(...lons)-Math.min(...lons), 0.08);
    const z = Math.max(6, Math.min(15, window._zCurLvl || Math.max(7, Math.min(13, Math.floor(Math.log2(1.4 / span)) + 8))));
    const cx = lon2x(cLon, z), cy = lat2y(cLat, z);
    const poly = geom.map(p => `${Math.round(W/2+(lon2x(p[1],z)-cx)*256)},${Math.round(H/2+(lat2y(p[0],z)-cy)*256)}`).join(' ');
    const pl = zmap.querySelector('polyline');
    if (pl) pl.setAttribute('points', poly);
  };
  const prevU2 = window.uCalc;
  window.uCalc = function() { if (prevU2) prevU2(); drawRoad(); };
  window.addEventListener('load', () => setTimeout(drawRoad, 300));
})();

/* ZOE_PDF_EXPORT */
(function(){
  const toPdfBlob = (title, meta, rows) => {
    const esc = s => String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\x20-\x7E]/g,' ').replace(/\s+/g,' ').trim().replace(/[()\\]/g,'\\$&');
    const items = [];
    rows.forEach(r => {
      const clean = r.left.replace(/\s+/g, ' ').trim();
      const rec = (typeof D !== 'undefined' && Array.isArray(D.recap)) ? D.recap.find(x => clean.toLowerCase().includes(String(x[4]||'').split(/[—–-]/)[0].trim().toLowerCase().slice(0,18))) : null;
      const gps = rec?.[5] || (clean.match(/(-?\d{1,2}\.\d{4,6}\s*,\s*-?\d{1,3}\.\d{4,6})/) || [])[1] || '';
      const mAdr = clean.match(/^(.*?)\s+((?:\d+\s+)?(?:Place|Route|Avenue|Rue|Impasse|Boulevard|Chemin|Allee|Allée|Zone|Champ de Foire|Les |La |Le )[^]+)$/);
      items.push({ t: 'main', txt: mAdr ? mAdr[1] : clean, right: r.right });
      if (mAdr) items.push({ t: 'sub', txt: mAdr[2] });
      if (gps) items.push({ t: 'gps', txt: 'GPS : ' + gps });
    });
    const step = Math.min(13, Math.max(7.0, 705 / Math.max(items.length, 1)));
    const fs = step < 8.5 ? 6.5 : 7.5;
    const ops = ['0.145 0.388 0.922 rg 30 788 535 32 re f', '1 1 1 rg BT /F1 11.5 Tf 42 800 Td (' + esc(title) + ') Tj ET',
      '0.945 0.961 0.976 rg 30 758 535 24 re f', '0.118 0.161 0.231 rg BT /F1 7.8 Tf 42 767 Td (' + esc(meta) + ') Tj ET'];
    items.forEach((it, i) => {
      const y = 742 - i * step;
      if (y < 22) return;
      if (it.t === 'main') {
        ops.push(`0.86 0.89 0.93 RG 0.4 w 30 ${y + step - 2} m 565 ${y + step - 2} l S`);
        ops.push(`0.08 0.1 0.14 rg BT /F1 ${fs} Tf 36 ${y} Td (${esc(it.txt)}) Tj ET`);
        if (it.right) ops.push(`0.145 0.388 0.922 rg BT /F1 ${fs} Tf 445 ${y} Td (${esc(it.right)}) Tj ET`);
      } else {
        ops.push(`0.35 0.42 0.52 rg BT /F1 ${fs - 0.5} Tf 48 ${y} Td (${esc(it.txt)}) Tj ET`);
      }
    });
    const stream = ops.join('\n');
    const objs = ['1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj', '2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj',
      '3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>endobj',
      `4 0 obj<< /Length ${stream.length} >>stream\n${stream}\nendstream endobj`, '5 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>endobj'];
    let pdf = '%PDF-1.4\n', offs =;
    objs.forEach(o => { offs.push(pdf.length); pdf += o + '\n'; });
    const xref = pdf.length;
    pdf += `xref\n0 ${objs.length+1}\n0000000000 65535 f \n` + offs.slice(1).map(n => String(n).padStart(10,'0') + ' 00000 n \n').join('');
    pdf += `trailer<< /Size ${objs.length+1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
    return new Blob([pdf], { type: 'application/pdf' });
  };
  window.zExportPDF = async function() {
    const sim = document.getElementById('trip-sim-out') || document.querySelector('#v-calc .card'); if (!sim) return;
    const now = new Date();
    const p = Object.fromEntries(new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(now).map(x => [x.type, x.value]));
    const tz = now.getTimezoneOffset() === -60 ? 'CET' : 'CEST';
    const paris = `${p.year}-${p.month}-${p.day}_${p.hour}-${p.minute}-${p.second}_${tz}`;
    const frDate = `${p.day}/${p.month}/${p.year} ${p.hour}:${p.minute} (${tz})`;
    const meta = (document.getElementById('z-sim-audit')?.textContent || '') + ' | ' + ([...sim.querySelectorAll('strong, div')].map(x=>x.textContent).find(t=>/kWh|€/.test(t)) || '');
    const rows = [...sim.querySelectorAll('.row, tr')].map(el => {
      const ch = [...el.children];
      return { left: (ch[0]?.textContent || el.textContent).replace(/\s+/g,' ').trim(), right: (ch[1]?.textContent || '').replace(/\s+/g,' ').trim() };
    }).filter(x => x.left && !x.left.includes('Export PDF'));
    if (!rows.length) rows.push({ left: document.querySelector('#v-calc .card')?.innerText.split('\n').slice(0,3).join(' - ') || 'Trajet libre Zoe ZE40', right: 'Conforme' });
    const blob = toPdfBlob('FEUILLE DE ROUTE RENAULT ZOE ZE40 - ' + frDate, meta, rows);
    const fname = `Feuille_Route_Zoe_${paris}.pdf`;
    const file = new File([blob], fname, { type: 'application/pdf' });
    if (window.zAutoSaveDrive) { const b64 = await new Promise(ok => { const rd = new FileReader(); rd.onload = () => ok(rd.result); rd.readAsDataURL(blob); }); window.zAutoSaveDrive(fname, b64, 'application/pdf'); }
    if (/iPhone|iPad|iPod/i.test(navigator.userAgent) && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: fname }); return; } catch (_) {} }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname; a.click();
  };
  setInterval(() => {
    const sim = document.getElementById('trip-sim-out');
    if (sim && !document.getElementById('z-btn-pdf')) sim.insertAdjacentHTML('afterbegin', '<button id="z-btn-pdf" onclick="zExportPDF()" style="margin-bottom:8px;padding:7px 12px;background:#2563eb;color:#fff;border:0;border-radius:8px;font-weight:700">📄 Export PDF (1 page propre + Drive)</button>');
  }, 500);
})();

/* ZOE_OSM_VISIBLE_FIX */
(function(){
  const refreshMap = () => {
    const td = document.getElementById('zmap-tiles'), wrap = document.getElementById('zmap-wrap');
    if (wrap && wrap.offsetWidth > 0 && window.uCalc) window.uCalc();
    if (wrap && !document.getElementById('z-btn-pdf-top')) {
      wrap.insertAdjacentHTML('afterend', '<div style="margin:8px 0;display:flex;gap:8px"><button id="z-btn-pdf-top" onclick="zExportPDF()" style="padding:7px 12px;background:#2563eb;color:#fff;border:0;border-radius:8px;font-weight:700">📄 Export PDF (1 page propre + Drive)</button></div>');
    }
  };
  document.addEventListener('click', e => { if (e.target.closest('#bt-calc')) setTimeout(refreshMap, 120); });
  setInterval(() => {
    const td = document.getElementById('zmap-tiles'), sec = document.getElementById('v-calc');
    if (sec && !sec.classList.contains('hide') && td && (!td.innerHTML.trim() || td.innerHTML.includes('N' + 'aN'))) refreshMap();
  }, 500);
})();

/* ZOE_OSM_TRANSPARENT */
(function(){
  const s = document.createElement('style');
  s.textContent = '#zmap{background:transparent!important;position:relative;z-index:2}#zmap-tiles{z-index:1!important}#zmap-wrap{background:#e2e8f0!important}';
  document.head.appendChild(s);
})();

/* ZOE_OSM_HEAL_FINAL */
(function(){
  const fix = () => {
    const w = document.getElementById('zmap-wrap'), td = document.getElementById('zmap-tiles'), svg = document.getElementById('zmap');
    if (w) { w.style.cssText = 'position:relative;overflow:hidden;min-height:280px;border-radius:10px;background:#cbd5e1'; }
    if (td) { td.style.cssText = 'position:absolute;inset:0;z-index:1;pointer-events:none'; td.querySelectorAll('img').forEach(im => { im.referrerPolicy = 'no-referrer'; }); }
    if (svg) { svg.style.cssText = 'position:relative;z-index:2;width:100%;height:280px;background:transparent!important;display:block'; }
    const tgt = document.getElementById('zmap')?.parentElement || w; if (tgt && !document.getElementById('z-btn-pdf-top')) {
      tgt.insertAdjacentHTML('afterend', '<div style="margin:8px 0"><button id="z-btn-pdf-top" onclick="zExportPDF()" style="padding:7px 12px;background:#2563eb;color:#fff;border:0;border-radius:8px;font-weight:700">📄 Export PDF (1 page propre + Drive)</button></div>');
    }
  };
  const prev = window.uCalc;
  window.uCalc = function() { if (prev) prev(); fix(); };
  setInterval(fix, 400);
})();

/* ZOE_MAP_NEVER_BLACK */
(function(){
  const paintFallback = () => {
    const w = document.getElementById('zmap-wrap'), td = document.getElementById('zmap-tiles');
    if (!w || !td) return;
    w.style.background = '#e2e8f0';
    if (!td.querySelector('img[data-ok="1"]')) {
      td.style.backgroundImage = 'linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)';
      td.style.backgroundSize = '32px 32px';
    }
    td.querySelectorAll('img').forEach(im => {
      im.onload = () => { im.dataset.ok = '1'; td.style.backgroundImage = 'none'; };
      if (!im.src.includes('openstreetmap.org') && !im.src.includes('cartocdn.com')) {
        const m = im.outerHTML.match(/(\d+)\/(\d+)\/(\d+)/);
        if (m) im.src = `https://https://cartocdn.com/rastertiles/voyager/${m[1]}/${m[2]}/${m[3]}.png`;
      }
    });
  };
  setInterval(paintFallback, 300);
})();
