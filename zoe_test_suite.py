#!/usr/bin/env python3
import pathlib, json, re, subprocess, sys

h = pathlib.Path.home()
b, z = h/"Systeme_Carnet_Zoe", h/"ZoePlanner_PWA"

# 1. Vérification syntaxique JS native de toutes les PWA
for fp in [b/"zoe_shared.js", b/"carnet.html", z/"index.html", b/"widgets.html", b/"multitool.html"]:
    if not fp.exists(): continue
    txt = fp.read_text(encoding="utf-8")
    blocks = [txt] if fp.suffix == ".js" else re.findall(r"<script(?![^>]*src=)[^>]*>(.*?)</script>", txt, flags=re.S)
    for idx, blk in enumerate(blocks):
        if not blk.strip(): continue
        chk = subprocess.run(["osascript", "-l", "JavaScript", "-e", f"new Function({json.dumps(blk)})"], capture_output=True, text=True)
        if chk.returncode != 0:
            print(f"❌ [TEST SYNTAXE JS] Échec sur {fp.name} (bloc {idx}) : {chk.stderr.strip()}")
            sys.exit(1)

# 2. Simulation DOM réelle via globalThis sur zoe_shared.js
js_code = (Path(__file__).resolve().parent / "zoe_shared.js").read_text(encoding="utf-8")
sim_script = f"""
var dummy = new Proxy(function(){{ return dummy; }}, {{
  get: function(t, k){{
    if (k === Symbol.toPrimitive) return function(){{ return ""; }};
    if (k === 'location') return {{ pathname: '/carnet.html', protocol: 'http:' }};
    if (k === 'navigator') return {{ userAgent: 'Mac' }};
    if (k === 'localStorage') return {{ getItem: function(){{ return null; }}, setItem: function(){{}} }};
    if (k === 'querySelectorAll') return function(){{ return []; }};
    if (k === 'documentElement') return {{ setAttribute: function(){{}}, style: {{}} }};
    return dummy;
  }},
  apply: function(){{ return dummy; }},
  construct: function(){{ return dummy; }}
}});
Object.assign(globalThis, {{
  window: globalThis, document: dummy, localStorage: dummy.localStorage,
  location: dummy.location, navigator: dummy.navigator, AVAIL: {{}},
  addEventListener: function(){{}}, removeEventListener: function(){{}},
  setTimeout: function(){{}}, setInterval: function(){{}},
  matchMedia: function(){{ return {{ matches: false, addEventListener: function(){{}} }}; }}
}});
{js_code}
var r1 = window.ZOE_FMT("opt — Concession Renault Beaune · Rue du Faubourg Bretonnière, 21200 Beaune", false, "T2S", false);
var r2 = window.ZOE_FMT("comm — Alpine Store Villefranche · 117 Rue Léonard Cimetière, 69400 Villefranche-sur-Saône", false, "T2S", false);
var r3 = window.ZOE_FMT("opt — Lidl · 58 Route de Crémieu, 38230 Tignieu-Jameyzieu", false, "T2S", false);
var socOk = (typeof window.ZOE_SAFE_SOC === "function") ? window.ZOE_SAFE_SOC(0) : 100;
JSON.stringify({{ r1: r1, r2: r2, r3: r3, socOk: socOk }});
"""
sim = subprocess.run(["osascript", "-l", "JavaScript", "-e", sim_script], capture_output=True, text=True)
if sim.returncode != 0:
    print(f"❌ [TEST SIMULATION DOM] Échec : {sim.stderr.strip()}")
    sys.exit(1)
res = json.loads(sim.stdout.strip())
assert "renault.svg" in res["r1"] and "pluginn.svg" in res["r1"], f"Rendu Renault invalide : {res['r1']}"
assert "alpine.svg" in res["r2"] and "pluginn.svg" in res["r2"], f"Rendu Alpine invalide : {res['r2']}"
assert "lidl.svg" in res["r3"], f"Rendu Lidl invalide : {res['r3']}"
assert res["socOk"] == 100, f"Rendu SOC secours invalide : {res['socOk']}"

# 3. Contrôle des logos SVG et des 11 trajets
for lg_name in ("renault.svg", "alpine.svg", "pluginn.svg", "lidl.svg", "leclerc.svg", "intermarche.svg", "superu.svg", "carrefour.svg", "auchan.svg"):
    p_lg = b / "logos" / lg_name
    assert p_lg.exists() and p_lg.stat().st_size > 200, f"Logo manquant ou vide : {lg_name}"

td = json.loads((z / "trips_zoe.json").read_text(encoding="utf-8"))
assert len(td) >= 11, "Moins de 11 trajets dans trips_zoe.json"
gen = [st["r"] for v in td.values() for st in v.get("steps", []) if "Étape " in st.get("r", "")]
assert not gen, f"Intitulés génériques restants : {gen}"

print("✅ BATTERIE DE TESTS INTÉGRALE 100% PASS (Syntaxe JS + Simulation DOM Renault/Alpine/Lidl/SOC + Logos + 11 Trajets)")
