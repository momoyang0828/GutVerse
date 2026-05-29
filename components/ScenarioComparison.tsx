"use client";

import { useMemo, useState } from "react";
import ComparisonSummary from "@/components/ComparisonSummary";
import TrendChart from "@/components/TrendChart";
import { lifestyleInputs } from "@/data/lifestyleInputs";
import type { ScenarioComparisonResult } from "@/lib/comparison";
import { runScenarioComparison } from "@/lib/comparison";
import type { LifestyleInputId, SimulationState } from "@/types/simulation";

type ScenarioSelections = {
  A: LifestyleInputId[];
  B: LifestyleInputId[];
};

const inputLabelById = new Map(
  lifestyleInputs.map((input) => [input.id, input.label])
);

export default function ScenarioComparison() {
  const [selectedInputs, setSelectedInputs] = useState<ScenarioSelections>({
    A: ["highSugar", "poorSleep", "highStress"],
    B: ["highFiber", "exercise"]
  });
  const [result, setResult] = useState<ScenarioComparisonResult | null>(null);

  const canRunComparison =
    selectedInputs.A.length > 0 && selectedInputs.B.length > 0;

  const finalStates = useMemo(
    () =>
      result
        ? [
            {
              key: "A",
              label: "Scenario A",
              state: result.scenarioA.state,
              inputs: result.scenarioA.selectedInputs
            },
            {
              key: "B",
              label: "Scenario B",
              state: result.scenarioB.state,
              inputs: result.scenarioB.selectedInputs
            }
          ]
        : [],
    [result]
  );

  function toggleInput(scenario: keyof ScenarioSelections, inputId: LifestyleInputId) {
    setSelectedInputs((current) => ({
      ...current,
      [scenario]: current[scenario].includes(inputId)
        ? current[scenario].filter((id) => id !== inputId)
        : [...current[scenario], inputId]
    }));
  }

  function runBothScenarios() {
    if (!canRunComparison) {
      return;
    }

    setResult(runScenarioComparison(selectedInputs.A, selectedInputs.B, 30));
  }

  function resetComparison() {
    setResult(null);
    setSelectedInputs({
      A: ["highSugar", "poorSleep", "highStress"],
      B: ["highFiber", "exercise"]
    });
  }

  return (
    <section
      aria-label="Scenario Comparison"
      className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft sm:p-6"
    >
      <div className="flex flex-col gap-4 border-b border-ink/10 pb-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">
            Scenario Comparison
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-normal text-ink sm:text-3xl">
            Compare two 30-day lifestyle simulations
          </h2>
          <p className="mt-2 text-sm leading-6 text-ink/65 sm:text-base">
            Select inputs for Scenario A and Scenario B, then run both through
            the same simplified rule engine. Scores and summaries are
            educational estimates only.
          </p>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 lg:min-w-80">
          <button
            type="button"
            onClick={runBothScenarios}
            disabled={!canRunComparison}
            className="rounded-md bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-moss disabled:cursor-not-allowed disabled:bg-ink/25 disabled:text-white/75"
          >
            Run Both Scenarios 30 Days
          </button>
          <button
            type="button"
            onClick={resetComparison}
            className="rounded-md border border-ink/15 bg-paper px-4 py-3 text-sm font-semibold text-ink/70 transition hover:border-ink/30 hover:text-ink"
          >
            Reset comparison
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <ScenarioInputGroup
          label="Scenario A"
          selectedInputs={selectedInputs.A}
          onToggle={(inputId) => toggleInput("A", inputId)}
        />
        <ScenarioInputGroup
          label="Scenario B"
          selectedInputs={selectedInputs.B}
          onToggle={(inputId) => toggleInput("B", inputId)}
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {result ? (
          finalStates.map((scenario) => (
            <ScenarioScoreCard
              key={scenario.key}
              label={scenario.label}
              inputs={scenario.inputs}
              state={scenario.state}
            />
          ))
        ) : (
          <div className="rounded-lg border border-ink/10 bg-mist p-4 lg:col-span-2">
            <p className="text-sm font-semibold text-ink">
              No comparison results yet
            </p>
            <p className="mt-2 text-sm leading-6 text-ink/60">
              The default setup compares a stress-heavy scenario against a
              fiber-and-exercise scenario. You can adjust either side before
              running the comparison.
            </p>
          </div>
        )}
        <ComparisonSummary result={result} />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <TrendChart
          title="Balance Score over 30 days"
          description="Compares modeled ecosystem balance for Scenario A and B."
          data={result?.balanceTrend ?? []}
          valueLabel="Balance"
        />
        <TrendChart
          title="Diversity Score over 30 days"
          description="Compares modeled score evenness across bacteria groups."
          data={result?.diversityTrend ?? []}
          valueLabel="Diversity"
        />
      </div>

      <PopulationComparisonTable result={result} />
    </section>
  );
}

