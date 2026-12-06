export interface OscillationCoefficients {
  readonly alphaTemp: number;
  readonly alphaPh: number;
  readonly alphaInteraction: number;
  readonly betaTempKw: number;
  readonly betaPhKw: number;
  readonly gammaTemp: number;
  readonly gammaPh: number;
  readonly deltaOverrunPct: number;
}

export interface OscillationConfig {
  readonly nominalTempC: number;
  readonly tempHalfBandC: number;
  readonly nominalPh: number;
  readonly phHalfBand: number;
  readonly basePowerKw: number;
  readonly nominalYieldPct: number;
  readonly coefficients: OscillationCoefficients;
}

export interface OscillationDeviations {
  deltaTemp: number;
  deltaPh: number;
  overrunTemp: number;
  overrunPh: number;
}

export interface EnergyAndYieldImpactInput {
  tempC: number;
  ph: number;
  basePowerKw?: number;
  nominalYieldPct?: number;
  cfg?: OscillationConfig;
}

export interface EnergyAndYieldImpactResult extends OscillationDeviations {
  powerKw: number;
  deltaPowerKw: number;
  yieldPct: number;
  yieldLossPct: number;
}

export declare const OSCILLATION_CONFIG: OscillationConfig;

export declare function computeOscillationDeviations(
  tempC: number,
  ph: number,
  cfg?: OscillationConfig
): OscillationDeviations;

export declare function calculateEnergyAndYieldImpact(
  input: EnergyAndYieldImpactInput
): EnergyAndYieldImpactResult;
