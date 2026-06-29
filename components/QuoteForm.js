'use client';
import { useRef, useState } from 'react';

const INTERESTS = [
  ['interest_cameras', 'Security Cameras'],
  ['interest_alarms', 'Alarm Systems (Ajax)'],
  ['interest_automation', 'Smart Automation'],
  ['interest_access', 'Access Control'],
  ['interest_networking', 'Networking & Wireless Links'],
  ['interest_electronics', 'Custom Electronics'],
  ['interest_software', 'App / Software'],
  ['interest_website', 'Website Design'],
];

export default function QuoteForm() {
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const formRef = useRef(null);

  async function submit(e) {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch('/api/lead', { method: 'POST', body: new FormData(formRef.current) });
      const data = await res.json();
      if (data && data.success) { (window.dataLayer = window.dataLayer || []).push({ event: 'lead_submitted', lead_type: 'quote' }); setDone(true); }
      else alert((data && data.message) || 'Something went wrong. Please call 620-874-8375.');
    } catch {
      alert('Something went wrong. Please call 620-874-8375.');
    }
    setSending(false);
  }

  if (done) {
    return (
      <div className="form-wrap">
        <div style={{ textAlign: 'center', padding: '30px 10px' }}>
          <div style={{ fontSize: '3rem', color: 'var(--chameleon)', lineHeight: 1 }}>✓</div>
          <h2 style={{ marginTop: '14px' }}>Thanks — we&apos;ve got it.</h2>
          <p style={{ color: 'var(--body-grey)' }}>Your request is on its way to our team. We&apos;ll be in touch shortly to set up your free quote. Need us sooner? Call <a href="tel:+16208748375">620-874-8375</a>.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="form-wrap">
      <form ref={formRef} onSubmit={submit}>
        <input type="hidden" name="form_type" value="quote" />
        <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

        <div className="form-row">
          <div className="field"><label>Name <span className="req">*</span></label><input type="text" name="name" required placeholder="Your full name" /></div>
          <div className="field"><label>Phone <span className="req">*</span></label><input type="tel" name="phone" required placeholder="620-000-0000" /></div>
        </div>

        <div className="form-row">
          <div className="field"><label>Email <span className="req">*</span></label><input type="email" name="email" required placeholder="you@email.com" /></div>
          <div className="field">
            <label>Project type <span className="req">*</span></label>
            <select name="project_type" required defaultValue="">
              <option value="" disabled>Choose one…</option>
              <option>Residential (home)</option>
              <option>Commercial (business)</option>
            </select>
          </div>
        </div>

        <div className="field full">
          <label>What are you interested in? <span className="req">*</span></label>
          <div className="checks">
            {INTERESTS.map(([name, label]) => (
              <label className="check" key={name}><input type="checkbox" name={name} value={label} /> {label}</label>
            ))}
          </div>
        </div>

        <div className="field full"><label>Site address</label><input type="text" name="site_address" placeholder="Where's the project? (street, city)" /></div>

        <div className="field full">
          <label>Budget range <span style={{ color: 'var(--body-grey)', fontWeight: 400 }}>(optional)</span></label>
          <select name="budget" defaultValue="">
            <option value="" disabled>Choose one…</option>
            <option>Not sure yet</option>
            <option>Under $1,000</option>
            <option>$1,000 – $3,000</option>
            <option>$3,000 – $7,000</option>
            <option>$7,000 – $15,000</option>
            <option>$15,000+</option>
          </select>
        </div>

        <div className="field full"><label>Tell us about your project <span className="req">*</span></label><textarea name="message" required placeholder="What are you trying to protect or automate? How many cameras or doors? Anything we should know?"></textarea></div>

        <div className="form-submit">
          <button type="submit" className="btn btn-primary" disabled={sending}>{sending ? 'Sending…' : 'Send My Request'}</button>
          <p className="form-note">No spam, ever. Your details go straight to our team and nowhere else.</p>
        </div>
      </form>
    </div>
  );
}
