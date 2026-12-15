// Click-to-zoom for figures in blog posts.
// Click (or Enter / Space) on a figure: it opens fitted to the screen.
// Click the big image: full size, scroll to pan. Click again, click outside or Esc: close.
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

const FIGURE = '.markdown p > img:only-child';

let overlay = null;
let source = null; // the figure that opened the overlay, to give focus back

function close() {
  if (!overlay) return;
  overlay.remove();
  overlay = null;
  document.body.style.overflow = '';
  source?.focus({preventScroll: true});
  source = null;
}

function open(img) {
  source = img;
  overlay = document.createElement('div');
  overlay.className = 'img-zoom-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', img.alt || 'Image');

  const big = document.createElement('img');
  big.src = img.currentSrc || img.src;
  big.alt = img.alt;
  // Keep the dark-mode treatment of diagrams in the zoomed view too.
  if (getComputedStyle(img).filter.includes('invert')) big.classList.add('img-zoom--dark');

  const hint = document.createElement('span');
  hint.className = 'img-zoom-hint';
  hint.textContent = 'click image for full size · Esc to close';

  overlay.append(big, hint);
  document.body.append(overlay);
  document.body.style.overflow = 'hidden';
  overlay.tabIndex = -1;
  overlay.focus();
}

// Make figures reachable by keyboard and announce them as buttons.
function decorate() {
  document.querySelectorAll(FIGURE).forEach((img) => {
    if (img.closest('a') || img.hasAttribute('tabindex')) return;
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.title = 'Click to zoom';
  });
}

if (ExecutionEnvironment.canUseDOM) {
  document.addEventListener('click', (event) => {
    if (overlay) {
      const big = event.target.closest?.('.img-zoom-overlay img');
      if (big && !big.classList.contains('is-full')) {
        big.classList.add('is-full'); // first click on the image: full size
        return;
      }
      close();
      return;
    }
    const img = event.target.closest?.(FIGURE);
    if (!img || img.closest('a')) return; // linked images keep their link
    event.preventDefault();
    open(img);
  });

  document.addEventListener('keydown', (event) => {
    if (overlay) {
      if (event.key === 'Escape') close();
      return;
    }
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches?.(FIGURE)) {
      event.preventDefault();
      open(event.target);
    }
  });
}

export function onRouteDidUpdate() {
  // Close the overlay if the reader navigates away while it is open.
  overlay?.remove();
  overlay = null;
  source = null;
  document.body.style.overflow = '';
  // New page content is in the DOM after this tick.
  setTimeout(decorate, 0);
}
