import { useState, useEffect } from 'react';
import { navLinks, meta } from '../data/portfolioData';
import { scrollToSection } from '../hooks/useLenis';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false);
  const [menuOpen, setMenuOpen]       = useState(false);
  const [activeSection, setActive]    = useState('home');

  useEffect(() => {
    let frame = 0;
    /* Layout reads batched to at most once per frame (scroll fires far more often) */
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 40);
      const y = window.scrollY + 120;
      let current = null;
      document.querySelectorAll('section[id]').forEach((s) => {
        if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) current = s.id;
      });
      if (current) setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const goto = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <header className={`nav-root${scrolled ? ' nav-scrolled' : ''}`} role="banner">
      <div className="container nav-inner">
        {/* Logo */}
        <a href="#home" className="nav-logo" onClick={(e) => goto(e, '#home')} aria-label="Ankit Thakur — go to top">
          <img
            src="/logo-at.webp"
            srcSet="/logo-at.webp 1x, /logo-at-2x.webp 2x"
            alt="AT — Ankit Thakur logo"
            width="53"
            height="36"
            className="nav-logo-img"
            loading="eager"
            decoding="async"
          />
        </a>

        {/* Desktop links */}
        <nav aria-label="Primary navigation">
          <ul className={`nav-links${menuOpen ? ' nav-links-open' : ''}`} role="list">
            {navLinks.map((link) => (
              <li key={link.section}>
                <a
                  href={link.href}
                  className={`nav-link${activeSection === link.section ? ' nav-link-active' : ''}`}
                  onClick={(e) => goto(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="nav-actions">
          <a
            href={meta.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline nav-resume-btn"
            aria-label="Download Resume"
          >
            <i className="fas fa-download" aria-hidden="true" />
            <span>Resume</span>
          </a>

          {/* Hamburger */}
          <button
            className={`nav-hamburger${menuOpen ? ' nav-hamburger-open' : ''}`}
            onClick={() => setMenuOpen((p) => !p)}
            aria-expanded={menuOpen}
            aria-controls="nav-mobile-menu"
            aria-label="Toggle navigation"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className="nav-mobile-overlay"
          id="nav-mobile-menu"
          role="dialog"
          aria-label="Mobile navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
}
