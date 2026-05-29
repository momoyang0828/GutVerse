export default function EducationalDisclaimer() {
  return (
    <aside className="rounded-lg border border-coral/35 bg-white px-5 py-4 shadow-soft sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <span className="w-fit rounded-md bg-coral px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white">
          Educational disclaimer
        </span>
        <p className="max-w-5xl text-sm leading-6 text-ink/75 sm:text-base">
          GutVerse uses simplified rules to visualize possible relationships
          between lifestyle behaviors and a simulated microbiome ecosystem. It
          is not a medical diagnostic tool and should not be used to make health
          decisions.
        </p>
      </div>
    </aside>
  );
}
