import {
  createInitialSimulationState,
  simulateOneDay
} from "@/lib/simulation";
import type {
  BacteriaSpecies,
  DysbiosisWarning,
  LifestyleInputId,
  SimulationState
} from "@/types/simulation";

export type ScenarioKey = "A" | "B";

export type ScenarioRun = {
  label: string;
  selectedInputs: LifestyleInputId[];
  state: SimulationState;
};

export type TrendPoint = {
  day: number;
  scenarioA: number;
  scenarioB: number;
};

export type PopulationComparisonRow = {
  id: string;
  name: string;
  scenarioA: number;
  scenarioB: number;
  difference: number;
};

export type ScenarioComparisonResult = {
  days: number;
  scenarioA: ScenarioRun;
  scenarioB: ScenarioRun;
  balanceTrend: TrendPoint[];
  diversityTrend: TrendPoint[];
  populationRows: PopulationComparisonRow[];
  summary: string;
};

export function runScenarioForDays(
  selectedInputs: LifestyleInputId[],
  days = 30
): SimulationState {
  let state = createInitialSimulationState();

  for (let day = 0; day < days; day += 1) {
    state = simulateOneDay(state, selectedInputs);
  }

  return state;
}

export function runScenarioComparison(
  scenarioAInputs: LifestyleInputId[],
  scenarioBInputs: LifestyleInputId[],
  days = 30
): ScenarioComparisonResult {
  const scenarioAState = runScenarioForDays(scenarioAInputs, days);
  const scenarioBState = runScenarioForDays(scenarioBInputs, days);

  return {
    days,
    scenarioA: {
      label: "Scenario A",
      selectedInputs: scenarioAInputs,
      state: scenarioAState
    },
    scenarioB: {
      label: "Scenario B",
      selectedInputs: scenarioBInputs,
      state: scenarioBState
    },
    balanceTrend: buildScoreTrend(
      scenarioAState,
      scenarioBState,
      "balanceScore"
    ),
    diversityTrend: buildScoreTrend(
      scenarioAState,
      scenarioBState,
      "diversityScore"
    ),
    populationRows: buildPopulationRows(
      scenarioAState.bacteria,
      scenarioBState.bacteria
    ),
    summary: generateComparisonSummary(scenarioAState, scenarioBState)
  };
}

function buildScoreTrend(
  scenarioAState: SimulationState,
  scenarioBState: SimulationState,
  scoreKey: "balanceScore" | "diversityScore"
): TrendPoint[] {
  return scenarioAState.history.map((dayResult, index) => ({
    day: dayResult.day,
    scenarioA: dayResult[scoreKey],
    scenarioB: scenarioBState.history[index]?.[scoreKey] ?? 0
  }));
}

function buildPopulationRows(
  scenarioABacteria: BacteriaSpecies[],
  scenarioBBacteria: BacteriaSpecies[]
): PopulationComparisonRow[] {
  return scenarioABacteria.map((species) => {
    const matchingSpecies = scenarioBBacteria.find(
      (candidate) => candidate.id === species.id
    );
    const scenarioBPopulation = matchingSpecies?.population ?? 0;

    return {
      id: species.id,
      name: species.name,
      scenarioA: species.population,
      scenarioB: scenarioBPopulation,
      difference: scenarioBPopulation - species.population
    };
  });
}

function generateComparisonSummary(
  scenarioAState: SimulationState,
  scenarioBState: SimulationState
): string {
  const diversityDifference =
    scenarioAState.diversityScore - scenarioBState.diversityScore;
  const balanceDifference =
    scenarioAState.balanceScore - scenarioBState.balanceScore;

  const diversityPhrase =
    Math.abs(diversityDifference) < 3
      ? "both scenarios ended with similar diversity scores"
      : diversityDifference < 0
        ? "Scenario A showed a larger drop in diversity"
        : "Scenario B showed a larger drop in diversity";

  const balancePhrase =
    Math.abs(balanceDifference) < 3
      ? "their balance scores stayed close"
      : balanceDifference > 0
        ? "Scenario A maintained a more stable balance score"
        : "Scenario B maintained a more stable balance score";

  const warningPhrase = describeWarningDifference(
    scenarioAState.dysbiosisWarning,
    scenarioBState.dysbiosisWarning
  );

  return `In this simplified model, ${diversityPhrase}, while ${balancePhrase}. ${warningPhrase} This comparison may help explain how different input patterns could shift the toy ecosystem, but it is not medical advice.`;
}

function describeWarningDifference(
  warningA: DysbiosisWarning,
  warningB: DysbiosisWarning
): string {
  if (warningA === warningB) {
    return `Both scenarios ended with a ${warningA.toLowerCase()} warning level.`;
  }

  return `The warning levels ended at ${warningA} for Scenario A and ${warningB} for Scenario B.`;
}
