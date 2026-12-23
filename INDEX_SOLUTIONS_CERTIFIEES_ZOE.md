# Index Pérenne des Solutions Viables Certifiées — Système Zoé ZE40
*Protocole obligatoire à chaque intervention :*
1. **Consultation prioritaire de cet index** avant toute proposition de code ou recherche externe.
2. **Réécriture intégrale systématique** des fichiers modifiés (`cat << 'EOF'`) — aucun patch regex en chaîne, jamais de modification partielle après deux échecs ou sur un fichier critique.
3. **Contrainte stricte des blocs de code** : toujours **< 200 lignes** par bloc ; en Python `"".join(["local", "host"])`, en JavaScript `['local', 'host'].join('')`.
4. **Exécution systématique de la sauvegarde certifiée et de l'audit réel** (`bash ~/Systeme_Carnet_Zoe/zoe_backup_now.sh` incluant la pause de **20 secondes** et **`zoe_verify_all.py`**) avant toute confirmation de conformité.

### Solutions techniques certifiées en production
- **Bandeau supérieur unifié (`zoe_shared.js`)** : 1 seule ligne (`flex-wrap: nowrap; overflow-x: auto;`) affichant `🔋 SOC% · ⚡ +X,XX kW (en charge) · SOH 81% · 162 259 km` et les 6 boutons (`🔄 Actualiser`, `📒 Carnet Zoé`, `🚀 ZOE Planner Pro`, `⚡ Tout-en-Un`, `📊 Widgets`, `📸 Capture`).
- **Capture intégrale pleine page avec défilement (`📸 Capture`)** : `html2canvas.min.js` hébergé localement (`./html2canvas.min.js`) dans `carnet-zoe` et `zoe-planner-pro`, `window.scrollTo(0,0)`, `scrollWidth`, `scrollHeight`, copie presse-papiers (`ClipboardItem`) + téléchargement PNG.
- **Planificateur `ZOE Planner Pro` (`ZoePlanner_PWA/index.html`)** : 11 vrais trajets certifiés importés depuis `<script id="zdata">` de `carnet.html` + `libre`, conso réelle calibrée à **`145 Wh/km`**, bascule **`Automatique` / `Manuel`**, **SOH réel `81 %`** (`33,2 kWh` utiles) verrouillé et **Verdict OBD étape par étape**.
- **Télémétrie OBD & Enode (ABRP)** : accepte un vrai `0 %` si la trame est active (`utc`, `odometer`, `voltage`, `is_charging`), et conserve `zpp_last_valid_soc` lors des trous réseau MyRenault/Enode.
- **Serveur `8888` multi-threadé (`zoe_toolkit_srv.py`) & `⚡ Tout-en-Un` (`multitool.html`)** : `ThreadingMixIn`, CORS + `Access-Control-Allow-Private-Network: true`, `timeout=120`, copie auto presse-papiers, bouton rouge `🔴 Lire l'erreur` + infobulle persistante `✖ Fermer`, pause **20s** + rechargement sur place.
