/**
 * 5-Step Guided Tour (SAP Fiori-style cockpit walkthrough)
 * Uses real targets in "Practice Flight" mode so newcomers learn safely.
 */
import { showAstro } from './astroCompanion.js';

const TOUR_STEPS = [
  {
    selector: '#mode-banner',
    title: 'Welcome Aboard (Practice Flight)',
    text: "This is a real observatory cockpit with 6 real targets loaded as training wheels. You can't break anything here!"
  },
  {
    selector: '#stage1-target-select',
    title: 'Step 1: Pick a Space Object',
    text: 'Start with familiar sights like the Moon, Jupiter, or Orion Nebula before diving into exoplanets.'
  },
  {
    selector: '#btn-tonights-sky',
    title: 'Step 2: Where to Look Tonight',
    text: 'Open the compass to see which direction and how high to look from Dombivli (19.22° N, 73.09° E).'
  },
  {
    selector: '#nav-stage2',
    title: 'Step 3: Stage 2 — Deep Observation',
    text: 'Ready for exoplanets, variable stars, photometry checks, and live NASA/AAVSO lookups? Tap this hatch anytime.'
  },
  {
    selector: '#nav-help',
    title: 'Step 4: Help Is Always One Tap Away',
    text: 'Every ? icon jumps straight to plain-language guides, terminology, and what "contributing to science" means.'
  }
];

let currentStep = 0;
let overlay = null;

export function startGuidedTour() {
  currentStep = 0;
  renderStep();
}

function renderStep() {
  const step = TOUR_STEPS[currentStep];
  if (!step) {
    closeTour();
    showAstro('tourComplete');
    return;
  }

  document.querySelectorAll('.tour-highlight').forEach(el => el.classList.remove('tour-highlight'));
  const target = document.querySelector(step.selector);
  if (target) {
    target.classList.add('tour-highlight');
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'guided-tour-card';
    overlay.className = 'tour-card';
    document.body.appendChild(overlay);
  }

  overlay.innerHTML = `
    <div class="tour-step-label">Guided Tour • ${currentStep + 1} of ${TOUR_STEPS.length}</div>
    <h3>${step.title}</h3>
    <p>${step.text}</p>
    <div class="tour-actions">
      <button type="button" id="tour-skip" class="btn-secondary">Skip</button>
      <button type="button" id="tour-next" class="btn-primary">
        ${currentStep === TOUR_STEPS.length - 1 ? 'Finish Tour' : 'Next →'}
      </button>
    </div>
  `;

  overlay.querySelector('#tour-skip').onclick = closeTour;
  overlay.querySelector('#tour-next').onclick = () => {
    currentStep += 1;
    renderStep();
  };
}

function closeTour() {
  document.querySelectorAll('.tour-highlight').forEach(el => el.classList.remove('tour-highlight'));
  if (overlay) {
    overlay.remove();
    overlay = null;
  }
}
