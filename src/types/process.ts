export type SeverityLevel = 'normal' | 'warning' | 'critical';

export type ScenarioId =
  | 'normal'
  | 'temp_oscillation'
  | 'ph_drift'
  | 'critical_runaway'
  | 'optimized';

export interface ChemistryConfig {
  presetId: string;
  reactionName: string;
  reactorId: string;
  batchCode: string;
  tempMin: number;
  tempOptimal: number;
  tempMax: number;
  tempCriticalLow: number;
  tempCriticalHigh: number;
  phMin: number;
  phOptimal: number;
  phMax: number;
  phCriticalLow: number;
  phCriticalHigh: number;
  baseYieldPct: number;
  literatureNote: string;
}

export interface IndustrialConfig {
  energyUnitPriceTry: number; // TL / kWh
  downtimeCostPerHourTry: number; // TL / saat
  nominalBatchOutputKg: number; // kg / parti
  targetOeePct: number; // %
  baseEnergyKw: number; // kW (ideal çalışma taban gücü)
}

export interface MathModelConfig {
  alphaTemp: number; // (°C)^-2 : sıcaklık salınımı karesel güç katsayısı
  alphaPh: number; // (pH)^-2 : pH salınımı karesel güç katsayısı
  alphaInteraction: number; // (°C * pH)^-1 : eşzamanlı sıcaklık-pH etkileşim katsayısı
  betaTempKw: number; // kW / °C : sıcaklık bant aşımı ceza katsayısı
  betaPhKw: number; // kW / pH : pH bant aşımı ceza katsayısı
  gammaTemp: number; // (°C)^-2 : sıcaklık sapması verim düşüş hızı
  gammaPh: number; // (pH)^-2 : pH sapması verim düşüş hızı
  deltaOverrunPct: number; // % / birim : hedef bant dışı aşım verim cezası
  anomalyZThreshold: number; // İstatistiksel eşik skoru
}

export interface ElectricalConfig {
  consecutiveBreachLimit: number; // Yalancı alarmı önlemek için ardışık ihlal sayısı
  hysteresisTemp: number; // °C histerezis bandı
  hysteresisPh: number; // pH histerezis bandı
  samplingIntervalMs: number; // Örnekleme periyodu (ms)
  autoInterlockEnabled: boolean; // Kritik durumda otomatik koruma kilidi
}

export interface ProcessConfig {
  chemistry: ChemistryConfig;
  industrial: IndustrialConfig;
  mathModel: MathModelConfig;
  electrical: ElectricalConfig;
}

export interface SensorReading {
  id: number;
  timestamp: number;
  timeLabel: string;
  temperature: number;
  ph: number;
  tempDelta: number;
  phDelta: number;
  energyKw: number;
  baselineEnergyKw: number;
  energyCostPerHour: number;
  yieldPct: number;
  oeePct: number;
  anomalyScore: number;
  tempStatus: SeverityLevel;
  phStatus: SeverityLevel;
  overallStatus: SeverityLevel;
  scenario: ScenarioId;
}

export interface AlarmEvent {
  id: string;
  timestamp: number;
  timeLabel: string;
  parameter: 'Sıcaklık' | 'pH' | 'Enerji / Anomali';
  severity: 'warning' | 'critical' | 'data-error';
  clearedAt?: number;
  clearedReason?: 'measurement' | 'configuration';
  value: string;
  threshold: string;
  message: string;
  recommendedAction: string;
  acknowledged: boolean;
  consecutiveCount: number;
}

export interface ChannelAlarmState {
  pending?: 'low-warning' | 'high-warning' | 'low-critical' | 'high-critical';
  count: number;
  active?: { id: string; violation: NonNullable<ChannelAlarmState['pending']> };
  faultId?: string;
}

export interface BreachTracker {
  temperature: ChannelAlarmState;
  ph: ChannelAlarmState;
  anomaly: ChannelAlarmState;
}

export interface ManualOverrides {
  enabled: boolean;
  tempOffset: number;
  phOffset: number;
}

export interface ProcessSummaryStats {
  avgTemp: number;
  stdTemp: number;
  avgPh: number;
  stdPh: number;
  avgEnergyKw: number;
  avgYieldPct: number;
  avgOeePct: number;
  totalEnergyKwh: number;
  totalEnergyCostTry: number;
  estimatedSavingsPct: number;
  downtimeSeconds: number;
  downtimeCostTry: number;
  inSpecRatioPct: number;
}
