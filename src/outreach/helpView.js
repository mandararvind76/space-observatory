/**
 * 4-Section Plain-Language Help Hub
 * Supports direct deep-linking via renderHelp(container, sectionId)
 */
import { startGuidedTour } from './guidedTour.js';

const HELP_SECTIONS = {
  operation: {
    label: 'App Operation',
    html: `
      <h3>How to Use People's Space Observatory</h3>
      <ol>
        <li><strong>Start in Stage 1 (Sky Basics):</strong> Pick a familiar object (Moon, Jupiter, Orion) and tap <em>Tonight's Sky</em> to see where to look from your location.</li>
        <li><strong>Use Practice Flight:</strong> Try the 60-second Guided Tour to flip switches safely before pointing at the real sky.</li>
        <li><strong>Move to Stage 2 (Deep Observation):</strong> When you're ready for exoplanets, variable stars, photometry validation, and NASA/AAVSO lookups, open Stage 2.</li>
        <li><strong>Go Live:</strong> Only calibrated telescope/camera frames (not screenshots) can be exported for submission.</li>
      </ol>
      <button type="button" id="help-launch-tour" class="btn-primary">▶ Start 60-Second Guided Tour</button>
    `
  },
  terminology: {
    label: 'Terminology',
    html: `
      <h3>Quick Word Translator</h3>
      <ul class="help-list">
        <li><strong>Alt / Az:</strong> How high up (Altitude) and which compass direction (Azimuth) to look right now.</li>
        <li><strong>RA / Dec:</strong> Fixed sky map coordinates—like latitude and longitude for the stars.</li>
        <li><strong>UTC vs. IST:</strong> Universal Time (UTC) keeps everyone on one clock. IST is UTC + 5h 30m.</li>
        <li><strong>Airmass:</strong> How much of Earth's atmosphere you are looking through (lower = clearer).</li>
        <li><strong>Saturation / ADU:</strong> If a star's brightness hits the camera sensor ceiling (~60,000 ADU), the data is blown out.</li>
        <li><strong>Blend Star:</strong> A nearby star sitting inside your measurement circle, diluting the true brightness dip.</li>
      </ul>
    `
  },
  glossary: {
    label: 'Glossary',
    html: `
      <h3>Core Space Concepts</h3>
      <ul class="help-list">
        <li><strong>Exoplanet:</strong> A planet orbiting a star outside our Solar System.</li>
        <li><strong>Transit Depth:</strong> The tiny dip in a star's brightness when a planet passes in front of it.</li>
        <li><strong>Variable Star:</strong> A star whose brightness changes over time (eclipses, pulsations, or flares).</li>
        <li><strong>Differential Photometry:</strong> Measuring a target star by comparing it directly against a steady neighbor star in the same frame.</li>
        <li><strong>Julian Date (JD):</strong> A continuous day count used by astronomers so time math never trips over months or leap years.</li>
      </ul>
    `
  },
  about: {
    label: 'About',
    html: `
      <h3>About People's Space Observatory</h3>
      <p><strong>Intent:</strong> Free, open-source, zero-ad astronomy built so anyone—from a kid on a terrace to an amateur astronomer—can explore the sky and learn real citizen science.</p>
      <p><strong>What "Contribute to Science" means:</strong> Submitting genuine, calibrated brightness measurements to <em>AAVSO</em> and <em>NASA Exoplanet Watch</em> helps astronomers track exoplanet orbits and variable stars over decades.</p>
      <p><strong>What "Naming an Object" actually means:</strong> Spotting an uncatalogued candidate does not grant instant naming rights. Real discoveries require independent verification and formal review (VSX / IAU / TNS).</p>
      <p><strong>Official Links:</strong>
        <a href="https://exoplanets.nasa.gov/exoplanet-watch/" target="_blank" rel="noopener">NASA Exoplanet Watch</a> •
        <a href="https://www.aavso.org/" target="_blank" rel="noopener">AAVSO</a> •
        <a href="https://astro.swarthmore.edu/transits/transits.cgi" target="_blank" rel="noopener">Swarthmore Transit Finder</a> •
        <a href="https://aladin.cds.unistra.fr/AladinLite/" target="_blank" rel="noopener">Aladin Lite</a>
      </p>
    `
  }
};

export function renderHelp(container, activeSection = 'operation') {
  const keys = Object.keys(HELP_SECTIONS);
  const current = HELP_SECTIONS[activeSection] ? activeSection : 'operation';

  container.innerHTML = `
    <div class="help-hub">
      <nav class="help-tabs" aria-label="Help sections">
        ${keys.map(k => `
          <button type="button" class="help-tab ${k === current ? 'active' : ''}" data-section="${k}">
            ${HELP_SECTIONS[k].label}
          </button>
        `).join('')}
      </nav>
      <div class="help-content">${HELP_SECTIONS[current].html}</div>
    </div>
  `;

  container.querySelectorAll('.help-tab').forEach(btn => {
    btn.onclick = () => renderHelp(container, btn.dataset.section);
  });

  const tourBtn = container.querySelector('#help-launch-tour');
  if (tourBtn) tourBtn.onclick = startGuidedTour;
}
