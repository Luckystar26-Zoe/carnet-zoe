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

## 3. PROCÉDURE STANDARD DE MISE À JOUR (FILS PASSÉS, PRÉSENTS ET FUTURS)
- Toute évolution sur Mac s'exécute via `http://localhost:8888/multitool.html` (`📋 Coller & Exécuter le code`) :
  1. Déverrouillage `chflags -R nouchg ~/Systeme_Carnet_Zoe ~/ZoePlanner_PWA`.
  2. Mise à jour synchronisée dans `~/Systeme_Carnet_Zoe`, `~/Systeme_Carnet_Zoe/repo_gh` et `~/ZoePlanner_PWA`.
  3. Incrémentation du cache `sw.js` (`zoe-carnet-v-<ts>` et `zoe-planner-pro-v-<ts>`).
  4. Exécution de `zoe_auto_heal.py` (contrôle d'intégrité + double sauvegarde ZIP).
  5. `git add -A && git commit && git push origin main` sur les deux dépôts GitHub.
  6. Pour rappeler ce contexte dans n'importe quel fil futur, il suffit d'indiquer : *"Applique la méthode verrouillée dans MEMOIRE_MAITRE_SYSTEME_ZOE.md"*.

## 4. ÉQUIPEMENT DE CHARGE DOMESTIQUE & ÉVOLUTION PRÉVUE
- **Configuration actuelle (prise standard sécurisée à 10 A)** :
  - Prise connectée **TP-Link Tapo P110/P115** (`192.168.1.176`) connectée au serveur local Mac (`http://localhost:8888/tapo`) : mesure en temps réel `~2 185 W` (`2,19 kW`) et le cumul journalier (`kWh`).
  - Limite stricte maintenue à **10 A (`2,2 kW`)** tant qu'aucune prise renforcée dédiée n'est installée.
- **Évolution future (après pose d'une prise renforcée dédiée 16 A)** :
  - Chargeur mobile **dé 3,7 kW (7 m, réglable 6–16 A, Type 2 Schuko)** piloté via l'application **Smart Life (Tuya)**.
  - À brancher directement sur la prise renforcée (sans prise connectée intermédiaire), puis à intégrer au serveur local `8888` via `tinytuya` pour afficher la puissance en direct (`⚡ +3,65 kW SmartLife`).
- **Commande vocale Siri & Widget Apple Raccourcis** : nommée **`Infos Zoé`** (seul libellé reconnu sans ambiguïté par Siri en français, relié à `http://192.168.1`).

## Mise à jour système & fichier de transfert (23/12/2026)
- **3 PWA unifiées & harmonisées** :
  - `Carnet Zoé` (Vert Émeraude `#059669`) : carnet d'entretien, recharges certifiées (`recharges_certifiees.json`, coût moyen réel `0,33 €/kWh`), kilométrage (`162 259 km`), SOH certifié `81 %` (`33,2 kWh` utiles).
  - `ZOE Planner Pro` (Bleu Azur `#0284c7`) : base d'origine `752ab21` reconstituée avec les **11 vrais trajets certifiés** de `Carnet Zoé` + `Libre`, curseur `Batterie départ (%)` synchronisé en temps réel avec `🟢 ABRP Live` (bascule automatique `🟢 ABRP Live` / `✏️ Manuel (simulation)`), liens non fonctionnels supprimés.
  - `⚡ Tout-en-Un` (`multitool.html`, Orange Ambre `#d97706`) : exécution directe serveur `8888`, bouton `💾 Sauvegarde immédiate`, et **actualisation automatique sécurisée après 25 secondes** (`zoeScheduleAutoReload`) purgeant les caches Service Worker sur toutes les fenêtres ouvertes.
- **Widgets & Raccourcis** :
  - Page PWA dédiée `widgets.html` (`📊 Widgets`) avec 3 cartes Live (`Charge`, `Trajet`, `Tarifs réels`).
  - Widget permanent macOS `Lucile Live` (ScriptWidget, thème sombre PWA, jauge batterie + ABRP + Tapo + coût réel `0,33 €/kWh`) exporté et archivé dans `~/Systeme_Carnet_Zoe`.
  - Commande vocale Siri & Apple Raccourcis **`Infos Zoé`** reliée à `http://localhost:8888/widget_txt` (Tapo + ABRP live).
- **Sauvegardes & Transfert** :
  - Dossier maître unique `~/Sauvegardes_Zoe_Certifiees` + réplication automatique (plafonnée à 20 sauvegardes + `INDEX_20_DERNIERES_SAUVEGARDES.md`) vers Google Drive (`Mon Drive/Sauvegardes_Systeme_Zoe_Cloud`) et GitHub (`carnet-zoe` & `zoe-planner-pro`).
