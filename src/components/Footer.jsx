import { navLinks, contactSocials, meta } from '../data/portfolioData';
import { scrollToSection } from '../hooks/useLenis';
import './Footer.css';

export default function Footer() {
  const goto = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-bottom">
        <span className="footer-logo">
          </span>
        <p>© {new Date().getFullYear()} {meta.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
