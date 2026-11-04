import './About.css';

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-grid">
          {/* Left — text content */}
          <div className="about-content">
            <p className="section-eyebrow reveal">
              <span className="section-eyebrow-line" />
              About Me
            </p>
            <h2 className="section-title reveal reveal-delay-1">
              Crafting solutions at the intersection of{' '}
              <span className="text-gradient">code & intelligence</span>
            </h2>

            <div className="about-text reveal reveal-delay-2">
              <p>
                Computer Science student at{' '}
                <strong className="about-highlight">Vidya Vihar Institute of Technology, Purnea</strong>,
                passionate about crafting efficient and scalable web solutions.
              </p>
              <p>
                I specialise in the MERN stack and enjoy building full-stack applications that
                solve real problems. With a strong foundation in Data Structures and Algorithms,
                I approach challenges with both analytical thinking and creative problem-solving.
              </p>
              <p>
                Currently exploring the intersection of web development and AI — building RAG pipelines,
                integrating LLMs, and creating applications that go beyond traditional CRUD.
              </p>
            </div>

            {/* Quick facts */}
            <div className="about-facts reveal reveal-delay-3">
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
              <div className="about-fact">
                <i className="fas fa-briefcase" aria-hidden="true" />
                <div>
                  <span className="fact-label">Focus</span>
                  <span className="fact-value">Full Stack &amp; AI Engineering</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right — visual card */}
          <div className="about-visual-col reveal reveal-delay-2">
            <div className="about-card">
              {/* Profile image */}
              <div className="about-img-wrapper">
                <img src="/Logo_AT.png" alt="Ankit Thakur — profile" loading="lazy" />
              </div>

              {/* Status badge */}
              <div className="about-status">
                <span className="about-status-dot" aria-hidden="true" />
                <span>Open to opportunities</span>
              </div>

              {/* Tech pills */}
              <div className="about-pills">
                {['React', 'Node.js', 'AI/RAG', 'MongoDB', 'PostgreSQL'].map((t) => (
                  <span key={t} className="about-pill">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
