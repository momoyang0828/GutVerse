export default function HeroIntro() {
  return (
    <section className="grid gap-8 py-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:py-12">
      <div>
        <p className="mb-5 inline-flex rounded-md border border-ink/15 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-moss">
          Educational Simulation Platform
        </p>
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
      </div>
    </section>
  );
}
