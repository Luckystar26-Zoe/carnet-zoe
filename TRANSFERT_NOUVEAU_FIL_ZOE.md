# CONTEXTE MAÎTRE DE REPRISE — SYSTÈME CARNET ZOÉ ZE40 (Généré le 24/12/2026 21:53)

## 🚨 RÈGLE PRIORITAIRE ABSOLUE — ZÉRO LOGO INVENTÉ (TOUJOURS ET TOUT LE TEMPS)
- **INTERDICTION STRICTE ET PERMANENTE** : Ne **JAMAIS** générer, dessiner, approximer ou inventer une icône ou un logo représentant une marque, enseigne ou opérateur officiel (ex. Plug Inn, Tesla, Alpine, Renault, Izivia, Atlante, etc.).
- **UNIQUEMENT DE L'OFFICIEL** : Utiliser exclusivement les fichiers officiels authentiques déjà présents dans `logos/`, fournis directement par l'utilisateur, ou issus de la source officielle de la marque.
- **EN CAS D'ABSENCE D'UN LOGO OFFICIEL** : Ne jamais créer de visuel de remplacement approximatif ; signaler explicitement le fichier officiel manquant à l'utilisateur afin qu'il le fournisse ou indique sa source officielle.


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

## Règles permanentes harmonisées & non bloquantes (23/12/2026)
- **Bandeau supérieur minimaliste sur une seule ligne (3 PWA)** :
  - Format strict : `🔋 SOC% · ⚡ +X,XX kW (uniquement si en charge

## 5. INDEX DES SOLUTIONS CERTIFIÉES
# Index Pérenne des Solutions Viables Certifiées — Système Zoé ZE40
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
- **Remplacement automatique des icônes Mac Dock & iPhone (`zoe_sync_icons.py`)** : injecte `?v=TIMESTAMP` sur `manifest.json` et `apple-touch-icon` pour iOS, et met à jour les `.icns` des Web Apps Safari dans `~/Applications` via `sips` + `lsregister` + `killall Dock`.
- **Secours Terminal Mac si Serveur 8888 inaccessible** : en cas d'inaccessibilité du serveur local `8888` depuis `⚡ Tout-en-Un` (ex. redémarrage Mac ou blocage réseau local Safari), exécuter directement le bloc dans **Terminal Mac** avec `nohup python3 ~/Systeme_Carnet_Zoe/zoe_toolkit_srv.py >/dev/null 2>&1 &` en tête pour relancer le serveur `8888` en arrière-plan.
- **Nom de fichier d'icône dédié (`carnet-icon.png`)** : éviter le nom générique `icon.png` que macOS Sequoia teinte automatiquement en monochrome sombre ; utiliser un nom dédié (`carnet-icon.png`, `mt-icon.png`) avec le même dessin `in_box` PNG 512x512.
- **Luminance d'icône < 50 % (`#1d9bf0`, RGB `4, 120, 87`)** : empêche macOS d'assombrir

* **Puissance théorique AC intégrée (2026-12-25 00:07)** : Les pastilles affichent désormais la puissance AC théorique issue du champ IRVE `puissance_nominale` plafonnée au chargeur Caméléon Zoé (`22 kW` max) sous la forme **`🟢 X/Y T2S · 22 kW`** / **`🟢 X/Y T2A · 22 kW`** (en ligne et hors ligne).

* **Logo officiel horizontal Mairie (2026-12-25 00:12)** : Création de `logos/mairie.svg` (pictogramme fronton civique + drapeau + `MAIRIE`) sur bouton blanc rectangulaire sans bordure (`height: 28px`) sur la 1ère ligne en remplacement de `Mairie de XXXX` / `Hôtel de ville de XXXX` (commune et adresse conservées sur la 2ème ligne) sur les 11 trajets (`T1` à `T11`).

* **Libellé unique `🔄 Option` certifié (2026-12-25 00:15)** : Purge complète des variantes redondantes `opt` et `optionnelle` au profit du badge unique **`🔄 Option`** sur la 1ère ligne (0 doublon/triplon sur En ligne, Hors ligne, Mac et iPhone).

