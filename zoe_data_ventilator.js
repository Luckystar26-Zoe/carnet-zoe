/* zoe_data_ventilator.js — Source de ventilation ZOE (sans données de trajets inventées) */
(() => {
  "use strict";

  const TELEMETRY_TRUTH = Object.freeze({
    vehicle: "Renault ZOE",
    odometerKm: 162259,
    sohPercent: 81,
    degradationPercent: 19,
    socPercent: 100,
    referenceConsumptionWhPerKm: 145,
    fallbackSnapshot: Object.freeze({
      dateIso: "2026-12-31T08:53:00+01:00",
      utc: 1767225540,
      soc: 100,
      soh: 81,
      odometer: 162259,
      is_charging: 0,
      power: 0,
      speed: 0,
      lat: 45.216,
      lon: 5.069,
      source: "fallback_12v_31dec_night"
    })
  });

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

  const TRIPS = [
    {
      id: "trip_01",
      label: "Modèle Template (référence)",
      km: 144,
      energyKwh: 20.9,
      rechargeKwh: 0,
      estimatedCostEur: 0,
      steps: [
        { km: 0, place: "Départ — Snapshot 31/12", note: "12V HS · Repli", soc: 100, charge: false },
        { km: 144, place: "Arrivée modèle", note: "SOH 81% · 162 259 km", soc: 68, charge: false }
      ]
    },
    ...Array.from({ length: 10 }, (_, idx) => ({
      id: `trip_${String(idx + 2).padStart(2, "0")}`,
      label: `Trajet ${idx + 2} (à importer)`,
      km: null,
      energyKwh: null,
      rechargeKwh: null,
      estimatedCostEur: null,
      steps: []
    }))
  ];

  function buildPayload(overrideTelemetry) {
    const telemetry = sanitizeTelemetry(overrideTelemetry);
    const activeTrip = TRIPS[0];
    return {
      meta: {
        schema: "zoe.ventilator.v1",
        generatedAt: new Date().toISOString(),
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
