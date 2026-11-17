import { meta } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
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
