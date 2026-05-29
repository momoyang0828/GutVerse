export default function HeroIntro() {
  return (
    <section className="grid gap-8 rounded-lg border border-ink/10 bg-white p-5 shadow-soft sm:p-7 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
      <div>
        <div className="mb-5 flex flex-wrap gap-2">
          <p className="inline-flex rounded-md border border-ink/15 bg-paper px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-moss">
            Portfolio MVP
          </p>
          <p className="inline-flex rounded-md border border-moss/20 bg-mint px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-ink/70">
            Frontend-only demo
          </p>
        </div>
        <h1 className="text-6xl font-semibold leading-none tracking-normal text-ink sm:text-7xl lg:text-8xl">
          GutVerse
        </h1>
      </div>

      <div className="max-w-2xl lg:pb-2">
        <p className="text-2xl font-medium leading-snug text-ink sm:text-3xl">
          A behavior-driven microbiome ecosystem simulator
        </p>
        <p className="mt-5 text-base leading-7 text-ink/70 sm:text-lg">
          Explore a simplified gut ecosystem where lifestyle inputs affect
          bacteria groups, educational scores, and conservative recommendations.
          Built as a portfolio-ready interactive simulation, not a medical tool.
        </p>
        <div className="mt-6 grid gap-2 sm:grid-cols-3">
          <HeroMetric value="5" label="bacteria groups" />
          <HeroMetric value="6" label="lifestyle inputs" />
          <HeroMetric value="30" label="day demo run" />
        </div>
      </div>
    </section>
  );
}

function HeroMetric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-ink/10 bg-paper px-4 py-3">
      <p className="text-2xl font-semibold tabular-nums text-ink">{value}</p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink/50">
        {label}
      </p>
    </div>
  );
}
