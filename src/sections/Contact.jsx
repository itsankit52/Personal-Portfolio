import { useRef, useState } from 'react';
import { contactInfo, contactSocials, meta } from '../data/portfolioData';
import { sendContactEmail, isEmailjsConfigured, loadEmailjs } from '../lib/emailjs';
import Reveal from '../components/Reveal';
import './Contact.css';

export default function Contact() {
  const formRef  = useRef(null);
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    setStatus('sending');
    const params = {
      name:    form.name.value,
      email:   form.email.value,
      subject: form.subject.value,
      message: form.message.value,
    };
    try {
      await sendContactEmail(params);
      setStatus('sent');
      setTimeout(() => { setStatus('idle'); form.reset(); }, 3500);
    } catch {
      setStatus('failed');
      setTimeout(() => setStatus('idle'), 3500);
    }
  };

  const btn = {
    idle:    { text: 'Send Message',   icon: 'fa-paper-plane',     cls: 'btn-primary' },
    sending: { text: 'Sending…',       icon: 'fa-spinner fa-spin', cls: 'btn-ghost'   },
    sent:    { text: 'Message Sent!',  icon: 'fa-check-circle',    cls: 'btn-sent'    },
    failed:  { text: 'Failed — Retry', icon: 'fa-times-circle',    cls: 'btn-failed'  },
  }[status];

  return (
    <section className="section contact-section" id="contact">
      <div className="container">

        {/* Section heading */}
        <div className="section-header-centered">
          <Reveal>
            <p className="section-eyebrow">
              <span className="section-eyebrow-line" />Get in Touch
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title">
              Let's Build Something <span className="text-gradient">Intelligent.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="section-subtitle">
              Have a project in mind or want to discuss opportunities? I'd love to hear from you.
            </p>
          </Reveal>
        </div>

        <div className="contact-grid">

          {/* Left — contact info */}
          <Reveal>
            <div className="contact-info-col">
              {contactInfo.map((item) =>
                item.href ? (
                  <a key={item.label} href={item.href} className="contact-info-card"
                    target={item.href.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer">
                    <div className="contact-info-icon"><i className={item.icon} aria-hidden="true" /></div>
                    <div>
                      <span className="contact-info-label">{item.label}</span>
                      <span className="contact-info-value">{item.value}</span>
                    </div>
                    <i className="fas fa-arrow-right contact-info-arrow" aria-hidden="true" />
                  </a>
                ) : (
                  <div key={item.label} className="contact-info-card">
                    <div className="contact-info-icon"><i className={item.icon} aria-hidden="true" /></div>
                    <div>
                      <span className="contact-info-label">{item.label}</span>
                      <span className="contact-info-value">{item.value}</span>
                    </div>
                  </div>
                )
              )}

              <div className="contact-socials">
                {contactSocials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="contact-social-icon" aria-label={s.label}>
                    <i className={s.icon} aria-hidden="true" />
                  </a>
                ))}
              </div>

              <a href={meta.resume} target="_blank" rel="noopener noreferrer"
                className="btn btn-outline contact-resume-btn">
                <i className="fas fa-file-alt" aria-hidden="true" />
                Download Resume
              </a>

              {!isEmailjsConfigured && (
                <p className="contact-hint">
                  <i className="fas fa-info-circle" aria-hidden="true" />
                  Messages open your email app. Add EmailJS keys in{' '}
                  <code>src/lib/emailjs.js</code> for direct delivery.
                </p>
              )}
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal delay={0.16}>
            <form className="contact-form" ref={formRef} onSubmit={handleSubmit}
              onFocus={isEmailjsConfigured ? loadEmailjs : undefined}
              noValidate aria-label="Contact form">
              <div className="cf-group">
                <input id="cf-name" name="name" type="text" required placeholder=" " autoComplete="name" />
                <label htmlFor="cf-name">Your Name</label>
                <div className="cf-line" aria-hidden="true" />
              </div>
              <div className="cf-group">
                <input id="cf-email" name="email" type="email" required placeholder=" " autoComplete="email" />
                <label htmlFor="cf-email">Email Address</label>
                <div className="cf-line" aria-hidden="true" />
              </div>
              <div className="cf-group">
                <input id="cf-subject" name="subject" type="text" placeholder=" " />
                <label htmlFor="cf-subject">Subject</label>
                <div className="cf-line" aria-hidden="true" />
              </div>
              <div className="cf-group">
                <textarea id="cf-message" name="message" rows="5" required placeholder=" " />
                <label htmlFor="cf-message">Your Message</label>
                <div className="cf-line" aria-hidden="true" />
              </div>
              <button type="submit"
                className={`btn btn-lg contact-submit ${btn.cls}`}
                disabled={status === 'sending'}>
                <i className={`fas ${btn.icon}`} aria-hidden="true" />
                {btn.text}
              </button>
            </form>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
