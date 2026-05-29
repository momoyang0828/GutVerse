import { initialBacteria } from "@/data/bacteria";
import type {
  BacteriaSpecies,
  DysbiosisWarning,
  LifestyleInput,
  LifestyleInputId,
  Recommendation,
  SimulationState
} from "@/types/simulation";

const MIN_POPULATION = 0;
const MAX_POPULATION = 100;

function clampScore(value: number) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function cloneBacteria(bacteria: BacteriaSpecies[]) {
  return bacteria.map((species) => ({
    ...species,
    sensitivity: { ...species.sensitivity }
  }));
}

function normalizeInputIds(
  selectedInputs: Array<LifestyleInputId | LifestyleInput>
): LifestyleInputId[] {
  return selectedInputs.map((input) =>
    typeof input === "string" ? input : input.id
  );
}

export function createInitialSimulationState(): SimulationState {
  const bacteria = cloneBacteria(initialBacteria);
  const balanceScore = calculateBalanceScore(bacteria);
  const diversityScore = calculateDiversityScore(bacteria);

  return {
    day: 0,
    bacteria,
    balanceScore,
    diversityScore,
    dysbiosisWarning: getDysbiosisWarning(balanceScore, diversityScore),
    history: []
  };
}

export function simulateOneDay(
  currentState: SimulationState,
  selectedInputs: Array<LifestyleInputId | LifestyleInput>
): SimulationState {
  const selectedInputIds = normalizeInputIds(selectedInputs);

  const nextBacteria = currentState.bacteria.map((species) => {
    // Each selected lifestyle input contributes a small population delta.
    // These values are intentionally simplified and educational.
    const inputEffect = selectedInputIds.reduce(
      (total, inputId) => total + species.sensitivity[inputId],
      0
    );

    const nextPopulation = clampScore(
      species.population + species.growthRate + inputEffect
    );

    return {
      ...species,
      population: Math.max(
        MIN_POPULATION,
        Math.min(MAX_POPULATION, nextPopulation)
      )
    };
  });

  const balanceScore = calculateBalanceScore(nextBacteria);
  const diversityScore = calculateDiversityScore(nextBacteria);
  const dysbiosisWarning = getDysbiosisWarning(balanceScore, diversityScore);
  const nextDay = currentState.day + 1;

  const stateForRecommendation: SimulationState = {
    ...currentState,
    day: nextDay,
    bacteria: nextBacteria,
    balanceScore,
    diversityScore,
    dysbiosisWarning
  };

  const recommendation = generateRecommendation(
    stateForRecommendation,
    selectedInputIds
  );

  const dayResult = {
    day: nextDay,
    selectedInputs: selectedInputIds,
    bacteria: nextBacteria,
    balanceScore,
    diversityScore,
    dysbiosisWarning,
    recommendation
  };

  return {
    ...stateForRecommendation,
    history: [...currentState.history, dayResult],
    latestRecommendation: recommendation
  };
}

export function calculateBalanceScore(bacteria: BacteriaSpecies[]): number {
  if (bacteria.length === 0) {
    return 0;
  }

  const populations = bacteria.map((species) => species.population);
  const spread = Math.max(...populations) - Math.min(...populations);
  const lowPopulationPenalty =
    populations.filter((population) => population < 20).length * 8;

  // A narrower spread means no single group is dominating the toy ecosystem.
  return clampScore(100 - spread * 0.85 - lowPopulationPenalty);
}

export function calculateDiversityScore(bacteria: BacteriaSpecies[]): number {
  const totalPopulation = bacteria.reduce(
    (total, species) => total + species.population,
    0
  );

  if (bacteria.length === 0 || totalPopulation <= 0) {
    return 0;
  }

  // Shannon evenness rewards groups being distributed more evenly.
  const entropy = bacteria.reduce((total, species) => {
    const share = species.population / totalPopulation;
    return share > 0 ? total - share * Math.log(share) : total;
  }, 0);

  const maxEntropy = Math.log(bacteria.length);
  return clampScore((entropy / maxEntropy) * 100);
}

export function getDysbiosisWarning(
  balanceScore: number,
  diversityScore: number
): DysbiosisWarning {
  if (balanceScore < 45 || diversityScore < 45) {
    return "High";
  }

  if (balanceScore < 70 || diversityScore < 65) {
    return "Moderate";
  }

  return "Low";
}

export function generateRecommendation(
  state: SimulationState,
  selectedInputs: LifestyleInputId[]
): Recommendation {
  if (selectedInputs.includes("antibiotics")) {
    return {
      text: "In this simplified model, antibiotics create a broad disruption signal; this is only an educational visualization and not guidance about medication use.",
      relatedInputs: ["antibiotics"]
    };
  }

  if (selectedInputs.includes("highFiber")) {
    return {
      text: "In this model, high-fiber input may support fiber-associated groups and diversity; treat the score as an educational estimate, not personal nutrition advice.",
      relatedInputs: ["highFiber"]
    };
  }

  if (
    selectedInputs.includes("poorSleep") ||
    selectedInputs.includes("highStress")
  ) {
    return {
      text: "The model shows stressor inputs lowering sensitive groups; this is a simplified learning signal, not a health assessment.",
      relatedInputs: selectedInputs.filter(
        (input) => input === "poorSleep" || input === "highStress"
      )
    };
  }

  if (selectedInputs.includes("highSugar")) {
    return {
      text: "The model lets sugar-responsive groups expand after high-sugar input; this is a toy rule for comparison, not dietary advice.",
      relatedInputs: ["highSugar"]
    };
  }

  if (selectedInputs.includes("exercise")) {
    return {
      text: "In this educational model, exercise adds a small supportive signal to stable groups; the result is not a medical prediction.",
      relatedInputs: ["exercise"]
    };
  }

  if (state.dysbiosisWarning !== "Low") {
    return {
      text: "This simulated ecosystem is showing more imbalance, so compare scenarios carefully and treat the warning as educational only.",
      relatedInputs: []
    };
  }

  return {
    text: "Select one or more lifestyle inputs to see how the simplified ecosystem responds over a simulated day.",
    relatedInputs: []
  };
}
