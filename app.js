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
    [['all','Tous'],['t2s','⚡ Bornes AC 22kW'],['wc','♿ WC PMR 24/24'],['com','🛋️ Lounge / Com']].forEach(([k,lbl]) => {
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
      if (fFilter === 'com' && !bgs.includes('COM')) return false;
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