function ScenarioInputGroup({
  label,
  selectedInputs,
  onToggle
}: {
  label: string;
  selectedInputs: LifestyleInputId[];
  onToggle: (inputId: LifestyleInputId) => void;
}) {
  return (
    <div className="rounded-lg border border-ink/10 bg-paper p-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-base font-semibold text-ink">{label}</h3>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/45">
          {selectedInputs.length} selected
        </p>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {lifestyleInputs.map((input) => {
          const isSelected = selectedInputs.includes(input.id);

          return (
            <button
              key={input.id}
              type="button"
              onClick={() => onToggle(input.id)}
              aria-pressed={isSelected}
              className={[
                "rounded-md border px-3 py-3 text-left transition",
                "focus:outline-none focus:ring-2 focus:ring-moss/40",
                isSelected
                  ? "border-moss bg-mint text-ink shadow-sm"
                  : "border-ink/10 bg-white text-ink/70 hover:border-moss/40"
              ].join(" ")}
            >
              <span className="block text-sm font-semibold">{input.label}</span>
              <span className="mt-1 block text-xs leading-5 text-ink/55">
                {input.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ScenarioScoreCard({
  label,
  inputs,
  state
}: {
  label: string;
  inputs: LifestyleInputId[];
  state: SimulationState;
}) {
  return (
    <div className="rounded-lg border border-ink/10 bg-paper p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-moss">
        {label}
      </p>
      <p className="mt-2 text-sm leading-6 text-ink/60">
        {formatInputLabels(inputs)}
      </p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <Metric label="Balance" value={state.balanceScore.toString()} />
        <Metric label="Diversity" value={state.diversityScore.toString()} />
        <Metric label="Warning" value={state.dysbiosisWarning} />
      </div>
    </div>
  );
}

function PopulationComparisonTable({
  result
}: {
  result: ScenarioComparisonResult | null;
}) {
  return (
    <section className="mt-6 rounded-lg border border-ink/10 bg-paper p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-ink">
            Final bacteria populations
          </h3>
          <p className="mt-1 text-sm leading-6 text-ink/60">
            Values are model outputs at day 30, clamped between 0 and 100.
          </p>
        </div>
      </div>

      {result ? (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-ink/10 text-xs uppercase tracking-[0.12em] text-ink/45">
                <th className="py-2 pr-4 font-semibold">Bacteria group</th>
                <th className="py-2 pr-4 font-semibold">Scenario A</th>
                <th className="py-2 pr-4 font-semibold">Scenario B</th>
                <th className="py-2 font-semibold">B - A</th>
              </tr>
            </thead>
            <tbody>
              {result.populationRows.map((row) => (
                <tr key={row.id} className="border-b border-ink/10 last:border-b-0">
                  <td className="py-3 pr-4 font-semibold text-ink">{row.name}</td>
                  <td className="py-3 pr-4 tabular-nums text-ink/70">
                    {row.scenarioA}%
                  </td>
                  <td className="py-3 pr-4 tabular-nums text-ink/70">
                    {row.scenarioB}%
                  </td>
                  <td className="py-3 tabular-nums text-ink/70">
                    {row.difference > 0 ? "+" : ""}
                    {row.difference}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-4 rounded-md border border-ink/10 bg-white px-4 py-3 text-sm leading-6 text-ink/55">
          Run both scenarios to compare final bacteria populations.
        </p>
      )}
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-ink/10 bg-white px-3 py-3">
      <p className="text-xs font-medium text-ink/50">{label}</p>
      <p className="mt-1 break-words text-lg font-semibold tabular-nums text-ink">
        {value}
      </p>
    </div>
  );
}

function formatInputLabels(inputIds: LifestyleInputId[]) {
  if (inputIds.length === 0) {
    return "No inputs selected";
  }

  return inputIds
    .map((inputId) => inputLabelById.get(inputId) ?? inputId)
    .join(", ");
}
