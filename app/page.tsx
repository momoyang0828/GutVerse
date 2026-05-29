import EducationalDisclaimer from "@/components/EducationalDisclaimer";
import HeroIntro from "@/components/HeroIntro";
import HowItWorks from "@/components/HowItWorks";
import ScenarioComparison from "@/components/ScenarioComparison";
import SimulationPanel from "@/components/SimulationPanel";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-5 text-ink sm:px-6 lg:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <HeroIntro />
        <EducationalDisclaimer />
        <SimulationPanel />
        <ScenarioComparison />
        <HowItWorks />
      </div>
    </main>
  );
}