* **Exclusion badge `mag` / `Commerces` sur Mairie (2026-12-25 00:16)** : Les étapes `Mairie` / `Hôtel de ville` n'affichent jamais le badge `🛒 Commerces` / `mag` sur la 1ère ligne ni aucun préfixe résiduel sur la 2ème ligne.

* **Purge des badges inutiles (2026-12-25 00:19)** : Suppression définitive du badge redondant `🎯 Cible` et des abréviations techniques (`cible`, `comm`, `mag`, `opt`). Seuls les 3 badges utiles sont conservés : **`🏁 Destination`**, **`🔄 Option`**, et **`🛒 Commerces`** (strictement exclu des étapes `Mairie`, `Renault` et `Alpine`).

* **Priorisation WC PMR 24/24 vs WC PMR normal (2026-12-25 00:23)** : Les étapes **`♿ WC PMR 24/24`** sont classées en priorité sur tous les trajets (`T1` à `T11`), tandis que les **`♿ WC PMR`** à horaires restreints (non 24/24) basculent automatiquement en **`🔄 Option`** (synchronisé En ligne, Hors ligne, Mac et iPhone).

### Règles et tarifs — Sanitaires PMR
* **♿ WC PMR 24/24 hors gel (Règles et tarifs)** : Les sanitaires PMR 24/24 retenus comme étape prioritaire doivent être ouverts toute l'année **hors gel, sans fermeture saisonnière ni hivernale** (tout WC PMR soumis à coupure hivernale ou horaires restreints est rétrogradé en `🔄 Option`).

* **Ajustement Sowatt Solutions & adresses Mairie** : Suppression de la mention redondante `Station de recharge` devant `Sowatt Solutions`, retrait du logo `Plug Inn` sur `Sowatt Solutions`, et préservation complète de `Place de la Mairie` dans les adresses postales.

* **Logo Intermarché sur Sowatt Solutions** : Affichage du logo officiel `Intermarché` (bouton blanc rectangulaire sans bordure) juste avant `Sowatt Solutions` sur la 1ère ligne, tout en conservant le logo `Sowatt` à côté de la pastille `🟢 2/2 T2S · 22 kW` (sans Plug Inn).

* **Destination explicite par trajet (jamais déduite du km max)** : Le badge **`🏁 Destination`** est déterminé uniquement par la destination explicitement indiquée dans le trajet (`st.destination` / titre du trajet, ex. **Restaurant Le Pétrin · 139 km** à Montagnat sur le Trajet 1) et n'est jamais attribué à une étape optionnelle (`⚡ OPT` / `📍 ABRP`) même si elle est située plus loin en kilomètres (ex. Supercharger Tesla Tossiat · 144 km).

* **Affichage sobre de `🏠 Domicile`** : Que ce soit au départ (`0 km`) ou à l'arrivée du retour, l'étape **`🏠 Domicile`** reste strictement affichée telle quelle, sans badge `🏁 Destination` ni texte supplémentaire.

* **Audit cohérence Mac / iPhone / En ligne / Hors ligne (`sw.js`)** : Précaching complet des 22+ ressources (`zoe_shared.js`, `zoe_theme.css`, `trips_zoe.json`, `etat_vehicule.json`, `recharges_certifiees.json` et intégralité du dossier `logos/`) en mode Network-First sur `repo_gh/sw.js` et `ZoePlanner_PWA/sw.js`, et harmonisation de `viewport` iPhone + bouton `🔄 Actualiser` sur `index.html`, `carnet.html` et `editeur.html`.

* **Audit clé par clé (`t1` à `t11` + `option`)** : Contrôle intégral de `trips_zoe.json` confirmant une destination unique explicite par trajet aller, zéro badge `Destination` sur `Domicile` ou les étapes optionnelles (`OPT` / `ABRP`).

* **Destinations Aller certifiées (`t1` à `t11`)** : Correction de `trips_zoe.json` afin que le marqueur `destination` soit positionné exclusivement sur la véritable destination de l'Aller (avant la phase Retour vers `Domicile`) et jamais sur une étape du Retour.

