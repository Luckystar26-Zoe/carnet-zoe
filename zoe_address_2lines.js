(() => {
  "use strict";

  const BRAND_RULES = [
    { key: "domicile", file: "./assets/domicile.png", label: "Domicile", stripPlace: /^(?:term\s*·\s*)?[▶◉]?\s*domicile\b/i },
    { key: "lidl", file: "./assets/lidl.png", label: "Lidl", stripPlace: /\blidl\b(?:\s*\(\s*\))?/i },
    { key: "intermarch", file: "./assets/intermarche.png", label: "Intermarché", stripPlace: /\bintermarch[ée]\b/i },
    { key: "leclerc", file: "./assets/leclerc.png", label: "E.Leclerc", stripPlace: /\be\.?\s*leclerc\b(?:\s*\([^)]*\))?/i },
    { key: "super u", file: "./assets/superu.png", label: "Super U", stripPlace: /\bsuper\s*u\b/i },
    { key: "auchan", file: "./assets/auchan.png", label: "Auchan", stripPlace: /\bauchan\b/i },
    { key: "carrefour", file: "./assets/carrefour.png", label: "Carrefour", stripPlace: /\bcarrefour\b/i },
    { key: "decathlon", file: "./assets/leplein.png", label: "Decathlon", stripPlace: /\bdecathlon\b/i },
    { key: "charge-elec", file: "./assets/charge-elec.png", label: "Charge-Elec", stripPlace: /\bcharge-elec\b/i },
    { key: "chargepoint", file: "./assets/chargepoint.png", label: "ChargePoint", stripPlace: /\bchargepoint\b/i },
    { key: "freshmile", file: "./assets/freshmile.png", label: "Freshmile", stripPlace: /\bfreshmile\b/i },
    { key: "ionity", file: "./assets/ionity.png", label: "Ionity", stripPlace: /\bionity\b/i },
    { key: "izivia", file: "./assets/izivia.png", label: "Izivia", stripPlace: /\bizivia\b/i },
    { key: "atlante", file: "./assets/atlante.png", label: "Atlante", stripPlace: /\batlante\b/i },
    { key: "fastned", file: "./assets/fastned.png", label: "Fastned", stripPlace: /\bfastned\b/i },
    { key: "plug inn", file: "./assets/pluginn.png", label: "Plug Inn", stripPlace: /\bplug\s*inn\b/i },
    { key: "sowatt", file: "./assets/sowattsolutions.png", label: "Sowatt", stripPlace: /\bsowatt(?:\s+solutions)?\b/i },
    { key: "tesla", file: "./assets/tesla.png", label: "Tesla", stripPlace: /\bsupercharger\s+tesla\b|\btesla\b/i },
    { key: "alpine", file: "./assets/alpine.png", label: "Alpine", stripPlace: /\balpine(?:\s+store)?\b/i },
    { key: "renault", file: "./assets/renault.png", label: "Renault", stripPlace: /\b(?:concession\s+)?renault\b/i },
    { key: "mairie", file: "./assets/commerce.png", label: "Mairie", stripPlace: /\bmairie\s+(?:de|du|des|d')\s*[^·—\-]+/i },
    { key: "aire", file: "./assets/aire_de_repos.png", label: "Aire de repos", stripPlace: /\baire\s+(?:de|du|des|d')\s*[^·—\-]+/i }
  ];

  function escapeHtml(v) {
    return String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeFrenchAddress(raw) {
    const cleaned = String(raw || "")
      .replace(/^(?:term|comm|abrp|cible)\s*[·—\-]+\s*/i, "")
      .replace(/\s*\(\s*\)\s*/g, " ")
      .replace(/\s{2,}/g, " ")
      .trim();

    const parts = cleaned.split(/\s*[·—–-]+\s*/).map((p) => p.trim()).filter(Boolean);
    const cpIdx = parts.findIndex((p) => /\b\d{5}\b/.test(p));
    let street = "";
    let cityLine = "";

    if (cpIdx >= 0) {
      cityLine = parts[cpIdx].replace(/\s*·.*$/, "").trim();
      const prev = cpIdx > 0 ? parts[cpIdx - 1] : "";
      if (prev && !/^(?:mairie|lidl|intermarch|leclerc|super u|auchan|carrefour|atlante|sowatt|tesla|alpine|renault|aire|restaurant|port)\b/i.test(prev)) {
        street = prev;
      }
      const m = cityLine.match(/(\d{5})\s+(.+)/);
      if (m) {
        cityLine = `${m[1]} ${m[2].toUpperCase()}`;
      }
    }

    const line2 = [street, cityLine].filter(Boolean).join(", ");
    return line2 || cleaned || "Adresse non renseignée";
  }

  function formatStepAddressCell(step) {
    const rawPlace = String((step && step.place) || "").trim();
    const hay = `${rawPlace} ${(step && step.note) || ""}`.toLowerCase();

    let hit = BRAND_RULES.find((b) => hay.includes(b.key));
    if (!hit && /\b(?:mairie|hôtel de ville)\b/i.test(rawPlace)) {
      hit = BRAND_RULES.find((b) => b.key === "mairie");
    }

    let labelText = rawPlace
      .replace(/^(?:term|comm|abrp|cible)\s*[·—\-]+\s*/i, "")
      .replace(/^[▶◉]\s*/, "")
      .split(/\s*·\s*/)[0]
      .trim();

    if (hit && hit.stripPlace) {
      labelText = labelText.replace(hit.stripPlace, "").replace(/^[—–\-·,\s]+|[—–\-·,\s]+$/g, "").trim();
    }

    const line1Parts = [];
    if (hit) {
      line1Parts.push(
        `<img src="${escapeHtml(hit.file)}" alt="${escapeHtml(hit.label)}" ` +
        `class="zoe-brand-logo" style="height:18px;width:auto;vertical-align:middle;margin-right:6px;border-radius:3px;" ` +
        `onerror="this.dataset.failed='1';this.remove();" />`
      );
      if (labelText && labelText.toLowerCase() !== hit.label.toLowerCase()) {
        line1Parts.push(`<span>${escapeHtml(labelText)}</span>`);
      } else if (!rawPlace) {
        line1Parts.push(`<span>${escapeHtml(hit.label)}</span>`);
      }
    } else {
      line1Parts.push(`<span>${escapeHtml(labelText || rawPlace || "Étape")}</span>`);
    }

    const line1Fallback = escapeHtml(hit ? hit.label : (labelText || rawPlace || "Étape"));
    const line2 = escapeHtml(normalizeFrenchAddress(rawPlace));

    return (
      `<div class="zoe-addr-cell" style="display:flex;flex-direction:column;gap:3px;line-height:1.3;">` +
        `<div class="zoe-addr-line1" style="display:flex;align-items:center;gap:4px;font-weight:600;" data-fallback="${line1Fallback}">${line1Parts.join("")}</div>` +
        `<div class="zoe-addr-line2" style="opacity:.82;font-size:.92em;">${line2}</div>` +
      `</div>`
    );
  }

  window.zoeFormatStepAddressCell = formatStepAddressCell;
})();
