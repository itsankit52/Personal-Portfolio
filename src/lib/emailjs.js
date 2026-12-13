/**
 * emailjs.js — contact form helper.
 *
 * Uses the EmailJS browser CDN (loaded in index.html) when credentials are
 * configured, otherwise falls back to a prefilled `mailto:` link so the
 * contact form always works for visitors — even with zero setup.
 *
 * To enable real email delivery:
 *   1. Sign up at https://emailjs.com
 *   2. Create a Service and Template
 *   3. Paste your three IDs below
 */

import { meta } from '../data/portfolioData';

export const emailjsConfig = {
  serviceId:  'service_w6ov5a8',   // e.g. 'service_abc123'
  templateId: 'template_mz8n699',   // e.g. 'template_xyz789'
  publicKey:  'gSUBxDEklSI2reSj_',   // Account → API Keys → Public Key
};

export const isEmailjsConfigured = Boolean(
  emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey
);

const EMAILJS_CDN = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
let emailjsPromise = null;

/* Trusted Types: the CSP enforces `require-trusted-types-for 'script'`, so a
   plain string can't be assigned to script.src. This policy permits exactly
   the pinned EmailJS URL and nothing else. Browsers without Trusted Types
   (or without the CSP) get the plain string. */
let ttPolicy = null;
function trustedEmailjsUrl() {
  if (!window.trustedTypes?.createPolicy) return EMAILJS_CDN;
  ttPolicy ??= window.trustedTypes.createPolicy('emailjs-loader', {
    createScriptURL: (url) => {
      if (url !== EMAILJS_CDN) throw new TypeError(`Blocked script URL: ${url}`);
      return url;
    },
  });
  return ttPolicy.createScriptURL(EMAILJS_CDN);
}

/**
 * Load the EmailJS SDK on demand (first form interaction) instead of
 * render-blocking it in index.html. Resolves to window.emailjs or null.
 */
export function loadEmailjs() {
  if (typeof window.emailjs !== 'undefined') return Promise.resolve(window.emailjs);
  if (!emailjsPromise) {
    emailjsPromise = new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = trustedEmailjsUrl();
      s.async = true;
      s.onload  = () => resolve(window.emailjs ?? null);
      s.onerror = () => { emailjsPromise = null; s.remove(); resolve(null); };
      document.head.appendChild(s);
    });
  }
  return emailjsPromise;
}

/**
 * Send a contact message.
 * Uses window.emailjs (CDN) when configured, otherwise opens mailto.
 *
 * @param {{ name: string, email: string, subject: string, message: string }} params
 * @returns {Promise}
 */
export async function sendContactEmail(params) {
  if (isEmailjsConfigured) await loadEmailjs();
  if (isEmailjsConfigured && typeof window.emailjs !== 'undefined') {
    // Initialize on first use
    window.emailjs.init({ publicKey: emailjsConfig.publicKey });
    return window.emailjs.send(
      emailjsConfig.serviceId,
      emailjsConfig.templateId,
      { ...params, to_email: meta.email }
    );
  }

  // Mailto fallback — always functional
  const body =
    `Name: ${params.name}\n` +
    `Email: ${params.email}\n` +
    (params.subject ? `Subject: ${params.subject}\n` : '') +
    `\n${params.message}`;

  const href =
    `mailto:${meta.email}` +
    `?subject=${encodeURIComponent(params.subject || 'Portfolio Contact')}` +
    `&body=${encodeURIComponent(body)}`;

  window.location.href = href;
  return new Promise((resolve) => setTimeout(resolve, 400));
}