* **Destinations villes simples (`T10` & `T11`)** : Aucune station hypothétique affichée ; `T10` cible uniquement la ville **`Oraison (04700)`** (`268 km`) et `T11` cible uniquement la ville **`Saint-Porchaire (17250)`** (`597 km`) en attendant l'ajout ultérieur d'une adresse précise.

* **Supermarchés Lidl & opérateurs vérifiés IRVE / Chargemap (`T1` à `T11`)** : Tous les magasins Lidl des 11 trajets sont unifiés en **`Lidl (via Freshmile)`** avec affichage des logos **Lidl** + **Freshmile** (correction de `Powerdot (Lidl)` à Brioude). Confirmation IRVE / Chargemap : **`Auchan (Izivia)`** à Brives-Charensac (`T8`) et **`E.Leclerc (Izivia)`** à Beaune (`T3`), aux côtés des stations **`Powerdot`** (`Intermarché`, `Super U`, `Grand Frais`) et **`Sowatt`** (`Intermarché`).

* **Logo carré officiel opérateurs & suppression Plug Inn parasite (`T1` à `T11`)** : Aucun opérateur de recharge n'est écrit en toutes lettres dans un badge ; **Freshmile** utilise exclusivement son logo carré officiel (`logos/freshmile.png` / `freshmile.svg`), sans icône Plug Inn parasite sur les étapes Lidl (notamment Tignieu-Jameyzieu), et `🏠 Domicile` n'affiche jamais le badge `🏁 Destination`.

* **Normalisation stricte des logos enseignes & opérateurs (`zoe_shared.js`)** : Tous les logos enseignes (`Intermarché`, `Lidl`, `E.Leclerc`, `Auchan`, `Super U`, `Carrefour`) sont normalisés à `18px` de haut (`74px` max de large) dans un badge `26px` de haut, et tous les logos opérateurs (`Freshmile`, `Sowatt`, `Powerdot`, `Izivia`, `Plug Inn`, `Tesla`, `Atlante`) sont strictement carrés (`26×26 px`, sans texte en toutes lettres). Suppression de la détection erronée `Plug Inn` sur `60 Route du Village` (Restaurant Le Pétrin).

* **Montagnat (`60 Route du Village` · Restaurant Le Pétrin)** : Station certifiée **Plug Inn** sur le parking du Pétrin (`T1` destination Aller), affichée avec son logo carré officiel Plug Inn (`26×26 px`).

## Architecture Mutualisée & Normalisation Globale (Certifié le 2026-12-25 02:38)
* **Source Unique de Vérité (`zoe_shared.js` + `zoe_theme.css` + `logos/`)** : Toutes les applications (`Carnet Zoé`, `ZOE Planner Pro`, `Tout-en-Un`, `Widgets`) partagent exactement la même logique métier, les mêmes données (`etat_vehicule.json`, `trips_zoe.json`, `recharges_certifiees.json`) et le même moteur visuel normalisé.
* **Géométrie Stricte des Logos (100 % homogène)** :
  * **Enseignes & Mairies (`.zoe-badge-store`)** : cartouche uniforme fixe **`68×26 px`** (`padding: 3px 6px`, fond `#FFFFFF`, image centrée `max-width: 56px; max-height: 20px`) pour `Mairie`, `Lidl`, `Intermarché`, `E.Leclerc`, `Carrefour`, `Auchan`, `Super U`, `Aldi`, `Grand Frais`.
  * **Opérateurs de Recharge (`.zoe-badge-op`)** : icône carrée uniforme fixe **`26×26 px`** (`padding: 2px`, fond `#FFFFFF`, image `22×22 px`) placée **juste à côté du logo enseigne** dans la colonne `ÉTAPE & ADRESSE` pour `Freshmile` (vrai logo officiel feuille verte/bleue), `Sowatt` (côte à côte avec `Intermarché` à Ambérieu), `Plug Inn` (notamment parking du `Restaurant Le Pétrin`, `60 Route du Village, 01250 Montagnat`), `Tesla`, `Powerdot`, `Izivia`, `Atlante`.
  * **Règle `Domicile` vs `Destination`** : Le badge `🏁 Destination` n'apparaît jamais sur `🏠 Domicile` (`0 km` départ ou retour) et s'affiche exclusivement sur la destination Aller de chaque trajet.
