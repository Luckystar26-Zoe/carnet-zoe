(() => {
  "use strict";

  // Adresse conservée pour les calculs kilométriques uniquement (jamais affichée en clair)
  window.ZOE_HOME_ADDRESS = "202 impasse des Chênes, 26330 Saint-Martin-d'Août";

  const RECT_PLACE_RULES = [
    { key: "domicile", file: "./assets/domicile.png", label: "Domicile", shape: "rect" },
    { key: "mairie", file: "./assets/mairie.png", label: "Mairie", shape: "rect" },
    { key: "aire", file: "./assets/aire_de_repos.png", label: "Aire de repos", shape: "rect" }
  ];

  const SUPERMARKET_KEYS = [
    "lidl", "intermarch", "leclerc", "super u", "superu", "auchan", "carrefour"
  ];

  const SQUARE_OPERATOR_RULES = [
    { key: "lidl", file: "./assets/lidl.png", label: "Lidl", shape: "square" },
    { key: "intermarch", file: "./assets/intermarche.png", label: "Intermarché", shape: "square" },
    { key: "leclerc", file: "./assets/leclerc.png", label: "E.Leclerc", shape: "square" },
    { key: "super u", file: "./assets/superu.png", label: "Super U", shape: "square" },
    { key: "auchan", file: "./assets/auchan.png", label: "Auchan", shape: "square" },
    { key: "carrefour", file: "./assets/carrefour.png", label: "Carrefour", shape: "square" },
    { key: "charge-elec", file: "./assets/charge-elec.png", label: "Charge-Elec", shape: "square" },
    { key: "chargepoint", file: "./assets/chargepoint.png", label: "ChargePoint", shape: "square" },
    { key: "freshmile", file: "./assets/freshmile.png", label: "Freshmile", shape: "square" },
    { key: "ionity", file: "./assets/ionity.png", label: "Ionity", shape: "square" },
    { key: "izivia", file: "./assets/izivia.png", label: "Izivia", shape: "square" },
    { key: "atlante", file: "./assets/atlante.png", label: "Atlante", shape: "square" },
    { key: "fastned", file: "./assets/fastned.png", label: "Fastned", shape: "square" },
    { key: "plug inn", file: "./assets/pluginn.png", label: "Plug Inn", shape: "square" },
    { key: "sowatt", file: "./assets/sowattsolutions.png", label: "Sowatt", shape: "square" },
    { key: "tesla", file: "./assets/tesla.png", label: "Tesla", shape: "square" },
    { key: "alpine", file: "./assets/alpine.png", label: "Alpine", shape: "square" },
    { key: "renault", file: "./assets/renault.png", label: "Renault", shape: "square" }
  ];

  const ABRP_LOGO = { key: "abrp", file: "./assets/ABRP.png", label: "ABRP", shape: "square" };
  const COMMERCE_LOGO = { key: "commerce", file: "./assets/commerce.png", label: "Commerce", shape: "rect" };

  function trimEdgeToAlnum(text, allowEmpty = false) {
    const s = String(text ?? "").replace(/\s+/g, " ").trim();
    if (!s) return "";
    const cleaned = s
      .replace(/^[^\p{L}\p{N}]+/u, "")
      .replace(/[^\p{L}\p{N}]+$/u, "")
      .trim();
    if (cleaned) return cleaned;
    return allowEmpty ? "" : s;
  }

  function escapeHtml(v) {
    return String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isDomicileStep(rawPlace, note) {
    return /\bdomicile\b/i.test(`${rawPlace || ""} ${note || ""}`);
  }

  function normalizeFrenchAddress(raw) {
    const original = String(raw || "")
      .replace(/^(?:term|comm|abrp|cible)\s*[·—\-]+\s*/i, "")
      .replace(/\s*\(\s*\)\s*/g, " ")
      .replace(/\s{2,}/g, " ")
      .trim();
    if (!original) return "Adresse non renseignée";
    const dotParts = original.split("·").map((s) => s.trim()).filter(Boolean);
    const dedupLogos = orderedLogos.filter((r) => {
      const k = `${r.key || ''}|${r.file || ''}`;
      if (zoeSeenLogos.has(k)) return false;
      zoeSeenLogos.add(k);
      return true;
    });
    const addr = dotParts.length >= 2 ? dotParts.slice(1).join(" · ") : original;
    const trimmed = addr.replace(/(?:\s*·\s*(?:WC PMR|24\/24))+$/i, "").trim() || original;
    return trimEdgeToAlnum(trimmed) || "Adresse non renseignée";
  }

  function makeLogoHtml(rule, onErrorAttr) {
    const cls = rule.shape === "rect" ? "zoe-logo-rect" : "zoe-logo-square";
    const dims = rule.shape === "rect"
      ? "height:22px;width:auto;max-width:76px;object-fit:contain;"
      : "width:22px;height:22px;object-fit:contain;";
    const err = onErrorAttr || `this.dataset.failed='1';this.remove();`;
    return (
      `<img src="${escapeHtml(rule.file)}" alt="${escapeHtml(rule.label)}" ` +
      `class="zoe-brand-logo ${cls}" style="${dims}vertical-align:middle;border-radius:3px;" ` +
      `onerror="${err}" />`
    );
  }

  
function zoeCleanLine2Text(line2Raw, line1Raw, fallbackRaw) {
  const norm = (s) => String(s || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const l2 = String(line2Raw || '').trim();
  if (!l2) return '';
  const n2 = norm(l2);
  const n1 = norm(line1Raw);
  const nf = norm(fallbackRaw);
  if (n2 && (n2 === n1 || n2 === nf)) return '';
  // Retire un préfixe identique au libellé de ligne 1 suivi d'un séparateur
  const parts = l2.split(/\s+(?:—|--|-|·|\|)\s+/);
  if (parts.length > 1) {
    const first = norm(parts[0]);
    if (first && (first === n1 || first === nf)) {
      return parts.slice(1).join(' · ').trim();
    }
  }
  return l2;
}

function formatStepAddressCell(step) {
    const rawPlace = String((step && step.place) || "").trim();
    const note = String((step && step.note) || "").trim();

    // Exception Domicile : adresse masquée, 1 seule ligne, logo remplace intégralement si disponible
    if (isDomicileStep(rawPlace, note)) {
      const domErr =
        "this.dataset.failed='1';" +
        "const s=document.createElement('span');s.textContent='Domicile';" +
        "this.replaceWith(s);";
      return (
        `<div class="zoe-addr-cell zoe-addr-home" style="display:flex;align-items:center;line-height:1.3;" data-home-masked="1">` +
          makeLogoHtml({ key: "domicile", file: "./assets/domicile.png", label: "Domicile", shape: "rect" }, domErr) +
        `</div>`
      );
    }

    const hasAbrp = /\babrp\b/i.test(rawPlace);

    const cleanPlace = rawPlace
      .replace(/\babrp\s*(?:[·—\-]+\s*)?/gi, "")
      .replace(/^(?:term|comm|cible)\s*[·—\-]+\s*/i, "")
      .replace(/^[▶◉]\s*/, "")
      .trim();

    const hay = `${cleanPlace} ${note}`.toLowerCase();
    const isPlace = RECT_PLACE_RULES.some((r) => hay.includes(r.key)) || /\b(?:mairie|h[oô]tel de ville)\b/i.test(hay);
    const isSupermarket = SUPERMARKET_KEYS.some((k) => hay.includes(k));
    const isRestaurant = /\brestaurant\b/i.test(cleanPlace);
    const isCraftOrTrade = /\b(?:commerce|commer[cç]ant|artisan|boulanger(?:ie)?|p[aâ]tisserie|boucherie|charcuterie|garage|atelier|boutique|magasin|opticien|pharmacie|coiffeur|pressing|quincaillerie)\b/i.test(`${cleanPlace} ${note}`);
    const isCommerce = !isPlace && !isSupermarket && !isRestaurant && isCraftOrTrade;

    const opHit = SQUARE_OPERATOR_RULES.find((r) => hay.includes(r.key)) || null;
    const placeHit = RECT_PLACE_RULES.find((r) => hay.includes(r.key)) || (isCommerce ? COMMERCE_LOGO : null);

    // Maximum 2 logos lieu/opérateur + ABRP autorisé en 3e badge hors quota
    const entityLogos = [];
    for (const hit of [opHit, placeHit]) {
      if (hit && !entityLogos.some((x) => x.file === hit.file)) entityLogos.push(hit);
      if (entityLogos.length === 2) break;
    }
    const logos = hasAbrp
      ? [...entityLogos.filter((x) => x.file !== ABRP_LOGO.file), ABRP_LOGO]
      : entityLogos;

    const headText = cleanPlace.split(/\s*·\s*/)[0].trim();
    const fallbackText =
      (logos.length ? logos.map((x) => x.label).join(" ") : "") ||
      headText ||
      rawPlace ||
      "Étape";

    const abrpHit = (typeof hasAbrp !== 'undefined' && hasAbrp && typeof ABRP_LOGO !== 'undefined') ? ABRP_LOGO : null;
    const PLUG_INN_META = {
      key: 'pluginn',
      label: 'Plug Inn Fast Charge',
      file: './assets/pluginn.png',
      shape: 'rect',
      contextNote: 'Souvent accolée à Renault ou Alpine Store, mais aussi sur parking restaurant/commerce ou à proximité',
      amenities: ['Lounge fermé', 'WC', 'Distributeurs nourriture/boissons', 'Espace détente', 'Pièce isolée insonorisée']
    };
    const PLUG_INN_LOUNGE_MAP = {
      villefranche: true,
      saulieu: true,
      dole: true,
      montagnat: false,
      beaune: false
    };
    const PLUG_INN_LOUNGE_ACCESS = {
      codeDigits: 4,
      chargeRequired: true,
      ccs: 'immediate_on_start',
      t2s_22kw: { method: 'support_call', ivr: ['1', '2'] }
    };
    const plugInnHit = /plug[\s_-]*inn|fast[\s_-]*charge/i.test(hay || rawPlace || '') ? PLUG_INN_META : null;
    const restaurantHit = /\brestaurant\b|\bp[eé]trin\b|\bbistro\b|\bauberge\b/i.test(rawPlace || hay || '')
      ? { key: 'restaurant', file: './assets/restaurant.png', label: 'Restaurant', shape: 'rect' } : null;
        const plugInnTitle = (() => {
      const s = String(rawPlace || hay || '').toLowerCase();
      const hasLounge = /villefranche|saulieu|d[oô]le/.test(s) ? true : (/montagnat|beaune/.test(s) ? false : null);
      if (hasLounge === false) return 'Plug Inn Fast Charge — Sans lounge';
      return 'Plug Inn Fast Charge — Lounge : code 4 chiffres (charge requise). CCS : affiché au lancement. T2S 22 kW : appeler SC (1 puis 2).';
    })();

const zoeSeenLogos = new Set();
    const orderedLogos = [abrpHit, (typeof opHit !== 'undefined' ? opHit : null), (typeof plugInnHit !== 'undefined' && (!opHit || opHit.key !== 'pluginn') ? plugInnHit : null), (typeof placeHit !== 'undefined' ? placeHit : null) || (typeof restaurantHit !== 'undefined' ? restaurantHit : null)].filter(Boolean);
    const _zoeSeen = new Set();
    const dedupLogos = orderedLogos.filter((r) => {
      if (!r) return false;
      const k = `${r.key || ''}|${r.file || ''}`;
      if (_zoeSeen.has(k)) return false;
      _zoeSeen.add(k);
      return true;
    });
    const orderedLogosHtml = dedupLogos
      .map((r) => `<img class="zoe-logo zoe-logo-${r.shape || 'square'}" src="${escapeHtml(r.file)}" alt="${escapeHtml(r.label || r.key)}" title="${escapeHtml(r.key === 'pluginn' ? plugInnTitle : (r.label || r.key))}" />`)
      .join('');
    const line1Content = dedupLogos.length ? orderedLogosHtml : escapeHtml(trimEdgeToAlnum(headText, false));

    const line2Html = escapeHtml(normalizeFrenchAddress(rawPlace));
    const cleanLine2Html = zoeCleanLine2Text(line2Html, fallbackText, headText);

    return (
      `<div class="zoe-addr-cell" style="display:flex;flex-direction:column;gap:3px;line-height:1.3;">` +
        `<div class="zoe-addr-line1" style="display:flex;align-items:center;gap:6px;font-weight:600;" data-fallback="${escapeHtml(fallbackText)}">${line1Content}</div>` +
        `<div class="zoe-addr-line2" style="opacity:.82;font-size:.92em;">${typeof cleanLine2Html !== 'undefined' ? cleanLine2Html : line2Html}</div>` +
      `</div>`
    );
  }

  window.zoeFormatStepAddressCell = formatStepAddressCell;
})();
/* zoe-logo-order: abrp-op-place-full-replace */
