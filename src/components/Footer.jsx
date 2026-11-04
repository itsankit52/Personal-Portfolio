import { navLinks, contactSocials, meta } from '../data/portfolioData';
import './Footer.css';

const goto = (e, href) => {
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        {/* Brand */}
        <div className="footer-brand">
          <span className="footer-logo">
            <span className="footer-logo-bracket">&lt;</span>
            <span className="footer-logo-name">AT</span>
            <span className="footer-logo-bracket">/&gt;</span>
          </span>
          <p className="footer-tagline">Building intelligent digital experiences.</p>
        </div>

        {/* Nav */}
        <nav aria-label="Footer navigation">
          <ul className="footer-nav" role="list">
            {navLinks.map((l) => (
              <li key={l.section}>
                <a href={l.href} className="footer-nav-link" onClick={(e) => goto(e, l.href)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Socials */}
        <div className="footer-socials">
          {contactSocials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label={s.label}
            >
              <i className={s.icon} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {meta.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
