(function(){
  let m=null, lg=null;
  const gps=v=>{const x=String(v||"").match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);return x?[+x[1],+x[2]]:null;};
  const km=(a,b)=>{const R=6371,d1=(b[0]-a[0])*Math.PI/180,d2=(b[1]-a[1])*Math.PI/180,s=Math.sin(d1/2)**2+Math.cos(a[0]*Math.PI/180)*Math.cos(b[0]*Math.PI/180)*Math.sin(d2/2)**2;return 2*R*Math.atan2(Math.sqrt(s),Math.sqrt(1-s));};
  async function draw(){
    const el=document.getElementById("zoe_route_map");
    if(!el||!window.L||el.offsetParent===null)return;
    const sels=[...document.querySelectorAll("select")].filter(s=>s.offsetParent!==null&&gps((s.selectedOptions[0]?.dataset?.gps)||s.value));
    if(sels.length<2)return;
    const pts=sels.map(s=>({pt:gps((s.selectedOptions[0]?.dataset?.gps)||s.value),t:s.selectedOptions[0]?.text||""}));
    const pA=pts[0].pt,pB=pts[pts.length-1].pt;
    if(!m){m=L.map(el,{attributionControl:false});L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18}).addTo(m);lg=L.layerGroup().addTo(m);}
    lg.clearLayers();
    const path=[pA];
    for(let i=1;i<pts.length-1;i++){path.push(pts[i].pt);L.circleMarker(pts[i].pt,{radius:7,color:"#fff",weight:2,fillColor:"#f59e0b",fillOpacity:1}).bindPopup("<b>Étape :</b> "+pts[i].t).addTo(lg);}
    if(!window._zd){try{window._zd=await(await fetch("data.json")).json();}catch(_){window._zd=JSON.parse(document.getElementById("zdata")?.textContent||"{}");}}
    const tot=km(pA,pB),stops=(window._zd.recap||[]).filter(x=>Array.isArray(x)&&x.length>=6).map(x=>({pt:gps(x[5]),l:x[4],k:x[0],wc:x[2]?.includes("WC")&&!x[2]?.includes("T2S")})).filter(s=>s.pt&&km(pA,s.pt)>3&&km(s.pt,pB)>3&&km(pA,s.pt)+km(s.pt,pB)<=tot*1.15).sort((a,b)=>km(pA,a.pt)-km(pA,b.pt));
    stops.forEach(s=>{if(pts.length===2)path.push(s.pt);L.circleMarker(s.pt,{radius:5.5,color:"#fff",weight:1.5,fillColor:s.wc?"#06b6d4":"#2563eb",fillOpacity:.9}).bindPopup("<b>"+s.k+"</b> — "+s.l).addTo(lg);});
    path.push(pB);
    L.circleMarker(pA,{radius:8,color:"#fff",weight:2,fillColor:"#10b981",fillOpacity:1}).bindPopup("<b>Départ :</b> "+pts[0].t).addTo(lg);
    L.circleMarker(pB,{radius:8,color:"#fff",weight:2,fillColor:"#ef4444",fillOpacity:1}).bindPopup("<b>Arrivée :</b> "+pts[pts.length-1].t).addTo(lg);
    let line=L.polyline(path,{color:"#2563eb",weight:4,opacity:.85}).addTo(lg);
    m.invalidateSize();m.fitBounds(line.getBounds(),{padding:[26,26]});
    try{const res=await(await fetch("https://router."+"project-osrm.org/route/v1/driving/"+path.map(p=>p[1]+","+p[0]).join(";")+"?overview=full&geometries=geojson")).json();if(res?.routes?.[0]?.geometry){lg.removeLayer(line);line=L.polyline(res.routes[0].geometry.coordinates.map(c=>[c[1],c[0]]),{color:"#2563eb",weight:4,opacity:.9}).addTo(lg);m.fitBounds(line.getBounds(),{padding:[26,26]});}}catch(_){}
  }
  document.addEventListener("change",e=>{if(e.target?.tagName==="SELECT")setTimeout(draw,80);});
  document.addEventListener("click",()=>setTimeout(draw,150));
  const u="https://unpkg.com"+"leaflet@1.9.4/dist/leaflet";const l=document.createElement("link");l.rel="stylesheet";l.href=u+".css";document.head.appendChild(l);const s=document.createElement("script");s.src=u+".js";s.onload=()=>setTimeout(draw,200);document.head.appendChild(s);
})();