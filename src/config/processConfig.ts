import { OSCILLATION_CONFIG } from '../math/oscillationImpact';
import type { ChemistryConfig, ProcessConfig } from '../types/process';

export const CHEMISTRY_PRESETS: ChemistryConfig[] = [
  {
    presetId: 'esterification',
    reactionName: 'Esterleşme Prosesi (Etil Asetat / Biyodizel Ön Prosesi)',
    reactorId: 'R-101 CSTR',
    batchCode: 'B-2026-041',
    tempMin: 60.0,
    tempOptimal: 65.0,
    tempMax: 70.0,
    tempCriticalLow: 55.0,
    tempCriticalHigh: 75.0,
    phMin: 4.5,
    phOptimal: 5.0,
    phMax: 5.5,
    phCriticalLow: 3.8,
    phCriticalHigh: 6.2,
    baseYieldPct: 96.5,
    literatureNote:
      'Alternatif esterleşme proses şablonu (demo varsayımlarıdır; tesis güvenlik sınırı değildir). Parametreler sekmesinden özelleştirilebilir.',
  },
  {
    presetId: 'neutralization',
    reactionName: 'Endüstriyel Atık Su Nötralizasyon Prosesi',
    reactorId: 'R-204 NTR',
    batchCode: 'B-2026-108',
    tempMin: 20.0,
    tempOptimal: 25.0,
    tempMax: 32.0,
    tempCriticalLow: 15.0,
    tempCriticalHigh: 38.0,
    phMin: 6.5,
    phOptimal: 7.2,
    phMax: 8.0,
    phCriticalLow: 5.5,
    phCriticalHigh: 9.0,
    baseYieldPct: 98.2,
    literatureNote:
      'Alternatif atık su nötralizasyon proses şablonu (demo varsayımlarıdır; tesis güvenlik sınırı değildir). Parametreler sekmesinden özelleştirilebilir.',
  },
  {
    presetId: 'fermentation',
    reactionName: "Aspergillus niger ile Sitrik Asit Üretimi",
    reactorId: 'BR-302 FERM',
    batchCode: 'B-2026-215',
    tempMin: 28,
    tempOptimal: 30,
    tempMax: 32,
    tempCriticalLow: 25,
    tempCriticalHigh: 37,
    phMin: 2,
    phOptimal: 2.5,
    phMax: 3,
    phCriticalLow: 1.5,
    phCriticalHigh: 4,
    baseYieldPct: 80,
    literatureNote:
      "Aerobik glukoz fermantasyonu ile sitrik asit üretimi. Net denklem: C6H12O6 + 1.5 O2 → C6H8O7 + 2 H2O. Üretim evresi hedefi: 30 °C ve pH 2.5. Teorik verim yaklaşık 1.067 g/g glukoz. İdeal bant, kritik eşikler ve %80 baz verim demo varsayımıdır; tesis güvenlik sınırı değildir. Kaynaklar: https://doi.org/10.1016/j.biortech.2020.124426 ; https://doi.org/10.1093/jimb/kuaf007 ; https://doi.org/10.1186/s12934-019-1064-6",
  },
];

export const DEFAULT_PROCESS_CONFIG: ProcessConfig = {
  chemistry: CHEMISTRY_PRESETS[2],
  industrial: {
    energyUnitPriceTry: 4.81,
    downtimeCostPerHourTry: 6500,
    nominalBatchOutputKg: 1200,
    targetOeePct: 85,
    baseEnergyKw: 42.0,
  },
  mathModel: {
    ...OSCILLATION_CONFIG.coefficients,
    anomalyZThreshold: 2.2,
  },
  electrical: {
    consecutiveBreachLimit: 3,
    hysteresisTemp: 0.6,
    hysteresisPh: 0.1,
    samplingIntervalMs: 1200,
    autoInterlockEnabled: true,
  },
};

export const SCENARIO_META: Record<
  string,
  { label: string; shortLabel: string; description: string; badgeClass: string }
