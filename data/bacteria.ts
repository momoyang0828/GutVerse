import type { BacteriaSpecies } from "@/types/simulation";

export const initialBacteria: BacteriaSpecies[] = [
  {
    id: "fiber-bloomers",
    name: "Fiber Bloomers",
    description:
      "Simplified fiber-associated groups that tend to expand when the model receives high-fiber inputs.",
    population: 54,
    growthRate: 1.4,
    sensitivity: {
      highFiber: 8,
      highSugar: -3,
      poorSleep: -2,
      highStress: -3,
      exercise: 3,
      antibiotics: -12
    }
  },
  {
    id: "sugar-feeders",
    name: "Sugar Feeders",
    description:
      "Fast-responding groups that grow in this toy model when high-sugar behavior is selected.",
    population: 38,
    growthRate: 1.8,
    sensitivity: {
      highFiber: -2,
      highSugar: 10,
      poorSleep: 2,
      highStress: 2,
      exercise: -2,
      antibiotics: -8
    }
  },
  {
    id: "acid-tolerants",
    name: "Acid Tolerants",
    description:
      "A simplified group that can tolerate harsher simulated conditions better than many peers.",
    population: 44,
    growthRate: 1.1,
    sensitivity: {
      highFiber: 1,
      highSugar: 4,
      poorSleep: 1,
      highStress: 2,
      exercise: 0,
      antibiotics: -6
    }
  },
  {
    id: "stress-sensitive-flora",
    name: "Stress Sensitive Flora",
    description:
      "Groups represented as more vulnerable to poor sleep, high stress, and antibiotics in the simulation.",
    population: 49,
    growthRate: 1.2,
    sensitivity: {
      highFiber: 4,
      highSugar: -2,
      poorSleep: -7,
      highStress: -9,
      exercise: 4,
      antibiotics: -13
    }
  },
  {
    id: "resilient-generalists",
    name: "Resilient Generalists",
    description:
      "Broad, adaptable groups that move more slowly and help the educational model avoid extreme swings.",
    population: 58,
    growthRate: 0.8,
    sensitivity: {
      highFiber: 2,
      highSugar: 0,
      poorSleep: -1,
      highStress: -2,
      exercise: 2,
      antibiotics: -5
    }
  }
];
