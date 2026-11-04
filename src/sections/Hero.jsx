import { useState, useEffect, useRef } from 'react';
import { heroRoles, heroSocials, meta } from '../data/portfolioData';
import './Hero.css';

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

/* ── AI grid decoration ─────────────────────────────────────── */
function HeroGrid() {
  return (
    <div className="hero-grid-visual" aria-hidden="true">
      {Array.from({ length: 25 }).map((_, i) => (
        <div key={i} className="hero-grid-cell" style={{ animationDelay: `${(i * 0.12) % 3}s` }} />
      ))}
    </div>
  );
}

/* ── Main Hero ──────────────────────────────────────────────── */
export default function Hero() {
  const role = useTypewriter(heroRoles);

  const goto = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="hero" id="home" aria-label="Introduction">
      <HeroGrid />

      <div className="container hero-inner">
        {/* Badge */}
        <div className="hero-badge reveal">
          <span className="hero-badge-dot" aria-hidden="true" />
          <span>Available for opportunities</span>
        </div>

        {/* Heading */}
        <h1 className="hero-heading reveal reveal-delay-1">
          <span className="hero-greeting">Hi, I'm</span>
          <span className="hero-name">Ankit Thakur</span>
        </h1>

        {/* Headline */}
        <p className="hero-headline reveal reveal-delay-2">
          Building <span className="text-gradient">Intelligent</span> Digital Experiences.
        </p>

        {/* Typewriter role */}
        <div className="hero-role reveal reveal-delay-3" aria-live="polite">
          <span className="hero-role-text">{role}</span>
          <span className="hero-cursor" aria-hidden="true">|</span>
        </div>

        {/* Description */}
        <p className="hero-description reveal reveal-delay-4">
          I'm a Full Stack Developer and CSE student passionate about building scalable web applications
          and AI-powered solutions that solve real-world problems.
        </p>

        {/* CTAs */}
        <div className="hero-cta reveal reveal-delay-5">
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
        <div className="hero-socials reveal reveal-delay-5">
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
