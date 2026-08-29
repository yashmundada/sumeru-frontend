import React, { useState } from 'react';
import useReveal from '../useReveal.js';
import RippleButton from './RippleButton.jsx';
import { submitEnquiry } from '../api.js';

const EMPTY_FORM = { name: '', email: '', phone: '', message: '' };

export default function ContactSection() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState('');

  const introRef = useReveal();
  const cardsRef = useReveal();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    try {
      await submitEnquiry(form);
      setStatus('sent');
      setForm(EMPTY_FORM);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div className="reveal" ref={introRef}>
          <span className="eyebrow" style={{ color: 'var(--mint)' }}>
            Get in touch
          </span>
          <h2>
            Want to stock Sumeru,
            <br />
            or place an order?
          </h2>
          <p>
            Reach out by phone or email, or send an enquiry below and we&apos;ll get back to you
            about pricing, bulk orders, and delivery for the Sumeru 200ml bottle.
          </p>

          <div className="contact-cards" style={{ marginTop: 30 }}>
            <a className="contact-card" href="tel:+919766168111">
              <div className="icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.86.34 1.7.66 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.58-1.23a2 2 0 0 1 2.11-.45c.8.32 1.64.54 2.5.66A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <b>+91 97661 68111</b>
                <span>Call or WhatsApp</span>
              </div>
            </a>
            <a className="contact-card" href="mailto:sumerubpl@gmail.com">
              <div className="icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 6l-10 7L2 6" />
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                </svg>
              </div>
              <div>
                <b>sumerubpl@gmail.com</b>
                <span>Email us anytime</span>
              </div>
            </a>
          </div>
        </div>

        <div className="reveal" ref={cardsRef}>
          <form className="enquiry-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" />
            </div>
            <div className="form-row">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
            </div>
            <div className="form-row">
              <label htmlFor="phone">Phone (optional)</label>
              <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="Your phone number" />
            </div>
            <div className="form-row">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required rows={4} value={form.message} onChange={handleChange} placeholder="Tell us what you need — quantity, delivery location, etc." />
            </div>

            <RippleButton type="submit" className="submit-btn" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
            </RippleButton>

            {status === 'sent' && <p className="form-note success">Thanks! We&apos;ll get back to you shortly.</p>}
            {status === 'error' && <p className="form-note error">{errorMsg}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
