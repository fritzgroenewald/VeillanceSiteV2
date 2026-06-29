import Link from 'next/link';
import CallbackButton from '@/components/CallbackButton';

export const metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link><span>/</span>Contact</div>
          <h1>Get in touch.</h1>
          <p>Questions, quotes, or service — reach us however suits you. We&apos;re local, and we answer.</p>
        </div>
      </section>

      <section className="callme-section">
        <div className="container">
          <div className="callme-grid">
            <div className="callme-photo">
              <img src="/assets/img/services/call-me.jpg" alt="Friendly Veillance team member making the call-me gesture — give us a call" />
            </div>
            <div className="callme-panel">
              <h2>Give us a call — or we&apos;ll call you.</h2>
              <p>We&apos;re local and we actually pick up. Got a question, want a quote, or need service? Reach out and a real person gets back to you fast.</p>
              <div className="callme-actions">
                <CallbackButton className="btn btn-primary" />
                <a href="tel:+16208748375" className="btn btn-ghost">Call 620-874-8375</a>
              </div>
              <p className="callme-waiver">Your information is used only to return your call about your request. We never sell or share it, and we never use it for marketing, telemarketing, or unsolicited proposals.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-row">
                <div className="ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg></div>
                <div><b>Phone</b><a href="tel:+16208748375">620-874-8375</a></div>
              </div>
              <div className="contact-row">
                <div className="ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></svg></div>
                <div><b>Email</b><a href="mailto:office@veillancesecurity.com">office@veillancesecurity.com</a></div>
              </div>
              <div className="contact-row">
                <div className="ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg></div>
                <div><b>Mailing address</b><span>410 N 6th St, Unit 235<br />Garden City, KS 67846-9998</span></div>
              </div>
              <div className="contact-row">
                <div className="ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg></div>
                <div><b>Hours</b><span>Mon–Fri 8am–6pm Central<br />Saturday by appointment · Closed Sunday</span></div>
              </div>
              <div className="contact-row">
                <div className="ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 11l18-5v12L3 14v-3z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></svg></div>
                <div><b>Service area</b><span>Garden City, Finney County, and southwest Kansas</span></div>
              </div>
              <div style={{ marginTop: '24px' }}>
                <Link href="/quote" className="btn btn-primary" style={{ width: '100%' }}>Request a Free Quote</Link>
              </div>
            </div>
            <div className="map-embed">
              <iframe title="Veillance service area — Garden City, KS" src="https://maps.google.com/maps?q=Garden%20City%2C%20Kansas&t=&z=12&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Prefer we come to you?</h2>
          <p>Book a free on-site walk-through. We&apos;ll assess your property and quote it clearly — on the spot.</p>
          <div className="cta-actions">
            <Link href="/quote" className="btn btn-primary">Get a Free Quote</Link>
            <CallbackButton className="btn btn-ghost" />
            <a href="tel:+16208748375" className="btn btn-ghost">Call 620-874-8375</a>
          </div>
        </div>
      </section>
    </>
  );
}
