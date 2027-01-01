(() => {
  const UNIFIED_KEY = "zoe_unified_data_v1";
  const TELEMETRY_KEY = "zoe_last_valid_telemetry_v1";
  const DEFAULTS = Object.freeze({ soc: 100, soh: 81, odo: 162259 });
  const toNum = (v, fb) => {
    if (v === null || v === undefined || v === "") return fb;
    const n = Number(String(v).replace(",", ".").replace(/\s+/g, ""));
    return Number.isFinite(n) ? n : fb;
  };
  function normalizeTrips(raw) {
    if (!raw || typeof raw !== "object") return [];
    return Object.entries(raw)
      .filter(([k, v]) => /^t\d+$/i.test(k) && v && typeof v === "object")
      .map(([id, v]) => ({
        id,
        title: v.t || id.toUpperCase(),
        km: toNum(v.km, 0),
        date: v.date || "-",
        status: v.option ? "Optionnel" : "Actif",
        steps: Array.isArray(v.steps)
          ? v.steps.map((s) => ({
              km: toNum(s.k ?? s.km, 0),
              place: s.r || s.place || "",
              note: s.note || s.pdc || "-",
              soc: s.soc ?? "-",
              charge: Boolean(s.charge || (s.n && s.n !== "-"))
            }))
          : []
      }));
  }
  async function ventilate() {
    let current = {};
    try { current = JSON.parse(localStorage.getItem(UNIFIED_KEY) || "{}"); } catch (_) {}
    let tRaw = {};
    try { tRaw = JSON.parse(localStorage.getItem(TELEMETRY_KEY) || "{}"); } catch (_) {}
    const telemetry = {
      soc: toNum(tRaw.soc ?? current.telemetry?.soc, DEFAULTS.soc),
      soh: toNum(tRaw.soh ?? current.telemetry?.soh, DEFAULTS.soh),
      odo: toNum(tRaw.odo ?? current.telemetry?.odo, DEFAULTS.odo)
    };
    let trips = Array.isArray(current.trips) ? current.trips : [];
    if (!trips.length) {
      try {
        const res = await fetch("./trips_zoe.json", { cache: "no-store" });
        if (res.ok) trips = normalizeTrips(await res.json());
      } catch (_) {}
    }
    const unified = { ...current, telemetry, trips };
    try {
      localStorage.setItem(UNIFIED_KEY, JSON.stringify(unified));
      localStorage.setItem(TELEMETRY_KEY, JSON.stringify(telemetry));
    } catch (_) {}
    window.ZoeVentilator = { SEED_TRIPS: trips, key: UNIFIED_KEY };
    window.dispatchEvent(new CustomEvent("zoe:data-ventilated", { detail: unified }));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ventilate, { once: true });
  else ventilate();
})();