import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-logo">
            <img src="/assets/img/logo-white.png" alt="Veillance Security & Electronics" />
            <p>Watchful security and electronics for the homes and businesses of Garden City and southwest Kansas.</p>
          </div>
          <div><h4>Services</h4><ul>
            <li><Link href="/ajax">Ajax Systems</Link></li>
            <li><Link href="/services#cameras">Security Cameras</Link></li>
            <li><Link href="/services#alarms">Alarm Systems</Link></li>
            <li><Link href="/services#automation">Smart Automation</Link></li>
            <li><Link href="/services#access">Access Control</Link></li>
          </ul></div>
          <div><h4>Company</h4><ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/portfolio">Portfolio</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/quote">Get a Quote</Link></li>
          </ul></div>
          <div className="footer-contact"><h4>Get in touch</h4>
            <p>410 N 6th St, Unit 235<br />Garden City, KS 67846-9998</p>
            <p><a href="tel:+16208748375">620-874-8375</a></p>
            <p><a href="mailto:office@veillancesecurity.com">office@veillancesecurity.com</a></p>
            <p>Mon&ndash;Fri 8am&ndash;6pm &middot; Sat by appointment</p>
          </div>
        </div>
        <div className="footer-bottom">
          <div>&copy; 2026 Veillance Security &amp; Electronics LLC. All rights reserved.</div>
          <div>Serving Garden City &middot; Finney County &middot; Southwest Kansas</div>
        </div>
      </div>
    </footer>
  );
}
