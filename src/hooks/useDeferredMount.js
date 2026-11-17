import { useEffect, useState } from 'react';

const ric = (cb, timeout) =>
  'requestIdleCallback' in window
    ? window.requestIdleCallback(cb, { timeout })
    : window.setTimeout(cb, 200);

const pageLoaded = new Promise((resolve) => {
  if (typeof window === 'undefined') return;
  if (document.readyState === 'complete') resolve();
  else window.addEventListener('load', () => resolve(), { once: true });
});

/* Serialises deferred mounts: each waiter is released in its own idle period,
   so heavy initialisations (e.g. WebGL context + shader compile) never stack
   into a single long main-thread task. */
const idle = (timeout) => new Promise((resolve) => ric(() => resolve(), timeout));

/* Below-the-fold content: released after load + first idle period, ahead of
   the decorative queue below. */
export const afterFirstIdle = pageLoaded.then(() => idle(1000));

let queue = afterFirstIdle;
function enqueueIdle(timeout, load) {
  queue = queue
    .then(() => idle(timeout))
    .then(() => (load ? load() : undefined))
    .catch(() => undefined);
  return queue;
}

/** True once the page has loaded and the browser has had one idle period. */
export function useAfterFirstIdle() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    afterFirstIdle.then(() => { if (!cancelled) setReady(true); });
    return () => { cancelled = true; };
  }, []);
  return ready;
}

/**
 * Returns true once the page has loaded and the main thread is idle (and,
 * when `targetRef` is given, once that element is near the viewport).
 * Keeps decorative, JS-heavy work (Three.js canvases) off the critical
 * rendering path so it cannot delay first paint, LCP or early interactions.
 *
 * Pass the same `load` import used by React.lazy so the chunk is fetched
 * inside this queue slot and the component mounts without suspending.
 */
export function useDeferredMount({ load, targetRef, rootMargin = '300px', timeout = 2000 } = {}) {
  const [ready, setReady] = useState(false);
  const [near, setNear] = useState(!targetRef);

  useEffect(() => {
    if (near) return undefined;
    const el = targetRef?.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setNear(true); return undefined; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); io.disconnect(); }
    }, { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [near, targetRef, rootMargin]);

  useEffect(() => {
    if (!near) return undefined;
    let cancelled = false;
    enqueueIdle(timeout, load).then(() => { if (!cancelled) setReady(true); });
    return () => { cancelled = true; };
  }, [near, timeout, load]);

  return ready;
}
