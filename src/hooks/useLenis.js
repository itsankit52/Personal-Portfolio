/**
 * useLenis.js
 *
 * Smooth-scroll helpers that work with native CSS scroll-behavior.
 * When the `lenis` package is installed this can be upgraded; for now
 * everything runs on the browser's built-in smooth-scroll.
 */

/* Stub — no external package needed */
export function useLenis() {
  // no-op: native CSS `scroll-behavior: smooth` in index.css handles it
}

/**
 * Smooth-scroll to a CSS selector (e.g. '#projects') or DOM element.
 * Offset of 80 px accounts for the fixed navbar.
 */
export function scrollToSection(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top, behavior: 'smooth' });
}

/** No Lenis instance — stub so callers don't throw. */
export function getLenis() {
  return null;
}
