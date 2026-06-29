import Link from 'next/link';
import CallbackButton from '@/components/CallbackButton';

export const metadata = { title: 'About' };

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link><span>/</span>About</div>
          <h1>The company is new. The expertise isn&apos;t.</h1>
          <p>More than fifteen years of hands-on security and electronics work, brought home to Garden City and southwest Kansas — with one simple rule: the watching is always <em>for</em> you.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="about-lead">
            <p>Veillance Security &amp; Electronics was founded by Fritz Groenewald, who spent more than fifteen years in security and electronics before bringing the trade to southwest Kansas. He learned it in South Africa — a place where security isn&apos;t a box you bolt on after a break-in. It&apos;s planned, layered, and done properly the first time, because there&apos;s precious little room for second chances. That standard came with him, and it lives in every job we touch.</p>
            <p>He settled in Garden City for the same reasons you&apos;re here: it&apos;s a place where your word still means something, where a handshake counts, and where neighbors look out for one another. Veillance is the professional version of exactly that — watchfulness you can count on, run by someone local who answers his own phone.</p>
            <blockquote style={{ borderLeft: '4px solid var(--chameleon)', margin: '10px 0', padding: '8px 0 8px 24px', fontSize: '1.3rem', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.5 }}>&ldquo;Security done properly, or not done at all. There&apos;s no halfway when it&apos;s someone&apos;s home or livelihood on the line.&rdquo;</blockquote>
            <p>Cameras are where most people start with us — but the work runs a lot deeper. Ajax alarm systems you actually own, with no forced monthly fees. Point-to-point wireless that reaches a grain bin miles past the last power pole. Smart automation that starts an auger or locks a gate from your phone. And custom electronics, engineered from scratch, for the jobs no off-the-shelf kit can solve. One team, every scale — from a single dome over a front door to a forty-camera commercial site.</p>
          </div>
        </div>
      </section>

      <section className="bg-light">
        <div className="container">
          <div className="story-grid">
            <div>
              <span className="eyebrow" style={{ color: 'var(--deep-blue)' }}>The name</span>
              <h2>Why &ldquo;Veillance&rdquo;?</h2>
              <p>Most people know the word <em>surveillance</em> — literally &ldquo;watching from above,&rdquo; the eye in the sky watching the public. We took it apart.</p>
              <p><strong>Veillance</strong> is the root that sits inside it: the pure act of watching. Strip away the &ldquo;sur-&rdquo; and you&apos;re left with watchfulness itself — without the heavy-handed sense of being watched <em>over</em>. That&apos;s the whole idea behind what we do: the watching is <em>for</em> you, on your property, under your control. Not surveillance of you. Veillance with you.</p>
              <p>The chameleon in our logo captures it — vigilant, adaptable, always watching, with a circuit-trace tail for the electronics side of the craft.</p>
            </div>
            <div className="etymology">
              <h3>From the Latin <em>vigilāre</em></h3>
              <div className="chain">
                Latin <b>vigilāre</b> — &ldquo;to stay awake, to be watchful&rdquo;<br />
                ↓<br />
                Old French <b>veillier</b> — &ldquo;to keep watch&rdquo;<br />
                ↓<br />
                French <b>veiller</b> — &ldquo;to watch&rdquo;<br />
                ↓<br />
                <b>veillance</b> — &ldquo;the act of watching&rdquo;
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why people choose us</span>
            <h2>What you get with Veillance.</h2>
          </div>
          <div className="stat-row">
            <div className="stat"><div className="num">15+</div><div className="lbl">Years of security &amp; electronics experience</div></div>
            <div className="stat"><div className="num">$0</div><div className="lbl">Forced monthly fees — you own your system</div></div>
            <div className="stat"><div className="num">1</div><div className="lbl">Local owner who answers your call — every time</div></div>
          </div>
        </div>
      </section>

      <section className="bg-light">
        <div className="container">
          <div className="why-grid">
            <div className="why-card"><h3>Specified, not guessed</h3><p>Every system is designed to your property and your real risks — the right gear in the right places, never a one-size box kit.</p></div>
            <div className="why-card"><h3>Commercial-grade for the little guy</h3><p>The same professional hardware that protects big facilities, scaled and priced for a single home or a small shop.</p></div>
            <div className="why-card"><h3>No forced monthly fees</h3><p>With Ajax, you own your system and self-monitor free. Add professional monitoring only if you want it — never as a condition.</p></div>
            <div className="why-card"><h3>Reach past the last power pole</h3><p>Point-to-point wireless links your shop, bins, and field sites miles out — a southwest-Kansas specialty most installers won&apos;t touch.</p></div>
            <div className="why-card"><h3>We build our own software</h3><p>Custom tools and electronics in-house mean quoting, planning, and the tricky one-off problems get solved — not shrugged off.</p></div>
            <div className="why-card"><h3>Local &amp; accountable</h3><p>We live in Garden City. When you call, you reach a neighbor who installed the system — not a call center three states away.</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="mission">
            <span className="eyebrow" style={{ color: 'rgba(255,255,255,0.85)' }}>Our mission</span>
            <h2>Watchful, by design.</h2>
            <p>To build and maintain the systems that keep homes, farms, and businesses watchful — so the people who own them can rest easy and get on with everything else. Always on your side of the camera.</p>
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
