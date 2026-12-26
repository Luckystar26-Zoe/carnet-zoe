# CONTEXTE MAÎTRE DE REPRISE — SYSTÈME CARNET ZOÉ ZE40 (Généré le 25/12/2026 06:36)

## 1. RÈGLES D'INTERACTION & PROTOCOLE MACOS (STRICT)
- **Zéro collage de gros fichiers** : Ne jamais demander de coller `zoe_toolkit_srv.py` ou `zoe_shared.js` entiers dans le chat (risque de plantage). Toujours procéder par **commandes courtes en une seule ligne (< 20 lignes)** avec `chflags -R nouchg` avant modification et `chflags -R uchg` après.
- **Anti-écrasement presse-papiers** : Le serveur local `127.0.0.1:8888/run` copie `✅ SUCCES (code 0)` à la fin de chaque commande. Pour lire un diagnostic, toujours écrire dans `/tmp/diag.txt` et ouvrir avec `open -a TextEdit /tmp/diag.txt`.
- **Nettoyage systématique** : Terminer chaque intervention par `python3 ~/Systeme_Carnet_Zoe/clean_win.py`.
- **Synchronisation unifiée** : Exécuter `python3 ~/Systeme_Carnet_Zoe/sync_systeme_zoe.py` pour synchroniser simultanément `carnet-zoe` (`~/Systeme_Carnet_Zoe/repo_gh`), `zoe-planner-pro` (`/Users/bruno/ZoePlanner_PWA`), horodater `sw.js`, pousser sur GitHub Pages (`git pull --rebase --autostash && git push`), relancer `zoe_toolkit_srv.py` (port `8888`) et reverrouiller (`chflags -R uchg`).

## 2. ARCHITECTURE DES FICHIERS & DÉPÔTS
- **Dossier maître (Google Drive)** : `~/Systeme_Carnet_Zoe/` (`zoe_toolkit_srv.py`, `stations_irve.json`, `sync_systeme_zoe.py`, `generer_transfert_fil.py`, `clean_win.py`, `maj_carnet.py`).
- **PWA 1 (`Carnet Zoé` + `Tout-en-Un` + `Widgets`)** : `~/Systeme_Carnet_Zoe/repo_gh/` -> `https://github.io`
- **PWA 2 (`ZOE Planner Pro`)** : `/Users/bruno/ZoePlanner_PWA` -> `https://github.io`
- **Purge navigateur** : Bouton **Actualiser** dans la barre supérieure (`Cmd+R` + `Cmd+Option+R` + `Cmd+Option+E`) après 25s de déploiement GitHub Pages.

## 3. RÉFÉRENTIEL IRVE CERTIFIÉ (`stations_irve.json` + `/live_bornes` + repli HTTPS)
- `38230` : **Lidl — 58 Route de Crémieu** (4 PDC)
- `01500` : **FRSITE00000245** (12 PDC)
- `01250` : **Plug Inn Fast Charge — Rest. Le Pétrin** (2 PDC)
- `69400` : **FREVZP4917932362345999828** (20 PDC)
- `71680` : **FRP01P71270001** (8 PDC)
- `21200` : **FRELCPBEAGH** (20 PDC)
- `21210` : **Plug Inn Fast Charge — Concession Renault** (2 PDC)
- `43100` : **FREBNP3541117863967726786** (10 PDC)
- `63500` : **Atlante — Rest. Le Chapeau Rouge** (2 PDC)
- `39600` : **FREVZP8585042083030920738** (8 PDC)
- `25400` : **FRATLP6497982194167566725** (9 PDC)
- `38270` : **FREBNP8451402096747759646** (8 PDC)

## 4. MÉMOIRE MAÎTRE & SOLUTIONS CERTIFIÉES (SYNTHÈSE)
# MÉMOIRE MAÎTRE VERROUILLÉE — ÉCOSYSTÈME RENAULT ZOE ZE40 (BRUNO VABRE)

## 🚨 RÈGLE PRIORITAIRE ABSOLUE — ZÉRO LOGO INVENTÉ (TOUJOURS ET TOUT LE TEMPS)
- **INTERDICTION STRICTE ET PERMANENTE** : Ne **JAMAIS** générer, dessiner, approximer ou inventer une icône ou un logo représentant une marque, enseigne ou opérateur officiel (ex. Plug Inn, Tesla, Alpine, Renault, Izivia, Atlante, etc.).
- **UNIQUEMENT DE L'OFFICIEL** : Utiliser exclusivement les fichiers officiels authentiques déjà présents dans `logos/`, fournis directement par l'utilisateur, ou issus de la source officielle de la marque.
- **EN CAS D'ABSENCE D'UN LOGO OFFICIEL** : Ne jamais créer de visuel de remplacement approximatif ; signaler explicitement le fichier officiel manquant à l'utilisateur afin qu'il le fournisse ou indique sa source officielle.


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
- **Évo

## 5. INDEX DES SOLUTIONS CERTIFIÉES
# Index Pérenne des Solutions Viables Certifiées — Système Zoé ZE40

