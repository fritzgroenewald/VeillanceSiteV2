import Link from 'next/link';
import HeroCarousel from '@/components/HeroCarousel';
import CallbackButton from '@/components/CallbackButton';
import LocalBusinessSchema from '@/components/LocalBusinessSchema';

export default function HomePage() {
  return (
    <>
      <LocalBusinessSchema />
      <HeroCarousel />

      <div className="trust">
        <div className="container trust-row">
          <div className="trust-item"><span className="tick">✓</span> Free Quotes</div>
          <div className="trust-item"><span className="tick">✓</span> Installation Warranty</div>
          <div className="trust-item"><span className="tick">✓</span> 15+ Years Experience</div>
          <div className="trust-item"><span className="tick">✓</span> Local &amp; Responsive</div>
        </div>
      </div>

      <section>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">One team, every scale</span>
            <h2>Big jobs and the little guy — same standard.</h2>
            <p>Whether you&apos;re securing a commercial property or a family home, you get the same expertise and the same attention to detail.</p>
          </div>
          <div className="split">
            <div className="door door-biz">
              <span className="eyebrow">For Your Business</span>
              <h3>Built to scale and protect.</h3>
              <p>Multi-building camera systems, access control, and monitored alarms designed for your site — not pulled off a shelf. We plan for the cameras you need now and the ones you&apos;ll add later.</p>
              <Link href="/services" className="door-link">Explore commercial services →</Link>
            </div>
            <div className="door door-home">
              <span className="eyebrow">For Your Home</span>
              <h3>Watchful, and easy to live with.</h3>
              <p>Cameras, smart automation, and alarms that fit your house and your routine. No job too small — we&apos;ll wire four cameras with the same care we bring to forty.</p>
              <Link href="/services" className="door-link">Explore home services →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What we do</span>
            <h2>Security and electronics, end to end.</h2>
            <p>Design, installation, and service across every system that keeps your property watchful.</p>
          </div>
          <div className="tile-grid">
            <div className="tile">
              <div className="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 7l13-2v9L2 17V7z" /><circle cx="8.5" cy="11" r="2" /><path d="M15 8l6-2v8l-6-2" /></svg></div>
              <h3>Security Cameras</h3>
              <p>Residential and commercial IP/PoE systems. Reolink, Hikvision, and Dahua — specified to your site, with night vision and clear coverage where it counts.</p>
            </div>
            <div className="tile">
              <div className="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a7 7 0 0 0-7 7c0 5-2 6-2 6h18s-2-1-2-6a7 7 0 0 0-7-7z" /><path d="M10 20a2 2 0 0 0 4 0" /></svg></div>
              <h3>Alarm Systems</h3>
              <p>Intrusion detection, monitored panels, and sensors — including Ajax, with no forced monthly fees. Self-monitor from your phone, or add monitoring when you want it.</p>
            </div>
            <div className="tile">
              <div className="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M9 20v-6h6v6" /></svg></div>
              <h3>Smart Automation</h3>
              <p>Shelly and smart-home automation for homes and businesses — lighting, power, and devices that work together and respond to you.</p>
            </div>
            <div className="tile">
              <div className="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="10" r="2.2" /><path d="M9 16h6" /></svg></div>
              <h3>Access Control</h3>
              <p>Keypads, RFID, and gate motors. Control who comes and goes — and keep a record of it — for your business or your property.</p>
            </div>
            <div className="tile">
              <div className="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="7" y="7" width="10" height="10" rx="1.5" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></svg></div>
              <h3>Custom Electronics</h3>
              <p>Custom electronics and PCB design for the jobs an off-the-shelf box can&apos;t solve. When you need something built, we build it.</p>
              <span className="badge-niche">Nobody else around here does this</span>
            </div>
            <div className="tile">
              <div className="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 21h8M12 18v3M8 9l-2 2 2 2M16 9l2 2-2 2" /></svg></div>
              <h3>App &amp; Software</h3>
              <p>Software and app development that ties your systems together — the same engineering mindset we bring to every install.</p>
              <span className="badge-niche">Nobody else around here does this</span>
            </div>
          </div>
        </div>
      </section>

      <section className="feature">
        <div className="container feature-grid">
          <div>
            <span className="eyebrow">The smarter alarm</span>
            <h2>Alarm systems with no monthly fees.</h2>
            <p className="lead-line">You own it. You control it.</p>
            <p>We install Ajax — award-winning, app-controlled security that puts you in charge. Self-monitor free from your phone, or add professional monitoring whenever you want it. No lock-in, no surprise bills.</p>
            <ul>
              <li>Dual-path alerts — cellular and internet, with automatic failover</li>
              <li>Pet-friendly motion sensors that cut down on false alarms</li>
              <li>Intrusion, cameras, fire, and automation in one app</li>
              <li>Hardware that looks as good as it works</li>
            </ul>
            <Link href="/services" className="btn btn-primary">Explore Alarm Systems</Link>
          </div>
          <div className="feature-visual">
            <div>
              <div className="no-fee-badge">$0<span>/month</span></div>
              <p className="pill">Self-monitoring on Ajax. Optional professional monitoring available.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why Veillance</span>
            <h2>The deep-knowledge alternative to a box kit.</h2>
          </div>
          <div className="why-grid">
            <div className="why-card"><h3>15+ years in the field</h3><p>Hands-on security and electronics experience — the company is new, the expertise isn&apos;t.</p></div>
            <div className="why-card"><h3>Specified, not guessed</h3><p>We design to your site and your risks, not a one-size box. The right cameras in the right places.</p></div>
            <div className="why-card"><h3>Premium hardware</h3><p>Reolink, Hikvision, Dahua, and Ajax — professional-grade gear we stand behind.</p></div>
            <div className="why-card"><h3>Local &amp; accountable</h3><p>We live in Garden City. When you need us, you&apos;re calling a neighbor, not a call center.</p></div>
          </div>
        </div>
      </section>

      <section className="onsite">
        <div className="container onsite-grid">
          <div>
            <span className="eyebrow" style={{ color: 'var(--deep-blue)' }}>No waiting around</span>
            <h2>A clear quote, on site.</h2>
            <p>We don&apos;t disappear for a week and mail you a vague number. We walk your property with you, map out exactly what goes where, and give you a clear, itemized quote — so you know what you&apos;re getting and what it costs before we leave.</p>
            <div className="steps">
              <div className="step"><b>1. Walk-through</b><small>We assess your site with you.</small></div>
              <div className="step"><b>2. Plan it together</b><small>Every camera and sensor, mapped.</small></div>
              <div className="step"><b>3. Clear quote</b><small>Itemized, on the spot.</small></div>
            </div>
          </div>
          <div>
            <Link href="/quote" className="btn btn-outline" style={{ fontSize: '1.05rem' }}>Book your free walk-through →</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Trusted locally</span>
            <h2>What our customers say.</h2>
            <p>Real words from the homes, farms, and businesses we protect across southwest Kansas.</p>
          </div>
          <div className="quotes">
            <div className="quote-card">
              <div className="stars">★★★★★</div>
              <p>&quot;Veillance ran cameras across both my grain sites — even the bins fifteen miles down the road — and beamed it all back to a screen in my office. Now I can watch trucks load and unload and see the second anyone pulls in, across the whole operation, without leaving my desk. Clean, professional work, no monthly bill since I own it outright, and it hasn&apos;t gone down once.&quot;</p>
              <div className="who">Grain &amp; feedlot operator<span style={{ display: 'block', fontWeight: 400, color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '3px' }}>Verified customer &middot; Scott City, KS &middot; name withheld on request</span></div>
            </div>
            <div className="quote-card">
              <div className="stars">★★★★★</div>
              <p>&quot;They secured our offices inside and out and linked it through to the workshop three miles away — even built custom poles and brackets to get a clean line of sight. From a big screen in my office I can see the whole operation: how the crew&apos;s working, the equipment, the day-to-day — without driving all over. I&apos;m a busy man, and this keeps my eyes everywhere at once. Rock solid since day one, never a problem.&quot;</p>
              <div className="who">Stacy Hoeme &mdash; Hoeme Hoeme Farms<span style={{ display: 'block', fontWeight: 400, color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '3px' }}>Farmer &amp; grain operator &middot; Scott City, KS</span></div>
            </div>
            <div className="quote-card">
              <div className="stars">★★★★★</div>
              <p>&quot;I built a new shop about a hundred and fifty yards from the house with no way to get internet out to it — and I need it for diagnostics and tuning on diesel trucks and equipment. Veillance ran a wireless point-to-point link from the house straight to the shop, so now I&apos;ve got fast, reliable internet out there to run my specialized gear and look up whatever I need. Quick, clean, and it just works.&quot;</p>
              <div className="who">Devin Ellis<span style={{ display: 'block', fontWeight: 400, color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '3px' }}>Farmer &amp; equipment specialist &middot; Pence, KS</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Let&apos;s protect what matters to you.</h2>
          <p>Talk to someone who knows the work. Free quote, no pressure.</p>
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
