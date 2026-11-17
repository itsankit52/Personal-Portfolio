import { Suspense, lazy, useRef } from 'react';
import { skillRows } from '../data/portfolioData';
import Reveal from '../components/Reveal';
import { useDeferredMount } from '../hooks/useDeferredMount';
import './Skills.css';

const loadSkillsScene = () => import('../components/three/SkillsScene');
const SkillsScene = lazy(loadSkillsScene);

function SkillBadge({ skill }) {
  return (
    <div className="sk-badge">
      <span className="sk-badge-icon">
        {skill.isImg ? (
          <img src={skill.icon} alt="" width="26" height="26" style={skill.imgStyle || {}} loading="lazy" decoding="async" aria-hidden="true" />
        ) : (
          <i className={skill.faIcon} style={skill.faStyle || {}} aria-hidden="true" />
        )}
      </span>
      <span className="sk-badge-label">{skill.label}</span>
    </div>
  );
}

function MarqueeRow({ skills, reverse = false }) {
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
  const sceneRef = useRef(null);
  /* Off-screen at load: initialise WebGL only when scrolled near */
  const show3D = useDeferredMount({ load: loadSkillsScene, targetRef: sceneRef });

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-header-centered">
          <Reveal>
            <p className="section-eyebrow">
              <span className="section-eyebrow-line" />Tech Stack
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title">
              <span className="text-gradient">Technologies</span> I use
            </h2>
          </Reveal>
        </div>

        {/* 3D rotating constellation */}
        <Reveal delay={0.1}>
          <div className="skills-3d" ref={sceneRef} aria-hidden="true">
            {show3D && (
              <Suspense fallback={null}>
                <SkillsScene />
              </Suspense>
            )}
          </div>
        </Reveal>
      </div>

      {/* Marquee rows — full-bleed */}
      <div className="sk-marquee-wrapper">
        <MarqueeRow skills={skillRows[0]} />
        <MarqueeRow skills={skillRows[1]} reverse />
      </div>
    </section>
  );
}
