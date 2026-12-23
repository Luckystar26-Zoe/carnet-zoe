# Index Pérenne des Solutions Viables Certifiées — Système Zoé ZE40
*À consulter EN PRIORITÉ avant toute recherche externe ou proposition de code.*

1. **Capture intégrale pleine page avec défilement (`📸 Capture`)** : `html2canvas.min.js` hébergé localement (`./html2canvas.min.js`), `window.scrollTo(0,0)`, `width: el.scrollWidth`, `height: el.scrollHeight`, copie presse-papiers (`ClipboardItem`) + téléchargement PNG (`ZOE_Capture_YYYY-MM-DD-HH-MM.png`).
2. **Synchronisation des 11 vrais trajets & calculs (`ZOE Planner Pro`)** : Extraction depuis `<script id="zdata">` de `carnet.html` vers `var T` (`t1`..`t11` + `libre`), conso réelle calibrée à **`145 Wh/km`**, **Verdict OBD étape par étape** (`SOH 81%` = `33,2 kWh` utiles).
3. **Bandeau minimaliste sur une seule ligne (`zoe_shared.js`)** : `flex-wrap: nowrap; overflow-x: auto;` affichant uniquement `🔋 SOC% · ⚡ +X,XX kW (en charge) · SOH 81% · 162 259 km`.
4. **Télémétrie OBD & Enode (ABRP) + Verrouillage SOH `81 %`** : `SOH 81 %` strictement verrouillé ; `resolveValidSoc` accepte un vrai `0 %` si la trame est active (`utc`, `odometer`, `voltage`, `is_charging`), et conserve `zpp_last_valid_soc` lors des trous réseau.
5. **Outil `⚡ Tout-en-Un` & Sauvegardes** : `Coller & Executer le code` (`runCmd('')`), copie auto presse-papiers, bouton `🔴 Lire l'erreur` + infobulle persistante `✖ Fermer`, pause **20s** + rechargement sur place, blocs `< 200 lignes`.

## Règle de vérification systématique & Index prioritaire (23/12/2026)
- **Consultation prioritaire de `INDEX_SOLUTIONS_CERTIFIEES_ZOE.md`** avant toute proposition de code.
- **Exécution systématique de `zoe_verify_all.py`** après chaque déploiement (contrôle réel HTTP des 3 PWA, syntaxe JavaScriptCore, présence des 6 boutons, capture pleine page `html2canvas` et serveur `8888`) avant toute confirmation de conformité.
