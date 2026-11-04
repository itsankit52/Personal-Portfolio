import { skillRows } from '../data/portfolioData';
import './Skills.css';

function SkillBadge({ skill }) {
  return (
    <div className="sk-badge">
      <span className="sk-badge-icon">
        {skill.isImg ? (
          <img src={skill.icon} alt="" style={skill.imgStyle || {}} loading="lazy" aria-hidden="true" />
        ) : (
          <i className={skill.faIcon} style={skill.faStyle || {}} aria-hidden="true" />
        )}
      </span>
      <span className="sk-badge-label">{skill.label}</span>
    </div>
  );
}

function MarqueeRow({ skills, reverse = false }) {
  /* Duplicate items for seamless loop */
  const items = [...skills, ...skills, ...skills];
  return (
    <div className="sk-marquee-outer" aria-hidden="true">
      <div className={`sk-marquee-track${reverse ? ' sk-marquee-reverse' : ''}`}>
        {items.map((skill, i) => (
          <SkillBadge key={`${skill.label}-${i}`} skill={skill} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-header-centered">
          <p className="section-eyebrow reveal">
            <span className="section-eyebrow-line" />Tech Stack
          </p>
          <h2 className="section-title reveal reveal-delay-1">
            Technologies I <span className="text-gradient">work with</span>
          </h2>
          <p className="section-subtitle reveal reveal-delay-2">
            A focused set of tools I rely on to build fast, scalable, and intelligent products.
          </p>
        </div>
      </div>

      {/* Marquee rows — outside container for full-bleed */}
      <div className="sk-marquee-wrapper reveal reveal-delay-3">
        <MarqueeRow skills={skillRows[0]} />
        <MarqueeRow skills={skillRows[1]} reverse />
      </div>
    </section>
  );
}
