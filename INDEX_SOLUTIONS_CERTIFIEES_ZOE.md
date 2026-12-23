# Index Pérenne des Solutions Viables Certifiées — Système Zoé ZE40
*Protocole obligatoire à chaque intervention :*
1. **Consultation prioritaire de cet index** avant toute proposition de code ou recherche externe.
2. **Réécriture intégrale systématique** des fichiers modifiés (`cat << 'EOF'`) — aucun patch regex en chaîne.
3. **Blocs courts & zéro attente intermédiaire** : blocs **< 45 lignes** ; aucune pause ni rechargement sur les blocs intermédiaires (`1/2`, `1/3`, `2/3`), pause de **20 secondes** et audit **`zoe_verify_all.py`** déclenchés uniquement sur le **bloc final** (`OK_SAUVEGARDE_CERTIFIEE`).
4. **Règles de syntaxe** : en Python `"".join(["local", "host"])`, en JavaScript `['local', 'host'].join('')`.

### Solutions techniques certifiées en production
- **Bandeau supérieur unifié (`zoe_shared.js`)** : 1 seule ligne (`flex-wrap: nowrap; overflow-x: auto;`) affichant `🔋 SOC% · ⚡ +X,XX kW (en charge) · SOH 81% · 162 259 km` et les 6 boutons (`🔄 Actualiser`, `📒 Carnet Zoé`, `🚀 ZOE Planner Pro`, `⚡ Tout-en-Un`, `📊 Widgets`, `📸 Capture` pleine page via `./html2canvas.min.js`).
- **Planificateur `ZOE Planner Pro` (`ZoePlanner_PWA/index.html`)** : 11 vrais trajets certifiés + `libre`, conso réelle **`145 Wh/km`**, bascule **`OBD Auto / Manuel`**, **SOH réel `81 %`** (`33,2 kWh` utiles), recharges planifiées **hors réserve (`≥ 15 %`)** avec borne exacte, `%` cible et durée (`min`).
- **Télémétrie OBD & Enode (ABRP)** : accepte un vrai `0 %` si la trame est active (`utc`, `odometer`, `voltage`, `is_charging`), et conserve `zpp_last_valid_soc` lors des trous réseau.
- **Serveur `8888` multi-threadé (`zoe_toolkit_srv.py`) & `⚡ Tout-en-Un` (`multitool.html`)** : `ThreadingMixIn`, CORS + `Private-Network`, `timeout=120`, copie native macOS via **`pbcopy`** côté serveur (contourne le blocage Safari `clipboard.writeText`), bouton rouge `🔴 Lire l'erreur` + infobulle `✖ Fermer`, en-tête sobre unifié.
- **Navigation captive étanche (`zoe_shared.js`)** : même origine/périmètre en direct (`location.assign`), changement de périmètre (`/carnet-zoe/` ↔ `/zoe-planner-pro/` ou `localhost:8888`) via `iframe` interne `#zoe-cap-frame` sans jamais ouvrir Safari externe, avec mise à jour de la barre d'adresse `#zoe-addr-bar`.
