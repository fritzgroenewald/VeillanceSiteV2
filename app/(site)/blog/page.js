import Link from 'next/link';
import CallbackButton from '@/components/CallbackButton';

export const metadata = { title: 'Blog' };

const B = '/assets/img/services/';
const POSTS = [
  { slug: 'wireless-links', img: 'networking-link.jpg', cat: 'Wireless Links', title: 'Run your whole operation from the office — miles from the bins', excerpt: 'Point-to-point wireless links put cameras, automation, and internet at every site, so you can watch and control bins miles away from one screen.' },
  { slug: 'how-many-cameras', img: 'cam2.jpg', cat: 'Cameras', title: 'How many security cameras do I actually need?', excerpt: 'A simple, room-by-room way to figure out the right number of cameras for your home or business — without overspending.' },
  { slug: 'wired-vs-wireless', img: 'cam1.jpg', cat: 'Cameras', title: 'Wired vs. wireless security cameras: which is right for you?', excerpt: 'Wireless is easy. Wired is rock-solid. Here’s how to choose — and why "wireless" still usually needs a wire.' },
  { slug: 'monitored-vs-diy', img: 'alarm1.jpg', cat: 'Alarms', title: 'Why a no-monthly-fee alarm beats a DIY box kit', excerpt: 'You don’t have to choose between a pricey contract and a flimsy DIY kit. Here’s the third option most people don’t know about.' },
];

export default function BlogPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link><span>/</span>Blog</div>
          <h1>Watchful advice.</h1>
          <p>Straight answers to the questions we hear most — so you can make a smart call on security for your home or business.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="post-grid">
            {POSTS.map((p) => (
              <Link className="post-card" href={`/blog/${p.slug}`} key={p.slug}>
                <div className="post-thumb" style={{ backgroundImage: `url('${B}${p.img}')` }}></div>
                <div className="post-body">
                  <div className="post-cat">{p.cat}</div>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="read">Read more →</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="gallery-note">More guides coming soon. Have a question you&apos;d like answered? <Link href="/contact">Ask us</Link> — it might become the next post.</p>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Ready to talk about your project?</h2>
          <p>Free quote, no pressure — for your home or business.</p>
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
