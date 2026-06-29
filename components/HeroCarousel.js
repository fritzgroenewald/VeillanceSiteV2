'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { openCallback } from '@/lib/callback';

const SLIDES = [
  { img: '/assets/img/slides/cameras.jpg', eyebrow: 'Security Cameras', h1: "Southwest Kansas's camera experts.", p: 'From a single dome over your front door to a forty-camera commercial system — designed, installed, and backed by us.' },
  { img: '/assets/img/slides/alarms.jpg', eyebrow: 'Alarm Systems', h1: 'Alarms with no monthly fees.', p: 'We install Ajax — award-winning protection you own and self-monitor from your phone. Add professional monitoring only if you want it.' },
  { img: '/assets/img/slides/automation.jpg', eyebrow: 'Remote Monitoring', h1: 'Watch your property from anywhere.', p: 'Wireless links and remote access that reach the shop, the grain bins, and the back forty — so your whole place is a glance away on your phone.' },
  { img: '/assets/img/slides/access.jpg', eyebrow: 'Access Control', h1: 'Control who comes and goes.', p: 'Keypads, fobs, gate motors, and entry cameras that lock down your doors and keep a record — from one back door to a whole facility.' },
  { img: '/assets/img/slides/electronics.jpg', eyebrow: 'Custom Electronics', h1: "When off-the-shelf won't cut it.", p: "Custom electronics and PCB design, built in-house — the problems other installers can't solve, we engineer from scratch." },
  { img: '/assets/img/slides/software.jpg', eyebrow: 'Software & Integration', h1: 'Everything, working together.', p: 'Networks, integrations, and custom apps that tie your cameras, alarms, and devices into one system you actually control.' },
  { img: '/assets/img/slides/links.jpg', eyebrow: 'Point-to-Point Wireless', h1: 'Bridge the distance — wirelessly.', p: 'Point-to-point links carry cameras, internet, and controls across miles of open country — from the house to the bins, shop, or a field site down the road. No trenching, no cable, no monthly data plan.' },
];

export default function HeroCarousel() {
  const [i, setI] = useState(0);
  const timer = useRef(null);

  const stop = () => { if (timer.current) { clearInterval(timer.current); timer.current = null; } };
  const start = () => { stop(); timer.current = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 2000); };

  useEffect(() => { start(); return stop; }, []);
  const go = (n) => { setI((n + SLIDES.length) % SLIDES.length); start(); };

  return (
    <section className="hero-carousel" aria-roledescription="carousel" onMouseEnter={stop} onMouseLeave={start}>
      <div className="slides">
        {SLIDES.map((s, idx) => (
          <div className={'slide' + (idx === i ? ' active' : '')} key={idx}>
            <div className="slide-img" style={{ backgroundImage: `url('${s.img}')` }}></div>
            <div className="slide-overlay"></div>
            <div className="container slide-content">
              <span className="eyebrow">{s.eyebrow}</span>
              <h1>{s.h1}</h1>
              <p>{s.p}</p>
              <Link href="/quote" className="btn btn-primary" style={{ marginRight: "12px" }}>Get a Free Quote</Link>
              <button type="button" className="btn btn-ghost" onClick={openCallback}>Request a Callback</button>
            </div>
          </div>
        ))}
      </div>
      <button className="car-arrow car-prev" aria-label="Previous slide" onClick={() => go(i - 1)}>&#8249;</button>
      <button className="car-arrow car-next" aria-label="Next slide" onClick={() => go(i + 1)}>&#8250;</button>
      <div className="car-dots">
        {SLIDES.map((_, idx) => (
          <button key={idx} className={idx === i ? 'active' : undefined} aria-label={'Slide ' + (idx + 1)} onClick={() => go(idx)}></button>
        ))}
      </div>
    </section>
  );
}