## 🚨 RÈGLE PRIORITAIRE ABSOLUE — ZÉRO LOGO INVENTÉ (TOUJOURS ET TOUT LE TEMPS)
- **INTERDICTION STRICTE ET PERMANENTE** : Ne **JAMAIS** générer, dessiner, approximer ou inventer une icône ou un logo représentant une marque, enseigne ou opérateur officiel (ex. Plug Inn, Tesla, Alpine, Renault, Izivia, Atlante, etc.).
- **UNIQUEMENT DE L'OFFICIEL** : Utiliser exclusivement les fichiers officiels authentiques déjà présents dans `logos/`, fournis directement par l'utilisateur, ou issus de la source officielle de la marque.
- **EN CAS D'ABSENCE D'UN LOGO OFFICIEL** : Ne jamais créer de visuel de remplacement approximatif ; signaler explicitement le fichier officiel manquant à l'utilisateur afin qu'il le fournisse ou indique sa source officielle.

*Protocole obligatoire à chaque intervention :*
1. **Consultation prioritaire de cet index** avant toute proposition de code ou recherche externe.
2. **Réécriture intégrale systématique** des fichiers modifiés (`cat << 'EOF'`) — aucun patch regex en chaîne.
3. **Blocs courts & zéro attente intermédiaire** : blocs **< 45 lignes** ; aucune pause ni rechargement sur les blocs intermédiaires (`1/2`, `1/3`, `2/3`), pause de **20 secondes** et audit **`zoe_verify_all.py`** déclenchés uniquement sur le **bloc final** (`OK_SAUVEGARDE_CERTIFIEE`).
4. **Règles de syntaxe** : en Python `"".join(["local", "host"])`, en JavaScript `['local', 'host'].join('')`.

### Solutions techniques certifiées en production
- **Menu captif unifié & barre d'adresse (`zoe_shared.js`)** : 1 seule ligne (`flex-wrap: nowrap; overflow-x: auto;`) avec `🔄 Actualiser`, `📒 Carnet Zoé`, `🚀 ZOE Planner Pro`, `⚡ Tout-en-Un`, `📊 Widgets`, sélecteur de thème global `🌓 Auto / ☀️ Clair / 🌙 Sombre` (pilotant aussi les vues captives sans doublon), `📸 Capture` pleine page via `./html2canvas.min.js`, télémétrie `🔋 SOC% · ⚡ +X,XX kW (en charge) · SOH 81% · 162 259 km`, barre d'adresse `#zoe-addr-bar` (`🟢 EN LIGNE` / `🟠 HORS LIGNE` + URL exacte) et navigation captive cross-scope par `iframe` `#zoe-cap-frame`.
- **Thème global unifié (`zoe_theme.css`)** : variables `--bg`, `--card`, `--border`, `--text`, `--muted` (`dark` / `light`), masquage des anciens bandeaux doublons (`Auto/Clair/Sombre` de `Carnet Zoé`) et alignement strict `box-sizing: border-box`.
- **Planificateur `ZOE Planner Pro` (`ZoePlanner_PWA/index.html`)** : 11 vrais trajets certifiés + `libre`, intitulé **`Itinéraires certifiés`** + case à cocher **`Aller / Retour`** espacée à droite, champs `SOC (%)` (`OBD Auto / Manuel`), `Consommation réelle` (`145 Wh/km`) et `Tarif (€/kWh)` alignés au millimètre, **SOH réel `81 %`** (`33,2 kWh` utiles), recharges planifiées **hors réserve (`≥ 15 %`)** avec borne exacte, `%` cible et durée (`min`).
- **Télémétrie OBD & Enode (ABRP)** : accepte un vrai `0 %` si la trame est active (`utc`, `odometer`, `voltage`, `is_charging`), et conserve `zpp_last_valid_soc` lors des trous réseau.
- **Serveur `8888` streaming multi-threadé (`zoe_toolkit_srv.py`) & `⚡ Tout-en-Un` (`multitool.html`)** : `ThreadingMixIn`, CORS + `Private-Network`, diffusion temps réel (`chunked`), copie native macOS via **`pbcopy`**, bouton rouge `🔴 Lire l'erreur` + infobulle `✖ Fermer`.
- **Remplacement automatique des icônes Mac Dock & iPhone (`zoe_sync_icons.py`)** : injecte `?v=TIMESTAMP` sur `manifest.json` et `apple-touch-icon` pour iOS, et met à jour les `.icns` des Web Apps Safari dans `~/Applications` via 

- **2026-12-26 04:03 (`cache-zoe-20261226-040316`)** : garde anti-réentrance `MutationObserver` dans `zoe_shared.js` (`79c0d45` / `56b9a06`), sauvegarde `audit_fix_20261226_040316`, parité `sw.js` vérifiée.

- **2026-12-26 04:51** : consolidation passe unique `ZOE_SINGLE_CLEAN_PASS` + ciblage CSS `#listIt`/`#listRc`/tables (sauvegarde `consolidate_v1_20261226_045154`).

- **2026-12-26 04:53** : fusion des 17 `MutationObserver` de `zoe_shared.js` en 1 observateur maître (`ZOE_MASTER_SINGLE_OBSERVER`, sauvegarde `merge_observers_20261226_045316`).
