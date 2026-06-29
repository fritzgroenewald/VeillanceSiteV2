import Link from 'next/link';
import ServiceSlideshow from '@/components/ServiceSlideshow';
import CallbackButton from '@/components/CallbackButton';

export const metadata = { title: 'Services' };

const B = '/assets/img/services/';
const SERVICES = [
  { id: 'cameras', kicker: 'Surveillance', title: 'Security Cameras',
    body: "Residential and commercial IP/PoE camera systems, designed around your property and the views that actually matter. We mount, run the cable cleanly, and configure remote access so you can check in from anywhere.",
    bullets: ["Reolink, Hikvision, and Dahua — the right tier for the job", "4K and ColorVu-class night vision where it counts", "NVR setup, local recording, and secure remote viewing", "Single-home systems through multi-building commercial sites"],
    btn: 'Get a camera quote', images: ['cam1.jpg', 'cam2.jpg', 'cam3.jpg', 'cam4.jpg'] },
  { id: 'alarms', kicker: 'Intrusion detection', title: 'Alarm Systems — including Ajax',
    body: "Monitored panels, motion and door sensors, sirens, and keypads. We install Ajax — award-winning, app-controlled security you actually own. Self-monitor free from your phone, or add professional monitoring whenever you want it.",
    bullets: ["No forced monthly fees — you own the system", "Dual-path alerts: cellular and internet, with auto-failover", "Pet-friendly sensors that cut down on false alarms", "Intrusion, cameras, fire, and automation in one app"],
    btn: 'Get an alarm quote', images: ['alarm1.jpg', 'alarm2.jpg', 'alarm3.jpg', 'alarm4.jpg'] },
  { id: 'automation', kicker: 'Comfort & control', title: 'Smart Automation',
    body: "Shelly and smart-device automation for homes and businesses — lighting, power, gates, and routines that respond to you. We wire it to work reliably, then make it simple to control from one place.",
    bullets: ["Shelly relays, switches, and energy monitoring", "Automated lighting, power, and scheduled scenes", "Integrates with your cameras and alarm", "Built for both residential comfort and commercial control"],
    btn: 'Get an automation quote', images: ['automation1.jpg', 'automation2.jpg', 'automation3.jpg', 'automation4.jpg'] },
  { id: 'access', kicker: 'Entry management', title: 'Access Control',
    body: "Decide who comes and goes — and keep a record of it. From a single keypad on a back door to RFID and gate motors across a commercial site, we install access control that fits how you actually operate.",
    bullets: ["Keypads, fobs, and RFID readers", "Gate and barrier motor installation", "Entry logging and remote control", "Scales from one door to a whole facility"],
    btn: 'Get an access quote', images: ['access1.jpg', 'access2.jpg', 'access3.jpg', 'access4.jpg'] },
  { id: 'networking', niche: 'A southwest Kansas specialty', kicker: 'Networks & Connectivity', title: 'Networking & Wireless Links',
    body: "From wiring a brand-new store to connecting buildings miles apart, we design and install the networks that keep businesses and farms running. We build custom networks, set up routers and switches, and run long-range point-to-point wireless links with Ubiquiti and MikroTik gear.",
    bullets: ["Custom business & small-business networks — cabling, routers, switches", "Point-to-point wireless links with Ubiquiti & MikroTik", "Long-range links that carry cameras 20+ miles", "Watch your shop, grain bins, and remote sites from one screen"],
    btn: 'Get a network quote', images: ['networking-link.jpg', 'networking1.jpg', 'networking2.jpg', 'networking3.jpg'] },
  { id: 'electronics', niche: 'Nobody else around here does this', kicker: 'Engineering', title: 'Custom Electronics & PCB Design',
    body: "When an off-the-shelf box can't solve the problem, we build the one that can. With a background in electronics design, we develop custom hardware and PCBs for the jobs other installers turn down.",
    bullets: ["Custom circuit and PCB design", "Bespoke control and monitoring hardware", "Integration with existing security and automation", "Prototyping through finished, installed product"],
    btn: 'Discuss a custom build', images: ['electronics1.jpg', 'electronics2.jpg', 'electronics3.jpg', 'electronics4.jpg'] },
  { id: 'software', niche: 'Nobody else around here does this', kicker: 'Software', title: 'App & Software Development',
    body: "We're a software-driven company. We build the tools that tie your systems together and make the whole experience smoother — the same engineering mindset we bring to every install.",
    bullets: ["Custom apps and dashboards for your systems", "On-site, tap-to-plan quoting — clear pricing before we leave", "Integrations between hardware, cameras, and automation", "Built and maintained in-house"],
    btn: 'Talk software', images: ['software1.jpg', 'software2.jpg', 'software3.jpg', 'software4.jpg'] },
  { id: 'website', niche: 'For local businesses', kicker: 'Web', title: 'Website Design',
    body: "We don't just secure your business — we put it on the map. We design clean, modern, mobile-ready websites for Garden City and southwest Kansas businesses — built to bring in customers and simple for you to run.",
    bullets: ["Modern, mobile-friendly sites that load fast", "Built for local small businesses, not big-city budgets", "Clear design that turns visitors into calls and quotes", "Hosting, contact forms, and Google setup handled for you"],
    btn: 'Get a website quote', images: ['webpage1.jpg', 'webpage2.jpg', 'webpage3.jpg', 'webpage4.jpg'] },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link><span>/</span>Services</div>
          <h1>Security and electronics, end to end.</h1>
          <p>Design, installation, and service for businesses and homes across southwest Kansas. Specified to your site — not pulled off a shelf.</p>
        </div>
      </section>

      <div className="container">
        {SERVICES.map((s, idx) => (
          <div className="svc" id={s.id} key={s.id} style={idx === SERVICES.length - 1 ? { borderBottom: 0 } : undefined}>
            <ServiceSlideshow images={s.images.map((f) => B + f)} />
            <div className="svc-body">
              {s.niche ? <span className="niche-flag">{s.niche}</span> : null}
              <span className="svc-kicker">{s.kicker}</span>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
              <ul>{s.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
              <Link href="/quote" className="btn btn-outline">{s.btn}</Link>
            </div>
          </div>
        ))}
      </div>

      <section className="cta">
        <div className="container">
          <h2>Not sure what you need? That&apos;s our job.</h2>
          <p>Tell us about your home or business and we&apos;ll design the system that fits — with a clear, itemized quote.</p>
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