* **Parité En Ligne / Hors Ligne (`sw.js`) & Multi-Supports (Mac + iPhone)** : `sync_systeme_zoe.py` recense automatiquement 100 % des fichiers et du dossier `logos/` dans `sw.js`, régénère un ID de cache unique (`cache-zoe-YYYYMMDD-HHMMSS`), pousse simultanément sur `Luckystar26-Zoe/carnet-zoe` et `Luckystar26-Zoe/zoe-planner-pro`, redémarre le serveur local (`127.0.0.1:8888`) et reverrouille le système (`chflags -R uchg`).

* **Normalisation des pilules de recharge (`T1` à `T11`, Option incluse)** : Tout libellé `Recharger +XX,X kWh (T2S)` / `(T2A)` est uniformisé en **`⚡ Charge de XX,X kWh`**, sans répétition du connecteur `(T2S)` ou `(T2A)` déjà affiché dans le badge de disponibilité de borne.

* **Normalisation des étapes Mairie (`T1` à `T11`)** : Suppression systématique de la répétition du nom de la ville avant `·` sur la 2e ligne d'adresse des mairies (affichage direct de l'adresse postale complète) et mise à l'échelle (`scale(1.16)`) du logo Mairie dans le cartouche `68×26 px` pour une hauteur visuelle strictement identique aux enseignes.

* **Logo Alpine Store Villefranche-sur-Saône (`logos/alpine.svg`)** : Recomposition vectorielle horizontale officielle depuis `Fichier:Alpine.svg` (symbole « A » fléché à gauche + lettrage « ALPINE » à droite, intégralement en bleu Alpine `#0051A5` sans noir) dans un cartouche uniforme `68×26 px` (`.zoe-badge-store`) côte à côte avec le carré `Plug Inn` (`26×26 px`) à Villefranche-sur-Saône (`69400`).

## Règle Universelle Permanente : Vérification par Affichage Obligatoire (Tous Fichiers Présents & À Venir)
* **Champ d'application universel** : S'applique impérativement à **100 % des fichiers** créés, téléchargés ou modifiés à l'avenir (`SVG`, `PNG`, `JSON`, `JS`, `CSS`, `HTML`, `MD`, scripts Python/Shell), sans aucune exception.
* **Protocole en 2 temps avant toute synchronisation** :
  1. **Affichage explicite en console** de l'en-tête/extrait du fichier généré ou téléchargé, de sa taille réelle en octets et de sa structure interne.
  2. **Audit automatique bloquant dans `sync_systeme_zoe.py`** : blocage immédiat du déploiement GitHub Pages si un `.svg` contient du `<html` ou ne commence pas par `<svg`, si un `.json` est invalide, si un `.js` présente une erreur `JavaScriptCore` (`jsc`), ou si un fichier est vide.

### Règle Certifiée — Détourage, Réorganisation Horizontale & Encapsulation SVG de Logos Officiels (2026-12-25 03:47)
- **Zéro dépendance externe & zéro téléchargement direct d'URL raccourcie** : ne jamais utiliser `Quartz`/`PIL` non installés ni télécharger directement une URL potentiellement tronquée sans contrôle d'intégrité (`<svg`, `/2000/svg`, absence de `<html`).
- **Pipeline natif macOS (`sips` + Python `struct`/`zlib`)** :
  1. Aplatir l'image source fournie par l'utilisateur via `sips -s format png` puis convertir en BMP brut via `sips -s format bmp` pour lire les pixels sans artefact alpha noir.
  2. Isoler la couleur officielle de l'enseigne (ex. Bleu Alpine `b - r > 20`) et rendre l'arrière-plan 100 % transparent (`alpha` proportionnel).
  3. Appliquer une **dilatation légère (1 px)** sur les tracés fins pour préserver la lisibilité après réduction dans les cartouches PWA (~20 px de haut).
  4. Séparer les blocs graphiques (ex. symbole à gauche + lettrage à droite), les assembler à l'horizontale sur canevas RGBA, encoder en `.png` via `zlib` et encapsuler dans un `.svg` conforme W3C (`xmlns` complet `/2000/svg`).
