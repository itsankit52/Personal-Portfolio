import { useState, useCallback } from 'react';
import { projects } from '../data/portfolioData';
import Reveal from '../components/Reveal';
import Tilt from '../components/Tilt';
import ProjectModal from '../components/ProjectModal';
import './Projects.css';

function TechBadge({ label }) {
  return <span className="proj-tech-badge">{label}</span>;
}

function ProjectLinks({ liveUrl, githubUrl }) {
  if (!liveUrl && !githubUrl) return null;
  return (
    <div className="proj-links">
      {liveUrl && (
        <a href={liveUrl} target="_blank" rel="noopener noreferrer"
          className="proj-link" aria-label="View live demo"
          onClick={(e) => e.stopPropagation()}>
          <i className="fas fa-external-link-alt" aria-hidden="true" /><span>Live</span>
        </a>
      )}
      {githubUrl && (
        <a href={githubUrl} target="_blank" rel="noopener noreferrer"
          className="proj-link" aria-label="View source on GitHub"
          onClick={(e) => e.stopPropagation()}>
          <i className="fab fa-github" aria-hidden="true" /><span>Code</span>
        </a>
      )}
    </div>
  );
}

/* ── Featured card ─────────────────────────────────────────── */
function FeaturedCard({ project, onOpen }) {
  return (
    <Reveal>
      <Tilt max={3}>
        <article
          className="proj-card proj-featured proj-clickable"
          style={{ '--card-accent': project.accentColor }}
          onClick={() => onOpen(project)}
          role="button" tabIndex={0}
          aria-label={`View details for ${project.title}`}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(project); } }}
        >
          <div className="proj-featured-inner">
            <div className="proj-featured-content">
              <span className="proj-featured-tag">
                <i className="fas fa-star" aria-hidden="true" /> Featured Project
              </span>

              <h3 className="proj-featured-title">{project.title}</h3>
              <p className="proj-featured-subtitle">{project.subtitle}</p>
              <p className="proj-featured-desc">{project.description}</p>

              <ul className="proj-features">
                {project.features.map((f) => (
                  <li key={f}>
                    <i className="fas fa-check-circle" aria-hidden="true" />{f}
                  </li>
                ))}
              </ul>

              <div className="proj-tech-row">
                {project.tech.map((t) => <TechBadge key={t} label={t} />)}
              </div>

              <div className="proj-card-actions">
                <ProjectLinks liveUrl={project.liveUrl} githubUrl={project.githubUrl} />
                <button className="proj-details-btn"
                  onClick={(e) => { e.stopPropagation(); onOpen(project); }}
                  aria-label={`View full details for ${project.title}`}>
                  <i className="fas fa-arrow-right" aria-hidden="true" /> Details
                </button>
              </div>
            </div>

            <div className="proj-featured-visual" aria-hidden="true">
              <div className="proj-featured-diagram">
                {['Document Upload','Text Chunking','Vector Embedding','Qdrant Store','RAG Retrieval','LLM Answer'].map((step, i) => (
                  <div key={step} className="proj-diagram-node" style={{ animationDelay: `${i * 0.15}s` }}>
                    <span className="proj-diagram-index">{String(i + 1).padStart(2, '0')}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>
      </Tilt>
    </Reveal>
  );
}

/* ── Regular card ──────────────────────────────────────────── */
function ProjectCard({ project, delay, onOpen }) {
  return (
    <Reveal delay={delay * 0.06}>
      <Tilt max={7}>
        <article
          className="proj-card proj-regular proj-clickable"
          style={{ '--card-accent': project.accentColor }}
          onClick={() => onOpen(project)}
          role="button" tabIndex={0}
          aria-label={`View details for ${project.title}`}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(project); } }}
        >
          <div className="proj-card-header">
            <div className="proj-folder-icon">
              <i className="fas fa-folder-open" aria-hidden="true" />
            </div>
            <ProjectLinks liveUrl={project.liveUrl} githubUrl={project.githubUrl} />
          </div>

          <h3 className="proj-card-title">{project.title}</h3>
          <p className="proj-card-desc">{project.description}</p>

          <div className="proj-tech-row">
            {project.tech.slice(0, 4).map((t) => <TechBadge key={t} label={t} />)}
            {project.tech.length > 4 && (
              <span className="proj-tech-more">+{project.tech.length - 4}</span>
            )}
          </div>

          <div className="proj-card-footer">
            <span className="proj-details-hint">
              <i className="fas fa-arrow-right" aria-hidden="true" /> View Details
            </span>
          </div>
        </article>
      </Tilt>
    </Reveal>
  );
}

/* ── Section ───────────────────────────────────────────────── */
export default function Projects() {
  const [selected, setSelected] = useState(null);
  const handleOpen  = useCallback((p) => setSelected(p), []);
  const handleClose = useCallback(() => setSelected(null), []);

  const featured = projects.find((p) => p.featured);
  const regular  = projects.filter((p) => !p.featured);

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-header-centered">
          <Reveal>
            <p className="section-eyebrow">
              <span className="section-eyebrow-line" />Project
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title">
              <span className="text-gradient">Projects</span> I build
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="section-subtitle">
             Every project starts with an idea. Here's a look at what I've been building and the problems I've been solving.
            </p>
          </Reveal>
        </div>

        <div className="proj-bento">
          {featured && <FeaturedCard project={featured} onOpen={handleOpen} />}
          <div className="proj-grid">
            {regular.map((project, i) => (
              <ProjectCard key={project.id} project={project} delay={(i % 4) + 1} onOpen={handleOpen} />
            ))}
          </div>
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={handleClose} />}
    </section>
  );
}
