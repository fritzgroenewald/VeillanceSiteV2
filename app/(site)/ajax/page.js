import './ajax.css';
import Link from 'next/link';
import CallbackButton from '@/components/CallbackButton';

export const metadata = { title: 'Ajax Systems — Alarms, Automation & Cameras' };

const RANGE = [
  ['range-hubs.jpg', 'Hubs & Kits', 'The brain of the system — control panels with dual-path communication.'],
  ['cam-black.jpg', 'Cameras', 'Indoor and outdoor video with color night vision, in black or white.'],
  ['range-motion.jpg', 'Motion Detectors', 'Pet-friendly motion sensing, some with photo verification.'],
  ['range-door.jpg', 'Door & Window', 'Opening detectors that catch entry the moment it happens.'],
  ['range-fire.jpg', 'Fire Detection', 'Smoke, heat, and CO detectors that alert you instantly — anywhere.'],
  ['range-flood.jpg', 'Flood Protection', 'Leak detectors with WaterStop valves that shut off the water for you.'],
  ['range-automation.jpg', 'Smart Automation', 'Relays and switches for lights, gates, pumps, and equipment.'],
  ['range-app.jpg', 'One App', 'Arm, watch, automate, and verify — everything from your phone.'],
];

function Video({ poster, src }) {
  return (
    <div className="aj-media">
      <video autoPlay muted loop playsInline preload="metadata" poster={poster}>
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}

export default function AjaxPage() {
  return (
    <main className="aj">
      <section className="aj-topbanner">
        <img src="/assets/img/ajax/top-banner.jpg" alt="The Ajax product family — app, keypad, hub, siren, motion and door detectors" />
      </section>

      <section className="aj-hero">
        <div className="wrap aj-hero-grid">
          <div>
            <span className="aj-badge">Official Ajax distributor &amp; installer</span>
            <h1>One system for alarms, automation, and cameras.</h1>
            <p className="lead">Ajax is award-winning security you own — no forced monthly fees, controlled from one app. Veillance designs, installs, and services it across southwest Kansas.</p>
            <div className="aj-cta">
              <Link href="/ajax-store" className="aj-btn aj-btn-green">Buy AJAX</Link>
              <Link href="/quote" className="aj-btn aj-btn-ghost">Get a Free Quote</Link>
            </div>
          </div>
          <div className="aj-hero-video">
            <video autoPlay muted loop playsInline preload="metadata" poster="/assets/img/ajax/hub-connection-poster.jpg">
              <source src="/assets/video/ajax/hub-connection.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="aj-tri">
          <div className="t"><div className="k">01 — Protect</div><h3>Security &amp; Alarms</h3><p>Hubs, motion, door, glass-break, leak and fire detectors, keypads and sirens — pro-grade protection you arm from your phone.</p></div>
          <div className="t"><div className="k">02 — Automate</div><h3>Smart Automation</h3><p>Relays, wall switches and smart sockets switch lights, gates, pumps and equipment on a schedule, by scene, or on alarm.</p></div>
          <div className="t"><div className="k">03 — See</div><h3>Integrated Cameras</h3><p>Ajax video ties live cameras into the same app and the same alarms — verify events and watch your property from anywhere.</p></div>
        </div>
      </section>

      <section className="aj-showcase">
        <div className="wrap">
          <div className="aj-eyebrow">See it in action</div>
          <h2>See Ajax in action.</h2>
          <p>Two short films from Ajax — the whole system at a glance, and a closer look at the detectors that guard every entry point.</p>
          <div className="aj-embed-grid">
            <div className="aj-embed"><iframe src="https://www.youtube.com/embed/0T5Sk6xCKek?rel=0" title="Ajax: The Next Generation Wireless Security System" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe></div>
            <div className="aj-embed"><iframe src="https://www.youtube.com/embed/8UGGujXUUDE?rel=0" title="Ajax intrusion detectors. Your protection in an imperfect world." loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe></div>
          </div>
        </div>
      </section>

      <section className="aj-sec">
        <div className="wrap aj-grid">
          <Video poster="/assets/img/ajax/photo-verification-poster.jpg" src="/assets/video/ajax/photo-verification.mp4" />
          <div>
            <div className="aj-eyebrow">Security &amp; Alarms</div>
            <h2>Protection you own — no monthly fees.</h2>
            <p className="body">At the center is an Ajax hub talking to wireless detectors over the long-range Jeweller radio. You arm and disarm from the app, get instant push alerts, and self-monitor for free. Want a monitoring station watching it too? That&apos;s your choice to add — never a condition of owning it.</p>
            <ul className="aj-list">
              <li>Hub control panels with dual-path cellular + internet and automatic failover</li>
              <li>Motion, door, glass-break, leak, smoke and CO detectors — pet-friendly options</li>
              <li>Keypads, key fobs, and powerful indoor/outdoor sirens</li>
              <li>Grade-certified hardware with years of battery life and tamper protection</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="aj-sec">
        <div className="wrap aj-grid">
          <Video poster="/assets/img/ajax/lightswitch-poster.jpg" src="/assets/video/ajax/lightswitch.mp4" />
          <div>
            <div className="aj-eyebrow">Smart Automation</div>
            <h2>Switch and control almost anything.</h2>
            <p className="body">Ajax isn&apos;t just an alarm — it&apos;s a control system. Power relays and switches let you run lights, gates, barriers, pumps, augers and equipment right from the app or automatically. Build scenarios: lights come on when you disarm, a gate opens on a fob, or a pump shuts off on a leak alarm.</p>
            <ul className="aj-list">
              <li>WallSwitch — wireless power relay for 110/230V loads up to 3 kW (lights, gates, motors)</li>
              <li>Relay — dry-contact module for locks, anti-flood, shutters and access control</li>
              <li>Socket &amp; LightSwitch — turn outlets and lighting into smart, schedulable devices</li>
              <li>Automation scenarios by schedule, by scene, or triggered by an alarm</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="aj-sec">
        <div className="wrap aj-grid">
          <Video poster="/assets/img/ajax/hybrid-light-poster.jpg" src="/assets/video/ajax/hybrid-light.mp4" />
          <div>
            <div className="aj-eyebrow">Integrated Cameras</div>
            <h2>See it, verify it — in the same app.</h2>
            <p className="body">Ajax cameras and NVRs fold straight into the system, so live video, your alarms, and your automation all live in one app. When a detector trips, you can pull up the camera and confirm what&apos;s happening — then act, from anywhere.</p>
            <ul className="aj-list">
              <li>Indoor and outdoor cameras with strong night vision and two-way audio</li>
              <li>NVR recording with secure, encrypted remote viewing</li>
              <li>Alarm-linked video so every event has eyes on it</li>
              <li>One Ajax app for cameras, alarms, and automation together</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="aj-finish">
        <div className="wrap">
          <div className="aj-eyebrow">Your space, your style</div>
          <h2>Available in black or white.</h2>
          <p>Ajax devices come in two clean finishes, so the hardware blends into your home or business instead of standing out. Pick the look that fits.</p>
          <div className="aj-finish-pair">
            <div className="aj-finish-card"><img src="/assets/img/ajax/cam-white.jpg" alt="Ajax camera in white" /><div className="lab">White</div></div>
            <div className="aj-finish-card"><img src="/assets/img/ajax/cam-black.jpg" alt="Ajax camera in black" /><div className="lab">Black</div></div>
          </div>
        </div>
      </section>

      <section className="aj-range">
        <div className="wrap">
          <div className="head">
            <div className="aj-eyebrow">The complete range</div>
            <h2>One ecosystem. Every kind of protection.</h2>
            <p>Ajax goes far beyond a basic alarm — break-ins, fire, water damage, automation, and video, all on one app. Here&apos;s the lineup we install.</p>
          </div>
          <div className="aj-range-grid">
            {RANGE.map(([img, title, desc]) => (
              <div className="aj-range-card" key={title}>
                <div className="img"><img src={`/assets/img/ajax/${img}`} alt={title} /></div>
                <div className="meta"><h3>{title}</h3><p>{desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="aj-band">
        <div className="wrap">
          <h2>One app. One system. Everything talks.</h2>
          <p>The magic of Ajax is integration — alarms, automation, and cameras working as one. Set it up once, control it from your pocket, and let it run itself.</p>
          <div className="aj-band-video">
            <img src="/assets/img/ajax/band-app.jpg" alt="The Ajax app — one system controlling everything" />
          </div>
        </div>
      </section>

      <section className="aj-install">
        <div className="wrap">
          <div className="aj-install-img"><img src="/assets/img/ajax/install-life.jpg" alt="Veillance technician installing an Ajax device on a wall" /></div>
        </div>
      </section>

      <section className="aj-sec">
        <div className="wrap">
          <div className="aj-eyebrow">Why buy from Veillance</div>
          <h2>Official distributor. Local installer.</h2>
          <div className="aj-why">
            <div className="c"><h4>We&apos;re official</h4><p>An official Ajax distributor and installer — you get genuine hardware, set up right, with the warranty intact.</p></div>
            <div className="c"><h4>We design it for your site</h4><p>From a single apartment to a multi-building operation, we plan coverage and automation around how you actually use the place.</p></div>
            <div className="c"><h4>We&apos;re here after</h4><p>Local to Garden City and southwest Kansas — when you need a change or a hand, you call a real person who installed it.</p></div>
          </div>
        </div>
      </section>

      <section className="aj-final">
        <div className="wrap">
          <h2>Ready to build your Ajax system?</h2>
          <p>Buy online soon, or get a free quote and we&apos;ll design it, install it, and back it.</p>
          <div className="aj-cta" style={{ justifyContent: 'center' }}>
            <Link href="/ajax-store" className="aj-btn aj-btn-green">Buy AJAX</Link>
            <Link href="/quote" className="aj-btn aj-btn-ghost">Get a Free Quote</Link>
            <CallbackButton className="aj-btn aj-btn-ghost" />
          </div>
        </div>
      </section>
    </main>
  );
}
