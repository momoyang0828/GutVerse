# GutVerse

GutVerse is a behavior-driven microbiome ecosystem simulator built as an educational frontend project. It visualizes how simplified lifestyle inputs can affect a toy model of bacteria groups, balance scores, diversity scores, and conservative recommendations.

## Demo Goal

The goal of this MVP is to create a clean, portfolio-ready demo that turns an abstract biological topic into an interactive software experience. The current version focuses on a complete frontend loop:

1. Select lifestyle inputs.
2. Simulate one ecosystem day or run a 30-day demo scenario.
3. View bacteria population changes.
4. Compare balance and diversity scores over time.
5. Read one conservative educational recommendation.

## Live Demo

Live deployment link: [https://gut-verse.vercel.app/](https://gut-verse.vercel.app/)

## Features

- Modern landing page for the GutVerse concept
- Interactive simulation panel with selectable lifestyle inputs
- Five simplified bacteria groups
- Rule-based daily population updates
- One-click 30-day demo run for selected scenarios
- Scenario Comparison mode for two side-by-side lifestyle simulations
- Balance score, diversity score, and dysbiosis warning
- Timeline history with selected inputs and score changes
- SVG trend charts for balance and diversity over 30 days
- Empty states and disabled button states
- Visible educational disclaimer
- "How it works" section for reviewers and users
- Responsive layout for desktop and mobile screens

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## How The Simulation Works

GutVerse uses a simplified rule-based model. Each bacteria group has:

- `population`
- `growthRate`
- sensitivity values for `highFiber`, `highSugar`, `poorSleep`, `highStress`, `exercise`, and `antibiotics`

When the user selects lifestyle inputs and simulates a day, the engine applies those sensitivity values to each bacteria group, clamps populations between 0 and 100, recalculates scores, advances the day counter, and saves the result into local simulation history. The `Run 30 Days` control repeats the same selected scenario for 30 simulated days so reviewers can quickly inspect longer-term trends.

The diversity score uses a simple evenness calculation. The balance score rewards a narrower spread between bacteria groups. These scores are educational estimates for comparing scenarios inside the app.

## Demo Flow

Use this sequence to test the MVP during a portfolio walkthrough:

1. Scenario A: select `High Sugar + Poor Sleep + High Stress`.
2. Click `Run 30 Days`.
3. Observe the balance score, diversity score, timeline history, and recommendation card.
4. Click `Reset`.
5. Scenario B: select `High Fiber + Exercise`.
6. Click `Run 30 Days`.
7. Compare the new timeline and recommendation against the first scenario.

## Scenario Comparison

GutVerse v2 adds a comparison mode for two 30-day scenarios. Scenario A and Scenario B can each use the same six lifestyle inputs. Running both scenarios produces:

- Final balance score for each scenario
- Final diversity score for each scenario
- Final warning level for each scenario
- Final bacteria population values
- Balance and diversity trend charts
- A short conservative educational comparison summary

The comparison reuses the same rule-based simulation engine as the main panel. It does not use real medical data, machine learning, or external APIs.

## Educational Disclaimer

GutVerse is an educational simulation platform. It uses simplified rules to visualize possible relationships between lifestyle behaviors and a simulated microbiome ecosystem. It is not a medical diagnostic tool and should not be used to make health decisions. It does not provide medical advice, treatment recommendations, or disease predictions.

## How To Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the app:

```text
http://localhost:3000
```

Optional checks:

```bash
npm run typecheck
npm run build
```

## Vercel Deployment

GutVerse is a standard Next.js frontend-only app. Vercel can deploy it directly from this GitHub repository.

- Framework preset: `Next.js`
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: leave as Vercel default

No backend, database, authentication, machine learning service, or external API key is required for this MVP.

## Future Roadmap

- Export a short educational report
- Improve the rule table with cited educational sources
- Add backend persistence only after the frontend simulation is stable

## Portfolio Summary

GutVerse demonstrates product thinking, frontend engineering, data modeling, rule-based simulation, and responsible health-adjacent design. The project is intentionally framed as an educational technology concept rather than a medical product, making it suitable for GitHub, internship applications, and portfolio demos.
