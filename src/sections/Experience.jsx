import { education, codingProfiles } from '../data/portfolioData';
import './Experience.css';

function TimelineCard({ item, index }) {
  return (
    <div className={`exp-card reveal reveal-delay-${(index % 4) + 1}`}>
      {/* Timeline marker */}
      <div className="exp-marker" aria-hidden="true">
        <div className="exp-marker-dot" />
      </div>

      <div className="exp-card-inner">
        {/* Period + badge */}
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
          <p className="section-eyebrow reveal">
            <span className="section-eyebrow-line" />Journey
          </p>
          <h2 className="section-title reveal reveal-delay-1">
            <span className="text-gradient">Education</span> &amp; Background
          </h2>
        </div>

        {/* Timeline */}
        <div className="exp-timeline">
          {education.map((item, i) => (
            <TimelineCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* Coding profiles */}
        <div className="exp-profiles reveal">
          <h3 className="exp-profiles-title">Competitive Programming</h3>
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
      </div>
    </section>
  );
}
