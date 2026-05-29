# GutVerse

GutVerse is a behavior-driven microbiome ecosystem simulator built as an educational frontend project. It visualizes how simplified lifestyle inputs can affect a toy model of bacteria groups, balance scores, diversity scores, and conservative recommendations.

## Demo Goal

The goal of this MVP is to create a clean, portfolio-ready demo that turns an abstract biological topic into an interactive software experience. The first version focuses on a complete frontend loop:

1. Select lifestyle inputs.
2. Simulate one ecosystem day.
3. View bacteria population changes.
4. Compare balance and diversity scores.
5. Read one conservative educational recommendation.

## Features

- Modern landing page for the GutVerse concept
- Interactive simulation panel with selectable lifestyle inputs
- Five simplified bacteria groups
- Rule-based daily population updates
- Balance score, diversity score, and dysbiosis warning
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

When the user selects lifestyle inputs and simulates a day, the engine applies those sensitivity values to each bacteria group, clamps populations between 0 and 100, recalculates scores, advances the day counter, and saves the result into local simulation history.

The diversity score uses a simple evenness calculation. The balance score rewards a narrower spread between bacteria groups. These scores are educational estimates for comparing scenarios inside the app.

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

## Future Roadmap

- Add a 7-day, 14-day, or 30-day simulation timeline
- Add scenario comparison, such as "high fiber" vs. "high sugar and poor sleep"
- Add chart-based trend visualization
- Export a short educational report
- Improve the rule table with cited educational sources
- Add backend persistence only after the frontend simulation is stable

## Portfolio Summary

GutVerse demonstrates product thinking, frontend engineering, data modeling, rule-based simulation, and responsible health-adjacent design. The project is intentionally framed as an educational technology concept rather than a medical product, making it suitable for GitHub, internship applications, and portfolio demos.
