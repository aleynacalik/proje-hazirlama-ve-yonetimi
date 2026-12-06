/**
 * ChemFlow.mes - Sicaklik / pH Saliniminin Enerji ve Verime Etkisi
 * Hedef nominal degerler: T_nom = 30.0 C [28-32], pH_nom = 2.5 [2.0-3.0],
 * Baz guc P0 = 42.0 kW, Hedef verim Y0 = 80.0 %.
 */

export const OSCILLATION_CONFIG = Object.freeze({
  nominalTempC: 30.0,
  tempHalfBandC: 2.0,
  nominalPh: 2.5,
  phHalfBand: 0.5,
  basePowerKw: 42.0,
  nominalYieldPct: 80.0,
  coefficients: Object.freeze({
    alphaTemp: 0.015,       // (C)^-2 : sicaklik salinimi karesel guc katsayisi
    alphaPh: 0.08,          // (pH)^-2 : pH salinimi karesel guc katsayisi
    alphaInteraction: 0.01, // (C * pH)^-1 : eszamanli sicaklik-pH etkilesim katsayisi
    betaTempKw: 1.5,        // kW / C : sicaklik bant asimi ceza katsayisi
    betaPhKw: 3.0,          // kW / pH : pH bant asimi ceza katsayisi
    gammaTemp: 0.02,        // (C)^-2 : sicaklik sapmasi verim dusus hizi
    gammaPh: 0.18,          // (pH)^-2 : pH sapmasi verim dusus hizi
    deltaOverrunPct: 2.0,   // % / birim : hedef bant disi asim verim cezasi
  }),
});

export function computeOscillationDeviations(tempC, ph, cfg = OSCILLATION_CONFIG) {
  const deltaTemp = tempC - cfg.nominalTempC;
  const deltaPh = ph - cfg.nominalPh;

  const overrunTemp = Math.max(0, Math.abs(deltaTemp) - cfg.tempHalfBandC);
  const overrunPh = Math.max(0, Math.abs(deltaPh) - cfg.phHalfBand);

  return {
    deltaTemp: Number(deltaTemp.toFixed(3)),
    deltaPh: Number(deltaPh.toFixed(3)),
    overrunTemp: Number(overrunTemp.toFixed(3)),
    overrunPh: Number(overrunPh.toFixed(3)),
  };
}

export function calculateEnergyAndYieldImpact({
  tempC,
  ph,
  basePowerKw = OSCILLATION_CONFIG.basePowerKw,
  nominalYieldPct = OSCILLATION_CONFIG.nominalYieldPct,
  cfg = OSCILLATION_CONFIG,
}) {
  const { deltaTemp, deltaPh, overrunTemp, overrunPh } =
    computeOscillationDeviations(tempC, ph, cfg);
  const c = cfg.coefficients;

  const proportionalFactor =
    1 +
    c.alphaTemp * Math.pow(deltaTemp, 2) +
    c.alphaPh * Math.pow(deltaPh, 2) +
    c.alphaInteraction * Math.abs(deltaTemp) * Math.abs(deltaPh);

  const overrunPowerKw = c.betaTempKw * overrunTemp + c.betaPhKw * overrunPh;
  const powerKw = basePowerKw * proportionalFactor + overrunPowerKw;
  const deltaPowerKw = powerKw - basePowerKw;

  const biologicalRetention = Math.exp(
    -(c.gammaTemp * Math.pow(deltaTemp, 2) + c.gammaPh * Math.pow(deltaPh, 2))
  );
  const overrunYieldPenalty = c.deltaOverrunPct * (overrunTemp + overrunPh);
  const rawYieldPct = nominalYieldPct * biologicalRetention - overrunYieldPenalty;
  const yieldPct = Math.max(0, Math.min(100, rawYieldPct));
  const yieldLossPct = nominalYieldPct - yieldPct;

  return {
    deltaTemp,
    deltaPh,
    overrunTemp,
    overrunPh,
    powerKw: Number(powerKw.toFixed(2)),
    deltaPowerKw: Number(deltaPowerKw.toFixed(2)),
    yieldPct: Number(yieldPct.toFixed(2)),
    yieldLossPct: Number(yieldLossPct.toFixed(2)),
  };
}
