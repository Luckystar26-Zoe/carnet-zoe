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
  window.uCalc();
})();