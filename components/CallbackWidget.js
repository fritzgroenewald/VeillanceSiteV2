'use client';
import { useEffect, useRef, useState } from 'react';

export default function CallbackWidget() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('veillance:open-callback', onOpen);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('veillance:open-callback', onOpen);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  async function submit(e) {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch('/api/lead', { method: 'POST', body: new FormData(formRef.current) });
      const data = await res.json();
      if (data && data.success) {
        (window.dataLayer = window.dataLayer || []).push({ event: 'lead_submitted', lead_type: 'callback' });
        setDone(true);
        setTimeout(() => { setDone(false); setOpen(false); if (formRef.current) formRef.current.reset(); }, 2600);
      } else {
        alert((data && data.message) || 'Something went wrong. Please call 620-874-8375.');
      }
    } catch {
      alert('Something went wrong. Please call 620-874-8375.');
    }
    setSending(false);
  }

  return (
    <>
      <button className="cb-fab" type="button" aria-label="Request a callback" onClick={() => setOpen(true)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z" />
        </svg>
        <span>Request a Callback</span>
      </button>

      <div
        className={'cb-overlay' + (open ? ' on' : '')}
        aria-hidden={open ? 'false' : 'true'}
        onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
      >
        <div className="cb-modal" role="dialog" aria-modal="true">
          <button className="cb-close" type="button" aria-label="Close" onClick={() => setOpen(false)}>&times;</button>
          <h3>Request a Callback</h3>
          <p className="cb-sub">Leave your number and we&apos;ll call you back &mdash; usually the same day.</p>

          {done ? (
            <div className="cb-success" style={{ display: 'block' }}>&#10003; Thanks &mdash; we&apos;ll call you back shortly.</div>
          ) : (
            <form ref={formRef} onSubmit={submit}>
              <input type="hidden" name="form_type" value="callback" />
              <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
              <div className="cb-field"><label>Name <span>*</span></label><input type="text" name="name" required placeholder="Your full name" /></div>
              <div className="cb-field"><label>Phone <span>*</span></label><input type="tel" name="phone" required placeholder="620-000-0000" /></div>
              <div className="cb-field"><label>Email <span className="opt">(optional)</span></label><input type="email" name="email" placeholder="you@email.com" /></div>
              <div className="cb-field"><label>Reason for callback <span>*</span></label><textarea name="reason" required placeholder="What can we help you with?"></textarea></div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={sending}>{sending ? 'Sending…' : 'Request Callback'}</button>
              <p className="cb-privacy">Your details are used only to return your call. We never sell or share your information, and we don&apos;t use it for marketing, unsolicited proposals, or telemarketing.</p>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
