import { meta, navLinks, contactSocials } from '../data/portfolioData';
import { scrollToSection } from '../hooks/useLenis';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  const goto = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">

        {/* Brand */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo" onClick={(e) => goto(e, '#home')} aria-label="Ankit Thakur — go to top">
            <img
              src="/logo-at.webp"
              srcSet="/logo-at.webp 1x, /logo-at-2x.webp 2x"
              alt="AT — Ankit Thakur logo"
              width="53"
              height="36"
              className="footer-logo-img"
              loading="lazy"
              decoding="async"
            />
          </a>
          <p className="footer-tagline">
            Full Stack Developer &amp; AI Engineer.<br />
            Building thoughtful digital products.
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer navigation">
          <ul className="footer-nav" role="list" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {navLinks.map((link) => (
              <li key={link.section}>
                <a
                  href={link.href}
                  className="footer-nav-link"
                  onClick={(e) => goto(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Social links */}
        <div className="footer-socials" aria-label="Social profiles">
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

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p>
          &copy; {year} {meta.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
