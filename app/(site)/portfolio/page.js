import Link from 'next/link';
import CallbackButton from '@/components/CallbackButton';

export const metadata = { title: 'Portfolio' };

const B = '/assets/img/services/';
const ITEMS = [
  ['cam1.jpg', 'Security Cameras', 'Commercial camera install'],
  ['cam2.jpg', 'Security Cameras', 'Residential dome system'],
  ['alarm1.jpg', 'Alarm Systems', 'Ajax alarm install'],
  ['automation1.jpg', 'Smart Automation', 'Smart home control'],
  ['access1.jpg', 'Access Control', 'Gate & keypad entry'],
  ['networking-link.jpg', 'Wireless Links', 'Point-to-point farm link'],
  ['networking1.jpg', 'Networking', 'Business network build'],
  ['networking3.jpg', 'Networking', 'Router & NVR setup'],
  ['electronics1.jpg', 'Custom Electronics', 'Custom control build'],
  ['software1.jpg', 'App & Software', 'Security dashboard app'],
  ['webpage1.jpg', 'Website Design', 'Local business website'],
  ['cam4.jpg', 'Security Cameras', 'Night-vision driveway'],
];

export default function PortfolioPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link><span>/</span>Portfolio</div>
          <h1>Our work.</h1>
          <p>A look at the kind of systems we design and install. We&apos;re a new company building our local gallery — real project photos go up here as each install wraps.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="gallery">
            {ITEMS.map(([img, cat, title], i) => (
              <div className="gallery-item" key={i} style={{ backgroundImage: `url('${B}${img}')` }}>
                <div className="g-label"><div className="g-cat">{cat}</div><div className="g-title">{title}</div></div>
              </div>
            ))}
          </div>
          <p className="gallery-note">A look at the range of work we do across southwest Kansas. We swap in real project photos here as jobs complete — starting with our Radiant Power Solutions install.</p>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Want your project in here next?</h2>
          <p>Let&apos;s design a system worth showing off. Free quote for your home or business.</p>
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
