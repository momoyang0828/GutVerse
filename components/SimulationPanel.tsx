"use client";

import { useMemo, useState } from "react";
import { lifestyleInputs } from "@/data/lifestyleInputs";
import {
  createInitialSimulationState,
  simulateOneDay
} from "@/lib/simulation";
import type { LifestyleInputId } from "@/types/simulation";

const speciesColors = [
  "bg-moss",
  "bg-coral",
  "bg-butter",
  "bg-ink",
  "bg-white"
];

export default function SimulationPanel() {
  const [state, setState] = useState(createInitialSimulationState);
  const [selectedInputs, setSelectedInputs] = useState<LifestyleInputId[]>([]);

  const latestDay = state.history.at(-1);
  const hasSelection = selectedInputs.length > 0;

  const selectedInputLabels = useMemo(
    () =>
      lifestyleInputs
        .filter((input) => selectedInputs.includes(input.id))
        .map((input) => input.label),
    [selectedInputs]
  );

  function toggleInput(inputId: LifestyleInputId) {
    setSelectedInputs((current) =>
      current.includes(inputId)
        ? current.filter((id) => id !== inputId)
        : [...current, inputId]
    );
  }

  function runSimulationDay() {
    if (!hasSelection) {
      return;
    }

    setState((current) => simulateOneDay(current, selectedInputs));
    setSelectedInputs([]);
  }

  function resetSimulation() {
    setState(createInitialSimulationState());
    setSelectedInputs([]);
  }

  return (
    <section
      aria-label="GutVerse simulation panel"
      className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft sm:p-6"
    >
      <div className="flex flex-col gap-4 border-b border-ink/10 pb-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">
            Simulation panel
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-normal text-ink sm:text-3xl">
            Run a simplified ecosystem day
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/65 sm:text-base">
            Select lifestyle inputs, run one simulated day, and compare how the
            model shifts each bacteria group. The rules are intentionally small
            and educational.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:min-w-72">
          <ScoreTile label="Day" value={state.day.toString().padStart(2, "0")} />
          <ScoreTile label="Balance" value={state.balanceScore.toString()} />
          <ScoreTile label="Diversity" value={state.diversityScore.toString()} />
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-5">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink/55">
              Lifestyle inputs
            </h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {lifestyleInputs.map((input) => {
                const isSelected = selectedInputs.includes(input.id);

                return (
                  <button
                    key={input.id}
                    type="button"
                    onClick={() => toggleInput(input.id)}
                    aria-pressed={isSelected}
                    className={[
                      "rounded-md border px-4 py-3 text-left transition",
                      "focus:outline-none focus:ring-2 focus:ring-moss/40",
                      isSelected
                        ? "border-moss bg-mint text-ink shadow-sm"
                        : "border-ink/10 bg-paper text-ink/75 hover:border-moss/40 hover:bg-mist"
                    ].join(" ")}
                  >
                    <span className="block text-sm font-semibold">
                      {input.label}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-ink/55">
                      {input.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-ink/10 bg-paper p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-ink">
                  {hasSelection
                    ? selectedInputLabels.join(", ")
                    : "No lifestyle inputs selected"}
                </p>
                <p className="mt-1 text-xs leading-5 text-ink/55">
                  {hasSelection
                    ? "Run the simulation to save these inputs into the timeline."
                    : "Choose one or more inputs to activate the simulation button."}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={resetSimulation}
                  className="rounded-md border border-ink/15 bg-white px-4 py-2 text-sm font-semibold text-ink/70 transition hover:border-ink/30 hover:text-ink"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={runSimulationDay}
                  disabled={!hasSelection}
                  className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-moss disabled:cursor-not-allowed disabled:bg-ink/25 disabled:text-white/75"
                >
                  Simulate day
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="relative min-h-80 overflow-hidden rounded-lg border border-ink/10 bg-mint/35">
            <div className="absolute inset-x-5 top-5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-ink/45">
              <span>Day {state.day.toString().padStart(2, "0")}</span>
              <span>Warning: {state.dysbiosisWarning}</span>
            </div>

            {state.bacteria.map((species, index) => {
              const size = 46 + species.population * 0.95;
              const left = [12, 39, 66, 25, 57][index];
              const top = [28, 17, 34, 61, 60][index];

              return (
                <div
                  key={species.id}
                  aria-hidden="true"
                  className={[
                    "absolute rounded-full border border-white/70 shadow-soft",
                    speciesColors[index]
                  ].join(" ")}
                  style={{
                    height: size,
                    left: `${left}%`,
                    top: `${top}%`,
                    width: size
                  }}
                />
              );
            })}

            <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-white/80 bg-white/85 p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
                Educational recommendation
              </p>
              <p className="mt-2 text-sm leading-6 text-ink/70">
                {state.latestRecommendation?.text ??
                  "Select inputs and simulate a day to generate a conservative educational recommendation."}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-ink/10 bg-white">
            {state.bacteria.map((species, index) => (
              <div
                key={species.id}
                className="border-b border-ink/10 px-4 py-4 last:border-b-0"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={[
                          "h-2.5 w-2.5 rounded-full border border-ink/10",
                          speciesColors[index]
                        ].join(" ")}
                      />
                      <p className="text-sm font-semibold text-ink">
                        {species.name}
                      </p>
                    </div>
                    <p className="mt-1 max-w-xl text-xs leading-5 text-ink/55">
                      {species.description}
                    </p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums text-ink">
                    {species.population}%
                  </span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink/10">
                  <div
                    className="h-full rounded-full bg-moss"
                    style={{ width: `${species.population}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-ink/10 bg-mist p-4">
            <p className="text-sm font-semibold text-ink">Timeline state</p>
            <p className="mt-1 text-sm leading-6 text-ink/60">
              {latestDay
                ? `Last saved day: ${latestDay.day} with ${latestDay.selectedInputs.length} selected input(s).`
                : "No simulated days yet. Results will appear after the first run."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScoreTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-ink/10 bg-paper px-3 py-3">
      <p className="text-xs font-medium text-ink/50">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-ink">
        {value}
      </p>
    </div>
  );
}
