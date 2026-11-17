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
                  Computer Science student{" "}
                  <strong className="about-highlight">
                    building modern web applications and exploring new
                    technologies.
                  </strong>
                </p>
                <p>
                  I work with technologies like JavaScript, React.js, Node.js,
                  Express.js, MongoDB, and PostgreSQL to build full-stack
                  applications. Working on both frontend and backend
                  development, Writing clean code and creating smooth user
                  experiences.
                </p>
                <p>
                  I have good foundation in Data Structures and Algorithms and
                  solving problems that challenge my thinking.
                </p>
                <p>
                  Currently, I'm exploring AI-powered application development,
                  learning about LLMs, RAG, embeddings, and vector databases.
                  I'm also working on projects like DocuMind, where I'm bringing
                  together full-stack development and AI to build practical
                  solutions.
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
                      alt="Ankit Thakur — profile"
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
