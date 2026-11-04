import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './ProjectModal.css';

/* ── Small helpers ─────────────────────────────────────────── */
function TechBadge({ label }) {
  return <span className="pm-tech-badge">{label}</span>;
}

function SectionBlock({ icon, title, children }) {
  return (
    <div className="pm-block">
      <h4 className="pm-block-title">
        <i className={`${icon} pm-block-icon`} aria-hidden="true" />
        {title}
      </h4>
      {children}
    </div>
  );
}

/* ── Modal ─────────────────────────────────────────────────── */
export default function ProjectModal({ project, onClose }) {
  const modalRef    = useRef(null);
  const closeBtnRef = useRef(null);

  /* Lock body scroll */
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  /* Focus the close button on open */
  useEffect(() => {
    closeBtnRef.current?.focus();
  }, []);

  /* Escape key */
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  /* Focus trap */
  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;
    const focusable = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    const trap = (e) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last?.focus(); }
      } else {
        if (document.activeElement === last)  { e.preventDefault(); first?.focus(); }
      }
    };
    modal.addEventListener('keydown', trap);
    return () => modal.removeEventListener('keydown', trap);
  }, []);

  const { details, accentColor } = project;
  const accent = accentColor || 'var(--cyan)';

  return createPortal(
    /* Backdrop */
    <div
      className="pm-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — project details`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Panel */}
      <div className="pm-panel" ref={modalRef} style={{ '--modal-accent': accent }}>

        {/* ── Header bar ── */}
        <div className="pm-header">
          <div className="pm-header-left">
            <span className="pm-category">{project.category}</span>
            <h2 className="pm-title">{project.title}</h2>
            {project.subtitle && <p className="pm-subtitle">{project.subtitle}</p>}
          </div>
          <button
            ref={closeBtnRef}
            className="pm-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <i className="fas fa-times" aria-hidden="true" />
          </button>
        </div>

        {/* ── Scrollable body ── */}
        <div className="pm-body">

          {/* Overview */}
          {details?.overview && (
            <SectionBlock icon="fas fa-info-circle" title="Overview">
              <p className="pm-prose">{details.overview}</p>
            </SectionBlock>
          )}

          {/* Role */}
          {details?.role && (
            <SectionBlock icon="fas fa-user-circle" title="My Role">
              <p className="pm-prose">{details.role}</p>
            </SectionBlock>
          )}

          {/* Features */}
          {details?.features?.length > 0 && (
            <SectionBlock icon="fas fa-list-check" title="Key Features">
              <ul className="pm-feature-list">
                {details.features.map((f) => (
                  <li key={f}>
                    <i className="fas fa-check-circle" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </SectionBlock>
          )}

          {/* Architecture */}
          {details?.architecture && (
            <SectionBlock icon="fas fa-diagram-project" title="Architecture">
              <p className="pm-prose">{details.architecture}</p>
            </SectionBlock>
          )}

          {/* Challenges */}
          {details?.challenges && (
            <SectionBlock icon="fas fa-triangle-exclamation" title="Challenges">
              <p className="pm-prose">{details.challenges}</p>
            </SectionBlock>
          )}

          {/* Tech stack */}
          <SectionBlock icon="fas fa-microchip" title="Tech Stack">
            <div className="pm-tech-row">
              {project.tech.map((t) => <TechBadge key={t} label={t} />)}
            </div>
          </SectionBlock>

          {/* Links */}
          {(project.liveUrl || project.githubUrl) && (
            <SectionBlock icon="fas fa-arrow-up-right-from-square" title="Links">
              <div className="pm-links">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pm-link pm-link-primary"
                    aria-label={`View ${project.title} live demo`}
                  >
                    <i className="fas fa-external-link-alt" aria-hidden="true" />
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pm-link pm-link-secondary"
                    aria-label={`View ${project.title} source on GitHub`}
                  >
                    <i className="fab fa-github" aria-hidden="true" />
                    Source Code
                  </a>
                )}
              </div>
            </SectionBlock>
          )}

        </div>

        {/* ── Footer bar ── */}
        <div className="pm-footer">
          <button className="pm-close-btn" onClick={onClose}>
            <i className="fas fa-arrow-left" aria-hidden="true" />
            Back to Projects
          </button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pm-cta"
              aria-label={`Open ${project.title} live demo`}
            >
              <i className="fas fa-external-link-alt" aria-hidden="true" />
              View Live
            </a>
          )}
        </div>

      </div>
    </div>,
    document.body
  );
}
