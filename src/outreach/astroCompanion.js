/**
 * Astro Co-Pilot (Rule-Based, 100% Offline, Zero API Keys)
 * Pops up with friendly guidance whenever a user trips a validation guard
 * or clicks the wrong control during the Guided Tour.
 */

const ASTRO_MESSAGES = {
  missingUtc: {
    title: 'Whoa there, time traveler!',
    body: "Without UTC time, I don't know where Dombivli is pointing. Tap 'Use Current UTC' to sync.",
    tone: 'warn'
  },
  invalidFilter: {
    title: "Uh-uh-uh! That's a preview map",
    body: "Pick a real telescope filter (V, R, I, CV, or EXO) so we keep the science clean.",
    tone: 'error'
  },
  saturatedPixel: {
    title: 'Sensors are squinting!',
    body: 'Peak brightness is above 60,000 ADU. Lower exposure time so we do not blow out the star.',
    tone: 'error'
  },
  nonLinearPixel: {
    title: 'Easy on the throttle',
    body: 'Peak brightness is in the 50,000–59,999 ADU non-linear zone. Slightly shorter exposures give cleaner data.',
    tone: 'warn'
  },
  surveyScreenshot: {
    title: 'Nice screenshot, wrong hangar!',
    body: 'Aladin/Stellarium previews cannot be exported as real photometry. Switch to a calibrated telescope frame.',
    tone: 'error'
  },
  blendWarning: {
    title: 'Crowded neighborhood',
    body: 'A neighbor star sits inside your aperture radius. Tighten the circle to reduce light blending.',
    tone: 'warn'
  },
  wrongTourStep: {
    title: 'Almost!',
    body: 'That button opens another hatch. Follow the highlighted glow to stay on the flight path.',
    tone: 'info'
  },
  tourComplete: {
    title: 'Cleared for launch!',
    body: "You've got the cockpit down. Switch to Live Observation whenever you're under the stars.",
    tone: 'success'
  }
};

let toastEl = null;
let hideTimer = null;

function ensureToast() {
  if (toastEl) return toastEl;
  toastEl = document.createElement('div');
  toastEl.id = 'astro-toast';
  toastEl.className = 'astro-toast hidden';
  toastEl.setAttribute('role', 'status');
  toastEl.setAttribute('aria-live', 'polite');
  document.body.appendChild(toastEl);
  return toastEl;
}

export function showAstro(key, customBody = null) {
  const cfg = ASTRO_MESSAGES[key] || {
    title: 'Astro Co-Pilot',
    body: customBody || 'Check the Help menu for details.',
    tone: 'info'
  };
  const el = ensureToast();
  el.className = `astro-toast astro-${cfg.tone}`;
  el.innerHTML = `
    <div class="astro-header">
      <span class="astro-badge">ASTRO</span>
      <strong>${cfg.title}</strong>
      <button type="button" class="astro-close" aria-label="Dismiss">&times;</button>
    </div>
    <p>${customBody || cfg.body}</p>
  `;
  el.querySelector('.astro-close').onclick = () => el.classList.add('hidden');
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => el.classList.add('hidden'), 6500);
}
