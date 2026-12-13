import { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { heroRoles, heroSocials, meta } from '../data/portfolioData';
import { scrollToSection } from '../hooks/useLenis';
import { useDeferredMount } from '../hooks/useDeferredMount';
import './Hero.css';

/* Load the Three.js canvas only after mount (it needs the DOM) */
const loadHeroOrb = () => import('../components/three/HeroOrb');
const HeroOrb = lazy(loadHeroOrb);

/* ── Typewriter ─────────────────────────────────────────────── */
function useTypewriter(words) {
  const [display, setDisplay] = useState('');
  const state = useRef({ idx: 0, char: 0, deleting: false });

  useEffect(() => {
    let timeout;
    function tick() {
      const { idx, char, deleting } = state.current;
      const word = words[idx];
      let speed = 100;

      if (deleting) {
        setDisplay(word.substring(0, char - 1));
        state.current.char = char - 1;
        speed = 55;
      } else {
        setDisplay(word.substring(0, char + 1));
        state.current.char = char + 1;
      }

      if (!deleting && state.current.char === word.length) {
        speed = 1800;
        state.current.deleting = true;
      } else if (deleting && state.current.char === 0) {
        state.current.deleting = false;
        state.current.idx = (idx + 1) % words.length;
        speed = 400;
      }

      timeout = setTimeout(tick, speed);
    }
    timeout = setTimeout(tick, 1200);
    return () => clearTimeout(timeout);
  }, [words]);

  return display;
}

/* Isolated so each typed character re-renders only this span, not the whole Hero */
function TypedRole() {
  const role = useTypewriter(heroRoles);
  return <span className="hero-role-text">{role}</span>;
}

/* Static decorative grid — built once at module load */
const GRID_CELLS = Array.from({ length: 25 }, (_, i) => (
  <div key={i} className="hero-grid-cell" style={{ animationDelay: `${(i * 0.12) % 3}s` }} />
));

/* ── Main Hero ──────────────────────────────────────────────── */
export default function Hero() {
  const show3D = useDeferredMount({ load: loadHeroOrb });

  const goto = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <section className="hero" id="home" aria-label="Introduction">
      {/* 3D AI orb backdrop — pure Three.js, no R3F */}
      <div className="hero-3d" aria-hidden="true">
        {show3D && (
          <Suspense fallback={null}>
            <HeroOrb />
          </Suspense>
        )}
      </div>

      {/* AI grid decoration */}
      <div className="hero-grid-visual" aria-hidden="true">
        {GRID_CELLS}
      </div>

      <div className="container hero-inner">
        {/* Badge */}
        <div className="hero-badge hero-anim hero-anim-1">
          <span className="hero-badge-dot" aria-hidden="true" />
          <span>Available for opportunities</span>
        </div>

        {/* Heading */}
        <h1 className="hero-heading hero-anim hero-anim-2">
          <span className="hero-greeting">Hi, I'm</span>
          <span className="hero-name">Ankit Thakur</span>
        </h1>

        {/* Headline */}
        <p className="hero-headline hero-anim hero-anim-3">
          Turning <span className="text-gradient">Ideas</span> Into<span className="text-gradient"> Digital</span> Experiences.
        </p>

        {/* Typewriter role */}
        <div className="hero-role hero-anim hero-anim-3" aria-live="polite">
          <TypedRole />
          <span className="hero-cursor" aria-hidden="true">|</span>
        </div>

        {/* Description */}
        <p className="hero-description hero-anim hero-anim-4">
          I build full-stack web applications and AI-powered products — DocuMind,
          AcadIn, Orbit.ai — using React, Node.js, PostgreSQL, and modern web technologies.
          Open to opportunities.
        </p>

        {/* CTAs */}
        <div className="hero-cta hero-anim hero-anim-5">
          <a href="#projects" className="btn btn-primary btn-lg" onClick={(e) => goto(e, '#projects')}>
            <i className="fas fa-rocket" aria-hidden="true" />
            View Projects
          </a>
          <a href={meta.resume} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-lg">
            <i className="fas fa-download" aria-hidden="true" />
            Resume
          </a>
        </div>

        {/* Socials */}
        <div className="hero-socials hero-anim hero-anim-5">
          {heroSocials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label={s.label}
            >
              <i className={s.icon} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll-hint" aria-hidden="true">
        <span>scroll</span>
        <div className="hero-scroll-line">
          <div className="hero-scroll-dot" />
        </div>
      </div>
    </section>
  );
}
