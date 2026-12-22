# MÉMOIRE MAÎTRE VERROUILLÉE — ÉCOSYSTÈME RENAULT ZOE ZE40 (BRUNO VABRE)

## 1. IDENTITÉ & RÈGLES MÉTIERS INVIOLABLES
- **Véhicule** : Renault Zoé ZE40 (batterie 41 kWh, SOH 81 % = 33,2 kWh utiles), charge AC 22 kW Type 2 uniquement.
- **Navigation** : Sans péage, sans autoroute, segments ≤ 80 km (sauf exceptions validées), plancher batterie ≥ 20 %, `▶ DOMICILE` masqué.
- **Bornes autorisées** : AC 22 kW < 0,42 €/kWh (Lidl 0,180 €, Sowatt 0,300 €, Plug Inn 0,316 €, Powerdot 0,336 €).
- **Sanitaires** : Uniquement WC publics PMR 24/24 gratuits (hors magasins, hors hôtels, ni sèche ni turque).
- **Charte graphique** : Largeur centrée 960 px, zéro violet, zéro rouge. Vert Émeraude (#059669) = Carnet Zoé, Bleu Azur (#0284c7) = ZOE Planner Pro, Ambre (#d97706) = Tout-en-Un, Ardoise (#334155) = boutons utilitaires.

## 2. ARCHITECTURE DES 3 PWA & TÉLÉMÉTRIE LIVE
- **Carnet Zoé** : `https://github.io` (carnet.html direct sans iframe).
- **ZOE Planner Pro** : `https://github.io` (T1–T11 + Traceur libre sans péage + IRVE).
- **Tout-en-Un** : `http://localhost:8888/multitool.html` (Mac local avec `pbcopy` auto) / `https://github.io`.
- **Module partagé unique (`zoe_shared.js`)** :
  - Menu supérieur unique aligné au pixel près (`32 px`) sur les 3 PWA.
  - Capture d'écran pleine hauteur défilable (`html2canvas`) avec `📋 Copier l'image` et `📤 Partager`.
  - Télémétrie temps réel via API ABRP (`https://iternio.com`, clé `result.telemetry`) alimentée par Enode/MyRenault et dongle `Vgate vLinker MC+`.
  - Secours sans API (`📥 Sync` OCR/CSV ABRP/Electus) + BLE direct (`🔌 vLinker`).

## 3. PROCÉDURE STANDARD DE MISE À JOUR (FILS PASSÉS, PRÉSENTS ET FUTURS)
- Toute évolution sur Mac s'exécute via `http://localhost:8888/multitool.html` (`📋 Coller & Exécuter le code`) :
  1. Déverrouillage `chflags -R nouchg ~/Systeme_Carnet_Zoe ~/ZoePlanner_PWA`.
  2. Mise à jour synchronisée dans `~/Systeme_Carnet_Zoe`, `~/Systeme_Carnet_Zoe/repo_gh` et `~/ZoePlanner_PWA`.
  3. Incrémentation du cache `sw.js` (`zoe-carnet-v-<ts>` et `zoe-planner-pro-v-<ts>`).
  4. Exécution de `zoe_auto_heal.py` (contrôle d'intégrité + double sauvegarde ZIP).
  5. `git add -A && git commit && git push origin main` sur les deux dépôts GitHub.
  6. Pour rappeler ce contexte dans n'importe quel fil futur, il suffit d'indiquer : *"Applique la méthode verrouillée dans MEMOIRE_MAITRE_SYSTEME_ZOE.md"*.
