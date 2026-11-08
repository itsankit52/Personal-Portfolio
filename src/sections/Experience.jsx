import Reveal from '../components/Reveal';
import { education, codingProfiles } from '../data/portfolioData';
import './Experience.css';

function TimelineCard({ item }) {
  return (
    <div className="exp-card">
      <div className="exp-marker" aria-hidden="true">
        <div className="exp-marker-dot" />
      </div>

      <div className="exp-card-inner">
        <div className="exp-meta">
          <span className="exp-period">{item.period}</span>
          {item.badge && <span className="exp-badge">{item.badge}</span>}
        </div>

        <h3 className="exp-title">{item.title}</h3>
        <p className="exp-institution">{item.institution}</p>
        <p className="exp-desc">{item.description}</p>

        <div className="exp-tags">
          {item.tags.map((tag) => (
            <span key={tag} className="exp-tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section className="section exp-section" id="experience">
      <div className="container">
        <div className="section-header-centered">
          <Reveal>
            <p className="section-eyebrow">
              <span className="section-eyebrow-line" />Journey
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title">
              <span className="text-gradient">Education</span> &amp; Background
            </h2>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="exp-timeline">
          {education.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08}>
              <TimelineCard item={item} />
            </Reveal>
          ))}
        </div>

        {/* Coding profiles */}
        <Reveal>
          <div className="exp-profiles">
            <h3 className="exp-profiles-title">Platforms Where I Practice DSA</h3>
            <div className="exp-profiles-grid">
              {codingProfiles.map((p) => (
                <a
                  key={p.label}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="exp-profile-card"
                  aria-label={`View ${p.label} profile`}
                >
                  <div className="exp-profile-icon">
                    <i className={p.icon} aria-hidden="true" />
                  </div>
                  <span className="exp-profile-label">{p.label}</span>
                  <i className="fas fa-arrow-right exp-profile-arrow" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
