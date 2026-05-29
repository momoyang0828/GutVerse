import type { ScenarioComparisonResult } from "@/lib/comparison";

type ComparisonSummaryProps = {
  result: ScenarioComparisonResult | null;
};

export default function ComparisonSummary({ result }: ComparisonSummaryProps) {
  return (
    <section className="rounded-lg border border-coral/25 bg-white p-4 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-coral">
        Educational comparison summary
      </p>
      <p className="mt-3 text-sm leading-6 text-ink/70">
        {result?.summary ??
          "Run both scenarios to generate a conservative educational comparison. The summary will describe modeled differences only, not health advice."}
      </p>
    </section>
  );
}
