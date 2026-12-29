# People's Space Observatory

**Find it, observe it, contribute to science.**

An open-source, mobile-first Progressive Web App (PWA) built for both complete beginners and citizen-science observers. It runs **100% client-side with zero API keys, zero ads, and zero paywalls**.

---

## Features

* **Stage 1 — Sky Basics (100% Offline):** Beginner-friendly explorer for familiar objects (Moon, Jupiter, Orion Nebula, Pleiades) with a **Where to Look Tonight** Alt/Az finder.
* **Practice Flight & 5-Step Guided Tour:** Learn the cockpit safely using real targets before switching to live sky observations.
* **Astro Co-Pilot:** Deterministic, offline helper that pops up with plain-language nudges whenever a validation check fails or a step is skipped.
* **Stage 2 — Deep Observation:** Exoplanet transits, variable stars, photometry validation guards (UTC monotonicity, filter checks, ADU saturation, blend warnings), and open TAP lookups (**SIMBAD** & **NASA Exoplanet Archive**).
* **4-Section Help Hub:** Plain-language App Operation, Terminology, Glossary, and About pages accessible from `?` icons throughout the app.

---

## Repository Structure

```text
space-observatory/
├── .github/workflows/pages.yml   # Automated GitHub Pages deployment
├── assets/logo.jpg               # Project emblem (atsintegrated.net)
├── src/
│   ├── outreach/
│   │   ├── astroCompanion.js     # Rule-based offline Astro Co-Pilot
│   │   ├── guidedTour.js         # 5-step Guided Tour walkthrough
│   │   └── helpView.js           # 4-section Help Hub
│   ├── services/
│   │   └── autoCatalogPipeline.js # Open SIMBAD & NASA TAP lookup client
│   └── styles/
│       └── app.css               # Shared mobile-first UI styles
├── index.html                    # Main Stage 1 / Stage 2 / Help shell
├── manifest.json                 # PWA install manifest
├── sw.js                         # Offline caching service worker (pso-v2.0.0)
├── LICENSE                       # MIT License
└── README.md                     # Project documentation
