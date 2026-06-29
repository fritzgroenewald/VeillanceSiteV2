import './store.css';
import Link from 'next/link';

export const metadata = { title: 'Buy Ajax — Coming Soon', robots: { index: false } };

export default function AjaxStorePage() {
  return (
    <div className="store">
      <div className="box">
        <Link href="/" className="logo"><img src="/assets/img/logo-white.png" alt="Veillance Security & Electronics" /></Link>
        <div className="tag">Online store</div>
        <h1>Buy Ajax online — coming soon.</h1>
        <p>We&apos;re building a place to buy Ajax security, automation, and cameras right here on our site. It&apos;s not live just yet. In the meantime, we&apos;ll get you exactly what you need — just reach out.</p>
        <div className="actions">
          <Link href="/quote" className="btn btn-green">Get a Free Quote</Link>
          <a href="tel:+16208748375" className="btn btn-ghost">Call 620-874-8375</a>
          <Link href="/ajax" className="btn btn-ghost">Back to Ajax</Link>
        </div>
        <div className="foot">© 2026 Veillance Security &amp; Electronics LLC · <Link href="/">Return to website</Link></div>
      </div>
    </div>
  );
}
