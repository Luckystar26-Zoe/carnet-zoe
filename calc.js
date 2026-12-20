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
