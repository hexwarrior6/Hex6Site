// Mounts Cut Frost (@hexwarrior6/web-ui, synced into vendor/ by `npm run sync:ui`) on every top-level .hx region.
import { mount, icon } from './vendor/hex6-ui/index.js';

// <span data-icon="up"></span> placeholders reserve 17px in CSS, so inserting the SVG does not move the layout.
const fill = (scope = document) => {
  for (const el of scope.querySelectorAll('[data-icon]:empty')) el.innerHTML = icon(el.dataset.icon);
};
fill();
const uis = [...document.querySelectorAll('.hx')].filter(el => !el.parentElement.closest('.hx')).map(mount);
const refresh = (scope) => { fill(scope); for (const ui of uis) ui.refresh(); };

// site.js swaps text and aria-pressed on language change; re-sync the enhanced controls afterwards.
document.addEventListener('hex6:lang', () => refresh());
// Pages that insert markup later (go.html's private group) call Hex6.ui.refresh(section).
window.Hex6.ui = { refresh };
