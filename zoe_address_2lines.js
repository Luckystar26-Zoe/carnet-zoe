(() => {
  "use strict";

  const PLACE_RULES = [
    { key: "domicile", file: "./assets/domicile.png", label: "Domicile" },
    { key: "mairie", file: "./assets/mairie.png", label: "Mairie" },
    { key: "hôtel de ville", file: "./assets/mairie.png", label: "Mairie" },
    { key: "aire", file: "./assets/aire_de_repos.png", label: "Aire de repos" }
  ];

  const OPERATOR_RULES = [
    { key: "lidl", file: "./assets/lidl.png", label: "Lidl" },
    { key: "intermarch", file: "./assets/intermarche.png", label: "Intermarché" },
    { key: "leclerc", file: "./assets/leclerc.png", label: "E.Leclerc" },
    { key: "super u", file: "./assets/superu.png", label: "Super U" },
    { key: "auchan", file: "./assets/auchan.png", label: "Auchan" },
    { key: "carrefour", file: "./assets/carrefour.png", label: "Carrefour" },
    { key: "decathlon", file: "./assets/leplein.png", label: "Decathlon" },
    { key: "charge-elec", file: "./assets/charge-elec.png", label: "Charge-Elec" },
    { key: "chargepoint", file: "./assets/chargepoint.png", label: "ChargePoint" },
    { key: "freshmile", file: "./assets/freshmile.png", label: "Freshmile" },
    { key: "ionity", file: "./assets/ionity.png", label: "Ionity" },
    { key: "izivia", file: "./assets/izivia.png", label: "Izivia" },
    { key: "atlante", file: "./assets/atlante.png", label: "Atlante" },
    { key: "fastned", file: "./assets/fastned.png", label: "Fastned" },
    { key: "plug inn", file: "./assets/pluginn.png", label: "Plug Inn" },
    { key: "sowatt", file: "./assets/sowattsolutions.png", label: "Sowatt" },
    { key: "tesla", file: "./assets/tesla.png", label: "Tesla" },
    { key: "alpine", file: "./assets/alpine.png", label: "Alpine" },
    { key: "renault", file: "./assets/renault.png", label: "Renault" }
  ];

  function escapeHtml(v) {
    return String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeFrenchAddress(raw) {
    const original = String(raw || "")
      .replace(/^(?:term|comm|abrp|cible)\s*[·—\-]+\s*/i, "")
      .replace(/\s*\(\s*\)\s*/g, " ")
      .replace(/\s{2,}/g, " ")
      .trim();
    if (!original) return "Adresse non renseignée";
    const dotParts = original.split("·").map((s) => s.trim()).filter(Boolean);
    const addr = dotParts.length >= 2 ? dotParts.slice(1).join(" · ") : original;
    return addr.replace(/(?:\s*·\s*(?:WC PMR|24\/24))+$/i, "").trim() || original;
  }

  function makeImg(rule) {
    return (
      `<img src="${escapeHtml(rule.file)}" alt="${escapeHtml(rule.label)}" ` +
      `class="zoe-brand-logo" style="height:18px;width:auto;vertical-align:middle;border-radius:3px;" ` +
      `onerror="this.dataset.failed='1';this.remove();" />`
    );
  }

  function formatStepAddressCell(step) {
    const rawPlace = String((step && step.place) || "").trim();
    const hay = `${rawPlace} ${(step && step.note) || ""}`.toLowerCase();

    const placeHit = PLACE_RULES.find((r) => hay.includes(r.key)) || null;
    const opHit = OPERATOR_RULES.find((r) => hay.includes(r.key)) || null;

    // Maximum 2 logos distincts sur la ligne 1 (lieu + opérateur)
    const logos = [];
    for (const hit of [placeHit, opHit]) {
      if (hit && !logos.some((x) => x.file === hit.file)) {
        logos.push(hit);
      }
      if (logos.length === 2) break;
    }

    const headText = rawPlace
      .replace(/^(?:term|comm|abrp|cible)\s*[·—\-]+\s*/i, "")
      .replace(/^[▶◉]\s*/, "")
      .split(/\s*·\s*/)[0]
      .trim();

    const fallbackText =
      (logos.length ? logos.map((x) => x.label).join(" · ") : "") ||
      headText ||
      rawPlace ||
      "Étape";

    const line1Html = logos.length
      ? logos.map(makeImg).join("")
      : `<span>${escapeHtml(fallbackText)}</span>`;

    const line2Html = escapeHtml(normalizeFrenchAddress(rawPlace));

    return (
      `<div class="zoe-addr-cell" style="display:flex;flex-direction:column;gap:3px;line-height:1.3;">` +
        `<div class="zoe-addr-line1" style="display:flex;align-items:center;gap:6px;font-weight:600;" data-fallback="${escapeHtml(fallbackText)}">${line1Html}</div>` +
        `<div class="zoe-addr-line2" style="opacity:.82;font-size:.92em;">${line2Html}</div>` +
      `</div>`
    );
  }

  window.zoeFormatStepAddressCell = formatStepAddressCell;
})();
