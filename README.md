<div align="center">

<a href="https://atsintegrated.net">
  <img src="assets/logo.jpg" alt="atsintegrated.net logo" width="180" />
</a>

# People's Space Observatory

**From backyard sighting to verified astronomical analysis — an offline-capable PWA for amateur astronomers.**

[![GitHub Pages](https://img.shields.io/badge/Live_PWA-GitHub_Pages-38bdf8?style=for-the-badge&logo=githubpages&logoColor=white)](https://mandararvind76.github.io/space-observatory/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-mandararvind76%2Fspace--observatory-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mandararvind76/space-observatory)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)](LICENSE)

[![Windows](https://img.shields.io/badge/Windows-0078D6?style=flat-square&logo=windows&logoColor=white)](#windows--wsl-ubuntu-bridge)
[![WSL](https://img.shields.io/badge/WSL-4D4D4D?style=flat-square&logo=linux&logoColor=white)](#windows--wsl-ubuntu-bridge)
[![Ubuntu](https://img.shields.io/badge/Ubuntu-E95420?style=flat-square&logo=ubuntu&logoColor=white)](#windows--wsl-ubuntu-bridge)
[![PWA Ready](https://img.shields.io/badge/PWA-Offline_Ready-5A0FC8?style=flat-square&logo=pwa&logoColor=white)](#quick-start)
[![VizieR](https://img.shields.io/badge/VizieR-CDS_Catalogs-0ea5e9?style=flat-square)](https://vizier.cfa.harvard.edu/viz-bin/VizieR)
[![SIMBAD](https://img.shields.io/badge/SIMBAD-Cross_Match-0284c7?style=flat-square)](https://simbad.u-strasbg.fr/simbad/)
[![NASA Exoplanet Archive](https://img.shields.io/badge/NASA-Exo.MAST-0B3D91?style=flat-square&logo=nasa&logoColor=white)](https://exo.mast.stsci.edu/)
[![AAVSO](https://img.shields.io/badge/AAVSO-Extended_Format-f59e0b?style=flat-square)](https://www.aavso.org/vsx/)

</div>

---

## Features

- **Authentic Target Catalog:** Grounded demo catalog featuring transiting exoplanets (`WASP-12 b`, `HAT-P-32 b`, `TrES-2 b`, `WASP-43 b`, `HAT-P-1 b`) and deep-space object `M42` (Orion Nebula).
- **On-Screen Alt/Az Finder:** Live spherical astronomy solver converting `(RA, Dec)`, observer coordinates, and 24-hour clock into exact Altitude, Azimuth, Airmass, and Local Sidereal Time (LST) with an interactive SVG reticle and optional `DeviceOrientationEvent` sensor mode.
- **Telescope / Phone Lens Depth Advisor:** Pre-configured presets (50 mm f/7.2 refractor, Pixel 10 camera, 150 mm reflector, 80 mm APO) computing magnification, exit pupil, Dawes resolution limit, true FOV, and Bortle-adjusted limiting magnitude.
- **Hi-Res Reference & Augmentation Preview:** Display-only preview with stretch/contrast/brightness/invert controls, explicitly tagged **Visual / Reference Only — Not Scientific Astrometry**.
- **VizieR & SIMBAD Cross-Matching:**
  - **Tier 1:** Direct 2′ VizieR catalogue cone search & one-click `TAPVizieR` Gaia DR3 CSV export.
  - **Tier 2:** Downloadable WSL Ubuntu Python script using `astroquery.simbad` and `astroquery.vizier` (`I/355/gaiadr3`, `II/246/out`).
- **Windows / WSL Ubuntu Bridge:** One-click script generators for **Aladin Desktop (`.ajs`)**, **WSL Python (`.py`)**, and **SAOImageDS9 (`.reg`)**.
- **End-to-End Submission Pipeline & Validation Gate:** Spherical haversine matcher (`≤60″` Catalogued Match vs `>300″` Unmatched Candidate), object-class router (**AAVSO Extended Format**, **NASA EXOTIC**, **MPC Draft JSON**), and a **Claim for Naming & Fame** readiness dossier.
- **Email ID Auth (Demo) & TV Fullscreen:** Client-side Email ID + simulated 6-digit OTP login (`localStorage`) plus a one-tap **TV Fullscreen** mode for large displays (including Android TV browsers).

## How It Works

```mermaid
flowchart LR
  A[1. Email ID Auth<br/>Demo OTP & OBSCODE] --> B[2. Site & Gear<br/>50mm / Pixel 10 + Bortle]
  B --> C[3. Authentic Catalog<br/>NASA / OEC / Messier]
  C --> D[4. Alt/Az Finder<br/>Angles & Live Reticle]
  D --> E[5. Depth Advisor<br/>Limiting Mag & Feasibility]
  E --> F[6. Ref Imaging<br/>Display Only Tag]
  F --> G[7. Win/WSL Bridge<br/>Aladin / VizieR / DS9]
  G --> H[8. Known vs New<br/>Haversine Separation]
  H --> I[9. Validation Gate<br/>AAVSO / EXOTIC / MPC]
  I --> J[10. Discovery Claim<br/>Dossier JSON]
```

## Grounded Demo Targets

| Object | Class | Constellation | RA / Dec (J2000) | V mag | Depth / Size |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **WASP-12 b** | Exoplanet | Auriga | `06:30:32.795` / `+29:40:20.16` | 11.60 | 1.43% |
| **HAT-P-32 b** | Exoplanet | Andromeda | `02:04:10.278` / `+46:41:16.21` | 11.44 | 2.44% |
| **TrES-2 b** | Exoplanet | Draco | `19:07:14.04` / `+49:18:59.07` | 11.40 | 1.57% |
| **WASP-43 b** | Exoplanet | Sextans | `10:19:37.965` / `-09:48:23.20` | 12.30 | 2.54% |
| **HAT-P-1 b** | Exoplanet | Lacerta | `22:57:46.887` / `+38:40:29.71` | 9.80 | 1.33% |
| **M42 (Orion Nebula)** | Deep-Space | Orion | `05:35:16.8` / `-05:23:15` | 4.00 | 65′×60′ |

## Quick Start

### Deploy on GitHub Pages
1. Upload this repository's files to `https://github.com/mandararvind76/space-observatory` on the `main` branch.
2. Go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. The included `.github/workflows/pages.yml` automatically deploys your PWA to `https://mandararvind76.github.io/space-observatory/`.

### Windows / WSL Ubuntu Bridge
To run the downloadable VizieR + SIMBAD Python script inside WSL Ubuntu:

```bash
pip install astropy astroquery
python3 query_wasp-12b.py
```

## Project Structure

```text
space-observatory/
├── .github/workflows/pages.yml   # Automated GitHub Pages deployment
├── assets/logo.jpg               # Project / owner emblem (atsintegrated.net)
├── index.html                    # Self-contained Observatory PWA
├── manifest.json                 # PWA install manifest
├── sw.js                         # Offline caching service worker
├── LICENSE                       # MIT License
└── README.md                     # Documentation & badges
```

## Important Notes

- **Authentication:** The built-in Email ID + 6-digit OTP login runs purely client-side (`localStorage`) for demo and testing. Swap it with Firebase Auth or Supabase Auth for multi-user production.
- **Scientific Submissions:** Official uploads to AAVSO, NASA Exoplanet Watch, or MPC require real calibrated photometry frames (dark/flat/bias applied) and your official observer `OBSCODE`.
- **Sony Bravia / Large Displays:** Open the live GitHub Pages URL directly in any TV browser and press **TV Fullscreen** for crisp 4K rendering.


## Acknowledgments

Observation planning features (airmass curve, peak culmination window, printable field sheet) and Swarthmore links are gratefully inspired by **[Tapir](https://astro.swarthmore.edu/~jensen/tapir.html)** (*TrAnsit PlannIng and Reconnaissance*) by **Eric Jensen** (`ejensen1@swarthmore.edu`), Swarthmore College — [ASCL 2013ascl.soft06007J](https://ui.adsabs.harvard.edu/abs/2013ascl.soft06007J) ([GitHub](https://github.com/elnjensen/Tapir)). Tapir's source code is licensed under GPL-3.0; this PWA implements its own clean-room browser airmass planner under the MIT License and links directly to Swarthmore's live tools ([Airmass Plots](https://astro.swarthmore.edu/transits/airmass.cgi), [Exoplanet Transit Finder](https://astro.swarthmore.edu/transits/transits.cgi)).

## License

Licensed under the [MIT License](LICENSE).

<div align="center">
  <br />
  <sub>Made with ❤️ by Mandar, free as ever · <a href="LICENSE">MIT License</a> · <a href="https://atsintegrated.net">atsintegrated.net</a></sub>
</div>
