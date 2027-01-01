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
  const rawPlace = String((step && (step.place || step.label || step.title || step.name)) || '').trim();
  const rawAddr = String((step && (step.address || step.addr || step.adresse || step.subtitle)) || '').trim();
  const rawServices = String((step && (step.services || step.service || step.charge)) || '').trim();
  const tripTitle = String((document.querySelector('h1, h2, .trip-title, [data-trip-title]') && document.querySelector('h1, h2, .trip-title, [data-trip-title]').textContent) || document.title || '').trim();
  const hay = [rawPlace, rawAddr, rawServices, tripTitle].join(' ');
  const hayLow = hay.toLowerCase();

  const escapeHtml = (typeof window.escapeHtml === 'function')
    ? window.escapeHtml
    : (v) => String(v || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  const trimEdge = (typeof trimEdgeToAlnum === 'function')
    ? (t) => trimEdgeToAlnum(t, false)
    : (t) => String(t || '').replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').trim();

  const hasAbrp = /\babrp\b/i.test(hay);
  const abrpLogo = (hasAbrp && typeof ABRP_LOGO !== 'undefined' && ABRP_LOGO)
    ? ABRP_LOGO
    : (hasAbrp ? { key: 'abrp', file: './assets/abrp.png', label: 'ABRP', shape: 'square' } : null);

  const opHit = (typeof detectOperatorLogo === 'function')
    ? detectOperatorLogo(hay)
    : (typeof OP_LOGO !== 'undefined' ? OP_LOGO : null);

  const isPlugInn = /plug[\s_-]*inn|pluginn|fast[\s_-]*charge/i.test(hay);
  const loungeMap = { villefranche: true, saulieu: true, dole: true, montagnat: false, beaune: false };
  const matchedCity = Object.keys(loungeMap).find((k) => hayLow.includes(k));
  const hasLounge = matchedCity ? loungeMap[matchedCity] : null;
  const plugInnTitle = (hasLounge === false)
    ? 'Plug Inn Fast Charge — Sans lounge'
    : 'Plug Inn Fast Charge — Lounge : code 4 chiffres (charge requise). CCS : affiché au lancement. T2S 22 kW : appeler SC (1 puis 2).';

  const plugInnHit = isPlugInn
    ? { key: 'pluginn', file: './assets/pluginn.png', label: 'Plug Inn Fast Charge', shape: 'square', title: plugInnTitle }
    : null;

  const placeHit = (typeof detectPlaceLogo === 'function')
    ? detectPlaceLogo(hay)
    : (typeof PLACE_LOGO !== 'undefined' ? PLACE_LOGO : null);

  const isRestaurant = /\brestaurant\b|\bp[eé]trin\b|\bbistro\b|\bauberge\b/i.test(rawPlace || hay);
  const restaurantHit = (!placeHit && isRestaurant)
    ? { key: 'restaurant', file: './assets/restaurant.png', label: 'Restaurant', shape: 'rect', title: 'Restaurant' }
    : null;

  const rawLogos = [
    abrpLogo,
    opHit,
    (plugInnHit && (!opHit || opHit.key !== 'pluginn')) ? plugInnHit : null,
    placeHit || restaurantHit
  ].filter(Boolean);

  const seen = new Set();
  const dedupLogos = rawLogos.filter((r) => {
    const k = `${r.key || ''}|${r.file || ''}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });

  const orderedLogosHtml = dedupLogos.map((r) => {
    const titleAttr = r.title ? ` title="${escapeHtml(r.title)}"` : '';
    return `<img class="zoe-logo zoe-logo-${r.shape || 'square'}" src="${escapeHtml(r.file)}" alt="${escapeHtml(r.label || r.key)}"${titleAttr} />`;
  }).join('');

  const headText = trimEdge(rawPlace || rawAddr || '');
  const fallbackText = headText || 'Étape';
  const line1Content = dedupLogos.length ? orderedLogosHtml : escapeHtml(fallbackText);

  const norm = (s) => String(s || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

  let line2Text = rawAddr || '';
  const n2 = norm(line2Text);
  const n1 = norm(fallbackText);
  if (!n2 || (n1 && n2 === n1)) {
    line2Text = '';
  } else if (n1 && n2.startsWith(n1 + ' ')) {
    line2Text = line2Text.slice(fallbackText.length).replace(/^\s*(?:—|--|-|·|\|)\s*/, '').trim();
  }
  const line2Html = escapeHtml(line2Text);

  return (
    '<div class="zoe-addr-cell" style="display:flex;flex-direction:column;gap:3px;line-height:1.3;">' +
      `<div class="zoe-addr-line1" style="display:flex;align-items:center;gap:6px;font-weight:600;" data-fallback="${escapeHtml(fallbackText)}">${line1Content}</div>` +
      (line2Html ? `<div class="zoe-addr-line2" style="opacity:.82;font-size:.92em;">${line2Html}</div>` : '') +
    '</div>'
  );
}

  window.zoeFormatStepAddressCell = formatStepAddressCell;
})();
/* zoe-logo-order: abrp-op-place-full-replace */
