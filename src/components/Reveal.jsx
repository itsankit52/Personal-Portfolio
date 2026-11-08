import { useEffect, useRef } from 'react';

/**
 * Reveal — scroll-into-view wrapper using IntersectionObserver + CSS.
 * Zero external dependencies. Drop-in replacement for the framer-motion version.
 *
 * Adds class `reveal-visible` when the element enters the viewport, which
 * triggers a CSS opacity + translateY transition defined in index.css.
 *
 * Props
 *   delay   – extra animation-delay in seconds (default 0)
 *   y       – ignored (kept for API compat with the framer version)
 *   once    – only animate once (default true)
 *   amount  – intersection threshold 0-1 (default 0.12)
 *   className / style – forwarded to the wrapper div
 */
export default function Reveal({
  children,
  delay = 0,
  once = true,
  amount = 0.12,
  className = '',
  style,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Apply delay via inline style so every instance can have its own value
    if (delay) el.style.transitionDelay = `${delay}s`;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('reveal-visible');
          if (once) observer.disconnect();
        } else if (!once) {
          el.classList.remove('reveal-visible');
        }
      },
      { threshold: amount, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, once, amount]);

  return (
    <div
      ref={ref}
      className={`reveal-wrap${className ? ` ${className}` : ''}`}
      style={style}
    >
      {children}
    </div>
  );
}
