const steps = [
  {
    title: "Simplified rules",
    body: "GutVerse uses a small rule table instead of biological prediction or machine learning."
  },
  {
    title: "Inputs shift groups",
    body: "Lifestyle inputs add or subtract from each bacteria group's educational sensitivity values."
  },
  {
    title: "Scores are estimates",
    body: "Balance and diversity scores are calculated for comparison inside the simulation only."
  },
  {
    title: "Not medical advice",
    body: "The app does not diagnose, treat, or recommend health decisions."
  }
];

export default function HowItWorks() {
  return (
    <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft sm:p-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">
          How it works
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-normal text-ink sm:text-3xl">
          A small rule-based model for learning and demoing
        </h2>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <div
            key={step.title}
            className="rounded-lg border border-ink/10 bg-paper p-4"
          >
            <h3 className="text-base font-semibold text-ink">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink/65">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
