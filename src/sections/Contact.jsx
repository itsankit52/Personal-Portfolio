import { useRef, useState } from 'react';
import { contactInfo, contactSocials, meta } from '../data/portfolioData';
import './Contact.css';

export default function Contact() {
  const formRef  = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      if (typeof window.emailjs !== 'undefined') {
        await window.emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current);
      }
      setStatus('sent');
      setTimeout(() => { setStatus('idle'); formRef.current?.reset(); }, 3500);
    } catch {
      setStatus('failed');
      setTimeout(() => setStatus('idle'), 3500);
    }
  };

  const btn = {
    idle:    { text: 'Send Message',  icon: 'fa-paper-plane', cls: 'btn-primary' },
    sending: { text: 'Sending…',      icon: 'fa-spinner fa-spin', cls: 'btn-ghost' },
    sent:    { text: 'Message Sent!', icon: 'fa-check-circle', cls: 'btn-sent' },
    failed:  { text: 'Failed — Retry',icon: 'fa-times-circle', cls: 'btn-failed' },
  }[status];

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="section-header-centered">
          <p className="section-eyebrow reveal">
            <span className="section-eyebrow-line" />Get in Touch
          </p>
          <h2 className="section-title reveal reveal-delay-1">
            Let's Build Something <span className="text-gradient">Intelligent.</span>
          </h2>
          <p className="section-subtitle reveal reveal-delay-2">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left — contact info */}
          <div className="contact-info-col reveal">
            {/* Info cards */}
            {contactInfo.map((item) => (
              item.href
                ? <a key={item.label} href={item.href} className="contact-info-card" target={item.href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer">
                    <div className="contact-info-icon"><i className={item.icon} aria-hidden="true" /></div>
                    <div><span className="contact-info-label">{item.label}</span><span className="contact-info-value">{item.value}</span></div>
                    <i className="fas fa-arrow-right contact-info-arrow" aria-hidden="true" />
                  </a>
                : <div key={item.label} className="contact-info-card">
                    <div className="contact-info-icon"><i className={item.icon} aria-hidden="true" /></div>
                    <div><span className="contact-info-label">{item.label}</span><span className="contact-info-value">{item.value}</span></div>
                  </div>
            ))}

            {/* Social icons */}
            <div className="contact-socials">
              {contactSocials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="contact-social-icon" aria-label={s.label}>
                  <i className={s.icon} aria-hidden="true" />
                </a>
              ))}
            </div>

            {/* Resume button */}
            <a href={meta.resume} target="_blank" rel="noopener noreferrer" className="btn btn-outline contact-resume-btn">
              <i className="fas fa-file-alt" aria-hidden="true" />
              Download Resume
            </a>
          </div>

          {/* Right — form */}
          <form
            className="contact-form reveal reveal-delay-2"
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
          >
            <div className="cf-group">
              <input id="cf-name"    name="name"    type="text"  required placeholder=" " autoComplete="name" />
              <label htmlFor="cf-name">Your Name</label>
              <div className="cf-line" aria-hidden="true" />
            </div>
            <div className="cf-group">
              <input id="cf-email"   name="email"   type="email" required placeholder=" " autoComplete="email" />
              <label htmlFor="cf-email">Email Address</label>
              <div className="cf-line" aria-hidden="true" />
            </div>
            <div className="cf-group">
              <input id="cf-subject" name="subject" type="text"  placeholder=" " />
              <label htmlFor="cf-subject">Subject</label>
              <div className="cf-line" aria-hidden="true" />
            </div>
            <div className="cf-group">
              <textarea id="cf-message" name="message" rows="5" required placeholder=" " />
              <label htmlFor="cf-message">Your Message</label>
              <div className="cf-line" aria-hidden="true" />
            </div>

            <button
              type="submit"
              className={`btn btn-lg contact-submit ${btn.cls}`}
              disabled={status === 'sending'}
            >
              <i className={`fas ${btn.icon}`} aria-hidden="true" />
              {btn.text}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
