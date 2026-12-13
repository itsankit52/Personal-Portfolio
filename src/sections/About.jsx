import Reveal from "../components/Reveal";
import Tilt from "../components/Tilt";
import "./About.css";

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-grid">
          {/* Left — text content */}
          <div className="about-content">
            <Reveal>
              <p className="section-eyebrow">
                <span className="section-eyebrow-line" />
                About Me
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title">
                Crafting solutions at the intersection of{" "}
                <span className="text-gradient">code &amp; intelligence</span>
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="about-text">
                <p>
                  I&rsquo;m a Full Stack Developer{" "}
                  <strong className="about-highlight">
                    building web applications and AI-powered products that solve
                    real problems.
                  </strong>
                </p>
                <p>
                  My work spans both ends of the stack — React and TypeScript on
                  the frontend, Node.js and Express on the backend, and
                  PostgreSQL or MongoDB depending on what the data model calls
                  for. I care about writing clean, maintainable code and building
                  interfaces that feel natural to use.
                </p>
                <p>
                  I have a solid foundation in Data Structures and Algorithms,
                  which helps me think through problems carefully before writing
                  a single line of code.
                </p>
                <p>
                  Lately I&rsquo;ve been going deep on AI application
                  development — working with LLMs, RAG pipelines, embeddings,
                  and vector databases like Qdrant. DocuMind, my multi-tenant
                  document Q&amp;A platform, came out of that exploration and
                  taught me a lot about building production-grade AI features
                  responsibly.
                </p>
              </div>
            </Reveal>

            {/* Quick facts */}
            <Reveal delay={0.24}>
              <div className="about-facts">
                <div className="about-fact">
                  <i className="fas fa-graduation-cap" aria-hidden="true" />
                  <div>
                    <span className="fact-label">Education</span>
                    <span className="fact-value">B.Tech CSE, VVIT Purnea</span>
                  </div>
                </div>
                <div className="about-fact">
                  <i className="fas fa-map-marker-alt" aria-hidden="true" />
                  <div>
                    <span className="fact-label">Location</span>
                    <span className="fact-value">Purnea, Bihar, India</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right — 3D tilt visual card */}
          <div className="about-visual-col">
            <Reveal delay={0.2}>
              <Tilt max={9}>
                <div className="about-card">
                  {/* Profile image */}
                  <div className="about-img-wrapper">
                    <img
                      src="/profile-280.webp"
                      srcSet="/profile-140.webp 140w, /profile-280.webp 280w, /profile-420.webp 420w"
                      sizes="140px"
                      width="140"
                      height="140"
                      alt="Ankit Thakur — Full Stack Developer"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* Status badge */}
                  <div className="about-status">
                    <span className="about-status-dot" aria-hidden="true" />
                    <span>Open to Work & Collaborate</span>
                  </div>

                  {/* Tech pills */}
                  <div className="about-pills">
                    {[
                      "React",
                      "Node.js",
                      "Express.js",
                      "AI/RAG",
                      "MongoDB",
                      "PostgreSQL",
                    ].map((t) => (
                      <span key={t} className="about-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Tilt>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
