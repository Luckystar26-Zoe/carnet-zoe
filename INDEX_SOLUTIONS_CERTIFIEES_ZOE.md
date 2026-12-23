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
