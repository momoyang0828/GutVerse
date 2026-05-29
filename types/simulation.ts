export type LifestyleInputId =
  | "highFiber"
  | "highSugar"
  | "poorSleep"
  | "highStress"
  | "exercise"
  | "antibiotics";

export type DysbiosisWarning = "Low" | "Moderate" | "High";

export type SensitivityMap = Record<LifestyleInputId, number>;

export interface BacteriaSpecies {
  id: string;
  name: string;
  description: string;
  population: number;
  growthRate: number;
  sensitivity: SensitivityMap;
}

export interface LifestyleInput {
  id: LifestyleInputId;
  label: string;
  description: string;
}

export interface Recommendation {
  text: string;
  relatedInputs: LifestyleInputId[];
}

export interface SimulationDay {
  day: number;
  selectedInputs: LifestyleInputId[];
  bacteria: BacteriaSpecies[];
  balanceScore: number;
  diversityScore: number;
  dysbiosisWarning: DysbiosisWarning;
  recommendation: Recommendation;
}

export interface SimulationState {
  day: number;
  bacteria: BacteriaSpecies[];
  balanceScore: number;
  diversityScore: number;
  dysbiosisWarning: DysbiosisWarning;
  history: SimulationDay[];
  latestRecommendation?: Recommendation;
}
