/* zoe_data_ventilator.js — 11 trajets ZOE (trips_zoe.json) + garde 12V */
(() => {
  "use strict";

  const SEED = {
  "truth": {
    "vehicle": "Renault ZOE",
    "odometerKm": 162259,
    "sohPercent": 81,
    "degradationPercent": 19,
    "socPercent": 100,
    "referenceConsumptionWhPerKm": 145,
    "fallbackSnapshot": {
      "dateIso": "2026-12-31T08:53:00+01:00",
      "utc": 1767225540,
      "soc": 100,
      "soh": 81,
      "odometer": 162259,
      "is_charging": 0,
      "power": 0,
      "speed": 0,
      "lat": 45.216,
      "lon": 5.069,
      "source": "fallback_12v_31dec_night"
    }
  },
  "trips": [
    {
      "id": "trip_01",
      "key": "t1",
      "label": "Trajet 1 — Plug Inn Fast Charge Montagnat • 144 km",
      "title": "Trajet 1 — Plug Inn Fast Charge Montagnat • 144 km",
      "km": 144,
      "steps": [
        {
          "km": 0,
          "place": "term · ▶ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 7,
          "place": "Mairie de Hauterives · Place de la Mairie, 26390 Hauterives · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 48,
          "place": "— Mairie de Oytier-Saint-Oblas · Place de la Mairie, 38780 Oytier-Saint-Oblas · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 77,
          "place": "comm — Lidl () · 58 Route de Crémieu, 38230 Tignieu-Jameyzieu",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 94,
          "place": "— Mairie de Bouvesse-Quirieu · Route du Rolland, 38390 Bouvesse-Quirieu · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 115,
          "place": "abrp — Intermarché · Avenue du Colonel Chambonnet, 01500 Ambérieu-en-Bugey · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 115,
          "place": "— Sowatt Solutions · 1 Avenue du Colonel Chambonnet, 01500 Ambérieu-en-Bugey",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 141,
          "place": "abrp — Mairie de Montagnat · 1655 Route du Village, 01250 Montagnat · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 139,
          "place": "Restaurant Le Pétrin · 60 Route du Village, 01250 Montagnat",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 144,
          "place": "— Supercharger Tesla · Route de Pont d'Ain, 01250 Tossiat · WC PMR · 24/24",
          "note": "2/2 T2A · 4 kW · Charge à destination 4 kW · WC PMR 24/24 & repos",
          "soc": null,
          "charge": false
        },
        {
          "km": 138,
          "place": "abrp — Mairie de Montagnat · 1655 Route du Village, 01250 Montagnat · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 92,
          "place": "— Mairie de Bouvesse-Quirieu · Route du Rolland, 38390 Bouvesse-Quirieu · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 83,
          "place": "comm — Lidl () · 58 Route de Crémieu, 38230 Tignieu-Jameyzieu",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 36,
          "place": "— Mairie de Oytier-Saint-Oblas · Place de la Mairie, 38780 Oytier-Saint-Oblas · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 0,
          "place": "term · ◉ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        }
      ]
    },
    {
      "id": "trip_02",
      "key": "t2",
      "label": "Trajet 2 — Plug Inn Fast Charge Villefranche-sur-Saône • 136 km",
      "title": "Trajet 2 — Plug Inn Fast Charge Villefranche-sur-Saône • 136 km",
      "km": 136,
      "steps": [
        {
          "km": 0,
          "place": "term · ▶ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 7,
          "place": "Mairie de Hauterives · Place de la Mairie, 26390 Hauterives · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 48,
          "place": "— Mairie de Oytier-Saint-Oblas · Place de la Mairie, 38780 Oytier-Saint-Oblas · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 77,
          "place": "comm — Lidl () · 58 Route de Crémieu, 38230 Tignieu-Jameyzieu",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 112,
          "place": "cible · Alpine Store Villefranche — 117 Rue Léonard Cimetière, 69400 Villefranche-sur-Saône",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 83,
          "place": "comm — Lidl () · 58 Route de Crémieu, 38230 Tignieu-Jameyzieu",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 36,
          "place": "— Mairie de Oytier-Saint-Oblas · Place de la Mairie, 38780 Oytier-Saint-Oblas · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 0,
          "place": "term · ◉ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        }
      ]
    },
    {
      "id": "trip_03",
      "key": "t3",
      "label": "Trajet 3 — Plug Inn Fast Charge Saulieu • 329 km",
      "title": "Trajet 3 — Plug Inn Fast Charge Saulieu • 329 km",
      "km": 329,
      "steps": [
        {
          "km": 0,
          "place": "term · ▶ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 7,
          "place": "Mairie de Hauterives · Place de la Mairie, 26390 Hauterives · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 48,
          "place": "— Mairie de Oytier-Saint-Oblas · Place de la Mairie, 38780 Oytier-Saint-Oblas · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 77,
          "place": "comm — Lidl () · 58 Route de Crémieu, 38230 Tignieu-Jameyzieu",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 115,
          "place": "abrp — Intermarché · Avenue du Colonel Chambonnet, 01500 Ambérieu-en-Bugey · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 115,
          "place": "— Sowatt Solutions · 1 Avenue du Colonel Chambonnet, 01500 Ambérieu-en-Bugey",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 112,
          "place": "comm — Alpine Store Villefranche — 117 Rue Léonard Cimetière, 69400 Villefranche-sur-Saône",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 154,
          "place": "— Powerdot (Retail Park des Bouchardes) — 300 Rue du Beaujolais, 71680 Crêches-sur-Saône",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 262,
          "place": "— E.Leclerc (charge-elec) · Avenue Charles de Gaulle, 21200 Beaune",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 262,
          "place": "— Concession Renault Beaune · Rue du Faubourg Bretonnière, 21200 Beaune",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 308,
          "place": "cible · Concession Renault Saulieu — 21 Route de Lyon, 21210 Saulieu",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 268,
          "place": "— E.Leclerc (charge-elec) · Avenue Charles de Gaulle, 21200 Beaune",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 268,
          "place": "— Concession Renault Beaune · Rue du Faubourg Bretonnière, 21200 Beaune",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 174,
          "place": "— Powerdot (Retail Park des Bouchardes) — 300 Rue du Beaujolais, 71680 Crêches-sur-Saône",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 136,
          "place": "comm — Alpine Store Villefranche — 117 Rue Léonard Cimetière, 69400 Villefranche-sur-Saône",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 83,
          "place": "comm — Lidl () · 58 Route de Crémieu, 38230 Tignieu-Jameyzieu",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 36,
          "place": "— Mairie de Oytier-Saint-Oblas · Place de la Mairie, 38780 Oytier-Saint-Oblas · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 0,
          "place": "term · ◉ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        }
      ]
    },
    {
      "id": "trip_04",
      "key": "t4",
      "label": "Trajet 4 — Atlante Le Chapeau Rouge Issoire • 204 km",
      "title": "Trajet 4 — Atlante Le Chapeau Rouge Issoire • 204 km",
      "km": 204,
      "steps": [
        {
          "km": 0,
          "place": "term · ▶ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 7,
          "place": "Mairie de Hauterives · Place de la Mairie, 26390 Hauterives · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 43,
          "place": "— Mairie de Bourg-Argental · Place de l'Hôtel de Ville, 42220 Bourg-Argental · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 31,
          "place": "— Mairie de Boulieu-lès-Annonay · 3 Rue du 8 Mai 1945, 07100 Boulieu-lès-Annonay · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 32,
          "place": "— Mairie de Saint-Romain-d'Ay · Le Village, 07290 Saint-Romain-d'Ay · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 58,
          "place": "— Mairie de Riotord · Place de la Mairie, 43220 Riotord · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 88,
          "place": "abrp — Hôtel de Ville — Place de la Victoire, 43200 Yssingeaux",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 164,
          "place": "— Powerdot (Intermarché) — 45 Avenue d'Auvergne, 43100 Brioude",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 164,
          "place": "— Lidl () — 4 Rue Gustave Eiffel, 43100 Brioude",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 164,
          "place": "comm — Mairie ( ) — Place de la Mairie, 43100 Brioude · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 182,
          "place": "— Aire du Cézallier (A75 gratuite) · 63500 Issoire",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 204,
          "place": "cible · Atlante (Le Chapeau Rouge) — 113 Route de Saint-Germain, 63500 Issoire",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 198,
          "place": "— Aire du Cézallier (A75 gratuite) · 63500 Issoire",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 167,
          "place": "comm — Mairie ( ) — Place de la Mairie, 43100 Brioude · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 166,
          "place": "— Powerdot (Intermarché) — 45 Avenue d'Auvergne, 43100 Brioude",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 89,
          "place": "abrp — Hôtel de Ville — Place de la Victoire, 43200 Yssingeaux",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 58,
          "place": "— Mairie de Riotord · Place de la Mairie, 43220 Riotord · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 45,
          "place": "— Mairie de Saint-Romain-d'Ay · Le Village, 07290 Saint-Romain-d'Ay · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 42,
          "place": "— Mairie de Boulieu-lès-Annonay · 3 Rue du 8 Mai 1945, 07100 Boulieu-lès-Annonay · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 38,
          "place": "— Mairie de Bourg-Argental · Place de l'Hôtel de Ville, 42220 Bourg-Argental · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 7,
          "place": "Mairie de Hauterives · Place de la Mairie, 26390 Hauterives · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 0,
          "place": "term · ◉ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        }
      ]
    },
    {
      "id": "trip_05",
      "key": "t5",
      "label": "Trajet 5 — Steven Montbéliard • 390 km",
      "title": "Trajet 5 — Steven Montbéliard • 390 km",
      "km": 390,
      "steps": [
        {
          "km": 0,
          "place": "term · ▶ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 7,
          "place": "Mairie de Hauterives · Place de la Mairie, 26390 Hauterives · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 48,
          "place": "— Mairie de Oytier-Saint-Oblas · Place de la Mairie, 38780 Oytier-Saint-Oblas · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 77,
          "place": "comm — Lidl () · 58 Route de Crémieu, 38230 Tignieu-Jameyzieu",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 94,
          "place": "— Mairie de Bouvesse-Quirieu · Route du Rolland, 38390 Bouvesse-Quirieu · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 115,
          "place": "abrp — Intermarché · Avenue du Colonel Chambonnet, 01500 Ambérieu-en-Bugey · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 115,
          "place": "— Sowatt Solutions · 1 Avenue du Colonel Chambonnet, 01500 Ambérieu-en-Bugey",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 141,
          "place": "abrp — Mairie de Montagnat · 1655 Route du Village, 01250 Montagnat · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 141,
          "place": "comm — Restaurant Le Pétrin · 60 Route du Village, 01250 Montagnat",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 138,
          "place": "— Supercharger Tesla · Route de Pont d'Ain, 01250 Tossiat · WC PMR · 24/24",
          "note": "2/2 T2A · 4 kW · Charge à destination 4 kW · WC PMR 24/24 & repos",
          "soc": null,
          "charge": false
        },
        {
          "km": 258,
          "place": "— Powerdot (Super U) — 1 Rue de Monteiller, 39600 Arbois",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 375,
          "place": "— Aire de la Combe (A36 gratuite) · 25420 Voujeaucourt",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 381,
          "place": "— Station Atlante (Zone Commerciale) · 4 Boulevard Moïse Foglia, 25400 Audincourt",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 382,
          "place": "— Lidl () — 10 Rue de la Croisée, 25400 Taillecourt",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 383,
          "place": "comm — Mairie ( ) — Place de la Mairie, 25400 Taillecourt · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 390,
          "place": "cible · Steven — 12 Avenue du 8 Mai 1945, 25200 Montbéliard",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 378,
          "place": "— Aire de la Combe (A36 gratuite) · 25420 Voujeaucourt",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 249,
          "place": "— Powerdot (Super U) — 1 Rue de Monteiller, 39600 Arbois",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 138,
          "place": "abrp — Mairie de Montagnat · 1655 Route du Village, 01250 Montagnat · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 138,
          "place": "comm — Restaurant Le Pétrin · 60 Route du Village, 01250 Montagnat",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 92,
          "place": "— Mairie de Bouvesse-Quirieu · Route du Rolland, 38390 Bouvesse-Quirieu · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 83,
          "place": "comm — Lidl () · 58 Route de Crémieu, 38230 Tignieu-Jameyzieu",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 36,
          "place": "— Mairie de Oytier-Saint-Oblas · Place de la Mairie, 38780 Oytier-Saint-Oblas · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 0,
          "place": "term · ◉ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        }
      ]
    },
    {
      "id": "trip_06",
      "key": "t6",
      "label": "Trajet 6 — Vivien Champvert • 278 km",
      "title": "Trajet 6 — Vivien Champvert • 278 km",
      "km": 278,
      "steps": [
        {
          "km": 0,
          "place": "term · ▶ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 7,
          "place": "Mairie de Hauterives · Place de la Mairie, 26390 Hauterives · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 48,
          "place": "— Mairie de Oytier-Saint-Oblas · Place de la Mairie, 38780 Oytier-Saint-Oblas · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 106,
          "place": "comm — Mairie de Feurs · 6 Rue des Minimes, 42110 Feurs · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 127,
          "place": "— Aire de Neulise (N82) · 42590 Neulise · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 149,
          "place": "— Port de Roanne · Quai du Commandant de Fourcauld, 42300 Roanne · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 153,
          "place": "— Le Plein (Decathlon Roanne) — 12 Rue des Buttes, 42300 Mably",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 278,
          "place": "Vivien · 2B Beauregard, 58300 Champvert",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 158,
          "place": "— Le Plein (Decathlon Roanne) — 12 Rue des Buttes, 42300 Mably",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 155,
          "place": "— Port de Roanne · Quai du Commandant de Fourcauld, 42300 Roanne · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 112,
          "place": "— Aire de Neulise (N82) · 42590 Neulise · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 78,
          "place": "comm — Mairie de Feurs · 6 Rue des Minimes, 42110 Feurs · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 36,
          "place": "— Mairie de Oytier-Saint-Oblas · Place de la Mairie, 38780 Oytier-Saint-Oblas · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 7,
          "place": "Mairie de Hauterives · Place de la Mairie, 26390 Hauterives · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 0,
          "place": "term · ◉ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        }
      ]
    },
    {
      "id": "trip_07",
      "key": "t7",
      "label": "Trajet 7 — Chrichri Cusset • 221 km",
      "title": "Trajet 7 — Chrichri Cusset • 221 km",
      "km": 221,
      "steps": [
        {
          "km": 0,
          "place": "term · ▶ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 7,
          "place": "Mairie de Hauterives · Place de la Mairie, 26390 Hauterives · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 43,
          "place": "— Mairie de Bourg-Argental · Place de l'Hôtel de Ville, 42220 Bourg-Argental · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 31,
          "place": "— Mairie de Boulieu-lès-Annonay · 3 Rue du 8 Mai 1945, 07100 Boulieu-lès-Annonay · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 106,
          "place": "comm — Mairie de Feurs · 6 Rue des Minimes, 42110 Feurs · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 127,
          "place": "— Aire de Neulise (N82) · 42590 Neulise · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 117,
          "place": "— Mairie de Montverdun · Le Bourg, 42130 Montverdun · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 149,
          "place": "— Port de Roanne · Quai du Commandant de Fourcauld, 42300 Roanne · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 153,
          "place": "— Le Plein (Decathlon Roanne) — 12 Rue des Buttes, 42300 Mably",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 203,
          "place": "cible · Chrichri — 11 Avenue de Vichy, 03300 Cusset",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 158,
          "place": "— Le Plein (Decathlon Roanne) — 12 Rue des Buttes, 42300 Mably",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 155,
          "place": "— Port de Roanne · Quai du Commandant de Fourcauld, 42300 Roanne · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 134,
          "place": "— Mairie de Montverdun · Le Bourg, 42130 Montverdun · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 112,
          "place": "— Aire de Neulise (N82) · 42590 Neulise · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 78,
          "place": "comm — Mairie de Feurs · 6 Rue des Minimes, 42110 Feurs · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 42,
          "place": "— Mairie de Boulieu-lès-Annonay · 3 Rue du 8 Mai 1945, 07100 Boulieu-lès-Annonay · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 38,
          "place": "— Mairie de Bourg-Argental · Place de l'Hôtel de Ville, 42220 Bourg-Argental · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 7,
          "place": "Mairie de Hauterives · Place de la Mairie, 26390 Hauterives · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 0,
          "place": "term · ◉ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        }
      ]
    },
    {
      "id": "trip_08",
      "key": "t8",
      "label": "Trajet 8 — Gilou Pouzac • 619 km",
      "title": "Trajet 8 — Gilou Pouzac • 619 km",
      "km": 619,
      "steps": [
        {
          "km": 0,
          "place": "term · ▶ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 7,
          "place": "Mairie de Hauterives · Place de la Mairie, 26390 Hauterives · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 31,
          "place": "— Mairie de Boulieu-lès-Annonay · 3 Rue du 8 Mai 1945, 07100 Boulieu-lès-Annonay · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 32,
          "place": "— Mairie de Saint-Romain-d'Ay · Le Village, 07290 Saint-Romain-d'Ay · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 58,
          "place": "— Mairie de Riotord · Place de la Mairie, 43220 Riotord · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 88,
          "place": "comm — Hôtel de Ville — Place de la Victoire, 43200 Yssingeaux",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 96,
          "place": "— Mairie du Pertuis · Le Bourg, 43200 Le Pertuis · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 111,
          "place": "— Auchan (Izivia) · Avenue Charles Dupuy, 43700 Brives-Charensac · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 111,
          "place": "— Powerdot (Grand Frais) — 127B Avenue Charles Dupuy, 43700 Brives-Charensac",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 131,
          "place": "— Mairie de Cayres · Route du Lac du Bouchet, 43510 Cayres · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 185,
          "place": "— Powerdot (But) — 31 Avenue de Ramilles, 48000 Mende",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 185,
          "place": "— Place du Foirail · 48000 Mende · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 275,
          "place": "— Powerdot (Le Géant du Meuble) — 110 Avenue Joël Pilon, 12740 Sébazac-Concourès",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 356,
          "place": "— Station Atlante (La Mie de Pain) · 570 Rue des Portes d'Albi, 81000 Albi",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 450,
          "place": "— Station Atlante (Norauto) · 32 Chemin de la Salvetat, 31770 Colomiers",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 598,
          "place": "cible · Gilou — 1 Impasse du Coustou, 65200 Pouzac",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 480,
          "place": "— Station Atlante (Norauto) · 32 Chemin de la Salvetat, 31770 Colomiers",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 394,
          "place": "— Station Atlante (La Mie de Pain) · 570 Rue des Portes d'Albi, 81000 Albi",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 312,
          "place": "— Powerdot (Le Géant du Meuble) — 110 Avenue Joël Pilon, 12740 Sébazac-Concourès",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 210,
          "place": "— Powerdot (But) — 31 Avenue de Ramilles, 48000 Mende",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 210,
          "place": "— Place du Foirail · 48000 Mende · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 142,
          "place": "— Mairie de Cayres · Route du Lac du Bouchet, 43510 Cayres · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 117,
          "place": "— Powerdot (Grand Frais) — 127B Avenue Charles Dupuy, 43700 Brives-Charensac",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 108,
          "place": "— Auchan (Izivia) · Avenue Charles Dupuy, 43700 Brives-Charensac · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 96,
          "place": "— Mairie du Pertuis · Le Bourg, 43200 Le Pertuis · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 58,
          "place": "— Mairie de Riotord · Place de la Mairie, 43220 Riotord · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 45,
          "place": "— Mairie de Saint-Romain-d'Ay · Le Village, 07290 Saint-Romain-d'Ay · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 42,
          "place": "— Mairie de Boulieu-lès-Annonay · 3 Rue du 8 Mai 1945, 07100 Boulieu-lès-Annonay · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 7,
          "place": "Mairie de Hauterives · Place de la Mairie, 26390 Hauterives · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 0,
          "place": "term · ◉ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        }
      ]
    },
    {
      "id": "trip_09",
      "key": "t9",
      "label": "Trajet 9 — Plug Inn Fast Charge Dole • 275 km",
      "title": "Trajet 9 — Plug Inn Fast Charge Dole • 275 km",
      "km": 275,
      "steps": [
        {
          "km": 0,
          "place": "term · ▶ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 7,
          "place": "Mairie de Hauterives · Place de la Mairie, 26390 Hauterives · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 48,
          "place": "— Mairie de Oytier-Saint-Oblas · Place de la Mairie, 38780 Oytier-Saint-Oblas · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 77,
          "place": "comm — Lidl () · 58 Route de Crémieu, 38230 Tignieu-Jameyzieu",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 77,
          "place": "Mairie de Tignieu-Jameyzieu · Place de la Mairie, 38230 Tignieu-Jameyzieu · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 115,
          "place": "abrp — Intermarché · Avenue du Colonel Chambonnet, 01500 Ambérieu-en-Bugey · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 115,
          "place": "— Sowatt Solutions · 1 Avenue du Colonel Chambonnet, 01500 Ambérieu-en-Bugey",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 141,
          "place": "abrp — Mairie de Montagnat · 1655 Route du Village, 01250 Montagnat · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 141,
          "place": "comm — Restaurant Le Pétrin · 60 Route du Village, 01250 Montagnat",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 247,
          "place": "comm — Powerdot (Super U) — 25 Route de Dole, 39800 Poligny",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 247,
          "place": "comm — Champ de Foire (Secours) · Avenue Foch, 39800 Poligny · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 275,
          "place": "cible · Concession Renault Dole — 15 Avenue du Maréchal Juin, 39100 Dole",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 217,
          "place": "comm — Powerdot (Super U) — 25 Route de Dole, 39800 Poligny",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 217,
          "place": "comm — Champ de Foire (Secours) · Avenue Foch, 39800 Poligny · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 139,
          "place": "comm — Restaurant Le Pétrin · 60 Route du Village, 01250 Montagnat",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 138,
          "place": "abrp — Mairie de Montagnat · 1655 Route du Village, 01250 Montagnat · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 104,
          "place": "comm — Intermarché · Avenue du Colonel Chambonnet, 01500 Ambérieu-en-Bugey · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 83,
          "place": "comm — Lidl () · 58 Route de Crémieu, 38230 Tignieu-Jameyzieu",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 36,
          "place": "— Mairie de Oytier-Saint-Oblas · Place de la Mairie, 38780 Oytier-Saint-Oblas · WC PMR",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 7,
          "place": "Mairie de Hauterives · Place de la Mairie, 26390 Hauterives · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 0,
          "place": "term · ◉ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        }
      ]
    },
    {
      "id": "trip_10",
      "key": "t10",
      "label": "Trajet 10 — Oraison (04700)",
      "title": "Trajet 10 — Oraison (04700)",
      "km": 268,
      "steps": [
        {
          "km": 0,
          "place": "Départ 90 % · ▶ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 19,
          "place": "Place Aristide Briand · 26240 Saint-Vallier · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 78,
          "place": "Lidl ( / Lidl Plus ) — 112 Avenue Jean Jaurès, 26200 Montélimar",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 142,
          "place": "Powerdot · Super U — Avenue du Mont Ventoux, 84200 Carpentras · WC PMR",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 206,
          "place": "Sowatt · Intermarché — Rue de la Burlière, 84120 Pertuis · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 251,
          "place": "Lidl ( / Lidl Plus ) — Zone Saint-Maurice, 04100 Manosque",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 268,
          "place": "Oraison (04700)",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        }
      ]
    },
    {
      "id": "trip_11",
      "key": "t11",
      "label": "Trajet 11 — Saint-Porchaire (17250)",
      "title": "Trajet 11 — Saint-Porchaire (17250)",
      "km": 597,
      "steps": [
        {
          "km": 0,
          "place": "Départ 90 % · ▶ DOMICILE",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 19,
          "place": "Place Aristide Briand · 26240 Saint-Vallier · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        },
        {
          "km": 78,
          "place": "Lidl ( / Lidl Plus ) — 100 Rue de la République, 42152 L'Horme",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 148,
          "place": "Powerdot · Super U — Avenue de la Gare, 42600 Savigneux · WC PMR",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 218,
          "place": "Sowatt · Intermarché — Rue de la Gare, 63300 Thiers · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 294,
          "place": "Lidl ( / Lidl Plus ) — Avenue de l'Europe, 63200 Riom",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 369,
          "place": "Powerdot · Super U — Route de Guéret, 23200 Aubusson · WC PMR",
          "note": "4/4 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 445,
          "place": "Sowatt · Intermarché — Avenue du Limousin, 23000 Guéret · WC PMR · 24/24",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 518,
          "place": "Lidl ( / Lidl Plus ) — Avenue de Limoges, 87200 Saint-Junien",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": true
        },
        {
          "km": 597,
          "place": "Saint-Porchaire (17250)",
          "note": "2/2 T2S · 22 kW",
          "soc": null,
          "charge": false
        }
      ]
    }
  ]
};
  const TELEMETRY_TRUTH = Object.freeze(SEED.truth);
  const TRIPS = SEED.trips;

  function sanitizeTelemetry(incoming) {
    const base = { ...TELEMETRY_TRUTH.fallbackSnapshot };
    if (!incoming || typeof incoming !== "object") return base;

    const isCharging = Number(incoming.is_charging ?? base.is_charging) === 1 ? 1 : 0;
    const speed = Number.isFinite(Number(incoming.speed)) ? Number(incoming.speed) : 0;
    const rawSoc = Number(incoming.soc);
    const invalidSleepZero = rawSoc === 0 && isCharging === 0 && speed === 0;

    return {
      ...base,
      ...incoming,
      soc: !Number.isFinite(rawSoc) || invalidSleepZero ? base.soc : rawSoc,
      soh: TELEMETRY_TRUTH.sohPercent,
      odometer: Number.isFinite(Number(incoming.odometer)) && Number(incoming.odometer) > 0
        ? Number(incoming.odometer)
        : base.odometer,
      is_charging: isCharging,
      speed,
      power: Number.isFinite(Number(incoming.power)) ? Number(incoming.power) : 0
    };
  }

  function buildPayload(overrideTelemetry) {
    const telemetry = sanitizeTelemetry(overrideTelemetry);
    const activeTrip = TRIPS[0] || null;
    return {
      meta: {
        schema: "zoe.ventilator.v1",
        generatedAt: new Date().toISOString(),
        tripsCount: TRIPS.length,
        telemetryTrusted: false,
        reason: "12V_sleep_fallback_31dec"
      },
      telemetry,
      activeTrip,
      trips: TRIPS,
      bornes: []
    };
  }

  function ventilate(overrideTelemetry) {
    const payload = buildPayload(overrideTelemetry);
    window.ZOE_DATA = payload;
    window.zoeCurrentTrip = payload.activeTrip;
    window.dispatchEvent(new CustomEvent("zoe:data-ventilated", { detail: payload }));
    return payload;
  }

  window.ZOE_VENTILATOR = Object.freeze({
    truth: TELEMETRY_TRUTH,
    SEED_TRIPS: TRIPS,
    sanitizeTelemetry,
    buildPayload,
    ventilate,
    getData: () => window.ZOE_DATA || buildPayload()
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => ventilate(), { once: true });
  } else {
    ventilate();
  }
})();