- **Vérification obligatoire avant déploiement** : afficher en console les dimensions détectées, la taille en octets et l'en-tête SVG avant d'exécuter `sync_systeme_zoe.py`.

### Configuration Globale — Netteté, Contraste & Lisibilité Maximale des Logos (2026-12-25 03:51)
- **Feuille de style `zoe_theme.css`** :
  - Rendu matériel haute précision appliqué sur tous les logos (`img[src*="logos/"]`, `.brand-logo`, `.step-logo`, `.badge-logo`) : `image-rendering: -webkit-optimize-contrast`, `image-rendering: crisp-edges`, `filter: contrast(1.08) saturate(1.12)`, `transform: translateZ(0)`.
  - Cartouches vignettes (`.logo-badge`, `.step-logo-box`, `.brand-badge`) : fond `#ffffff` pur, bordure haute visibilité et ombre portée `0 1px 4px rgba(0, 0, 0, 0.45)`.
- **Bibliothèque matricielle (`10 PNG`)** : `alpine`, `atlante`, `chargepoint`, `fastned`, `freshmile`, `intermarche`, `pluginn`, `powerdot`, `sowatt`, `tesla` optimisés par masque flou (+45 % de piqué) et durcissement des contours anti-aliasés sans perte de transparence.
- **Bibliothèque vectorielle (`9 SVG`)** : `alpine`, `auchan`, `carrefour`, `leclerc`, `leplein`, `lidl`, `mairie`, `renault`, `superu` forcés en `shape-rendering="geometricPrecision"` et `text-rendering="geometricPrecision"`.

### CERTIFICATION LOGO OFFICIEL FRESHMILE BICOLORE & PROTOCOLE D'EXTRACTION (2026-12-25 04:21)
- **Fichiers certifiés** : `logos/freshmile.png` (`256x256 px`, `13 887 octets`, fond 100 % transparent `RGBA (0, 0, 0, 0)`) et `logos/freshmile.svg` (`18 722 octets`), déployés sur `carnet-zoe` et `zoe-planner-pro`.
- **Version retenue** : Logo officiel **Freshmile** bicolore haute lisibilité (goutte bleu cyan `#009CE0` + goutte gris anthracite `#6E7174` + lettrage bicolore `fresh` / `mile`), extrait depuis la source officielle `288x288 px` (bloc utile recadré `282x235 px` avec décontamination anti-halo blanc).
- **Règles impératives confirmées** :
  1. **Zéro logo fantaisiste** : Utilisation exclusive du logo officiel authentique de chaque opérateur ou enseigne.
  2. **Format carré opérateur (`256x256 px`)** : Tous les opérateurs de recharge utilisent un cadrage carré avec marge nette et fond 100 % transparent.
  3. **Extraction alpha native / détourage sans `sips bmp` sur PNG transparent** : Lecture directe du canal alpha PNG ou détourage distance-blanc avec décontamination anti-halo, en vérifiant systématiquement que le coin haut-gauche vaut `RGBA (0, 0, 0, 0)`.

### RÈGLE D'OR TRAITEMENT DES LOGOS : ZÉRO DÉTOURAGE INUTILE (2026-12-25 04:30)
1. **Fichier déjà transparent (`.png` avec canal alpha ou `.svg`) → ZÉRO détourage** : Ne jamais toucher aux pixels ni convertir via `sips bmp` ; rogner uniquement les marges transparentes inutiles (auto-crop) et centrer tel quel dans le carré `256x256 px` pour préserver 100 % de la netteté native.
2. **Fichier sur fond blanc intégré dans un bouton blanc ou un espace blanc → ZÉRO détourage** : Conserver le fond blanc natif intact sans altérer les contours anti-aliasés (rognage des marges blanches excédentaires et centrage uniquement).
3. **Détourage réservé aux cas stricts** : Appliquer un détourage uniquement si une image opaque (`.jpg`) doit impérativement être posée sur un fond sombre ou coloré.
4. **Logo Freshmile actif** : Symbole vectoriel bicolore plein carré (`logos/freshmile.svg`, `506 octets` + `logos/freshmile.png`, `1 882 octets` — goutte grise `#6E7174` en haut à droite et goutte bleu cyan `#009CE0` en bas à gauche).
