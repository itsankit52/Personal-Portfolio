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

/**
 * Send a contact message.
 * Uses window.emailjs (CDN) when configured, otherwise opens mailto.
 *
 * @param {{ name: string, email: string, subject: string, message: string }} params
 * @returns {Promise}
 */
export async function sendContactEmail(params) {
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