> = {
  normal: {
    label: 'Normal Üretim',
    shortLabel: 'Normal',
    description: 'Sıcaklık ve pH hedef aralık içinde doğal küçük salınımlarla seyreder.',
    badgeClass: 'bg-[#E6EFEA] text-[#1E5641] border-[#B8D4C7]',
  },
  optimized: {
    label: 'Optimize Kontrol (PID)',
    shortLabel: 'Optimize',
    description: 'Dar salınım bandı ile minimum enerji tüketimi ve yüksek reaksiyon verimi.',
    badgeClass: 'bg-[#E5EEF3] text-[#1B4965] border-[#B6CEDB]',
  },
  temp_oscillation: {
    label: 'Sıcaklık Salınımı',
    shortLabel: 'Isı Salınımı',
    description: 'Isıtma/soğutma döngüsü dengesiz; enerji tüketiminde artış ve uyarı alarmları.',
    badgeClass: 'bg-[#FDF1DC] text-[#9A5204] border-[#E7C68E]',
  },
  ph_drift: {
    label: 'pH Kayması',
    shortLabel: 'pH Kayması',
    description: 'Asit/baz dozaj dengesizliği nedeniyle pH bandından sapma ve verim kaybı.',
    badgeClass: 'bg-[#F3ECE6] text-[#6E3B1E] border-[#D9C2B0]',
  },
  critical_runaway: {
    label: 'Kritik Anomali / Arıza',
    shortLabel: 'Kritik Arıza',
    description: 'Aşırı sıcaklık artışı ve pH düşüşü; kritik alarmlar, koruma göstergesi ve duruş riski.',
    badgeClass: 'bg-[#FBE6E8] text-[#A81C28] border-[#E8AEB4]',
  },
};

export function isValidAlarmConfig(config: ProcessConfig): boolean {
  const { chemistry: c, industrial: i, electrical: e, mathModel: m } = config;
  if (!c || !i || !e || !m) return false;
  return [
    c.tempCriticalLow, c.tempMin, c.tempOptimal, c.tempMax, c.tempCriticalHigh,
    c.phCriticalLow, c.phMin, c.phOptimal, c.phMax, c.phCriticalHigh,
    c.baseYieldPct,
    i.energyUnitPriceTry, i.downtimeCostPerHourTry, i.baseEnergyKw,
    i.targetOeePct, i.nominalBatchOutputKg,
    e.hysteresisTemp, e.hysteresisPh,
    m.alphaTemp, m.alphaPh, m.alphaInteraction,
    m.betaTempKw, m.betaPhKw,
    m.gammaTemp, m.gammaPh, m.deltaOverrunPct,
    m.anomalyZThreshold,
  ].every(Number.isFinite)
    && c.tempCriticalLow < c.tempMin && c.tempMin <= c.tempOptimal
    && c.tempOptimal <= c.tempMax && c.tempMin < c.tempMax && c.tempMax < c.tempCriticalHigh
    && 0 <= c.phCriticalLow && c.phCriticalLow < c.phMin && c.phMin <= c.phOptimal
    && c.phOptimal <= c.phMax && c.phMin < c.phMax && c.phMax < c.phCriticalHigh && c.phCriticalHigh <= 14
    && c.baseYieldPct > 0 && c.baseYieldPct <= 100
    && i.energyUnitPriceTry >= 0 && i.downtimeCostPerHourTry >= 0
    && i.baseEnergyKw > 0 && i.nominalBatchOutputKg > 0
    && i.targetOeePct > 0 && i.targetOeePct <= 100
    && e.hysteresisTemp >= 0 && e.hysteresisTemp * 2 < c.tempMax - c.tempMin
    && e.hysteresisPh >= 0 && e.hysteresisPh * 2 < c.phMax - c.phMin
    && Number.isInteger(e.consecutiveBreachLimit) && e.consecutiveBreachLimit >= 1
    && Number.isInteger(e.samplingIntervalMs) && e.samplingIntervalMs >= 500
    && e.samplingIntervalMs <= 2147483647
    && m.alphaTemp >= 0 && m.alphaPh >= 0 && m.alphaInteraction >= 0
    && m.betaTempKw >= 0 && m.betaPhKw >= 0
    && m.gammaTemp >= 0 && m.gammaPh >= 0 && m.deltaOverrunPct >= 0
    && m.anomalyZThreshold > 0;
}
