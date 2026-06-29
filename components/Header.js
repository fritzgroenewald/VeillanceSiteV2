'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/ajax', label: 'Ajax Systems' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="site-header">
      <div className="container nav">
        <Link href="/" className="nav-logo" aria-label="Veillance home">
          <img src="/assets/img/logo-fullcolor.png" alt="Veillance Security & Electronics" />
        </Link>
        <nav>
          <ul className={'nav-links' + (open ? ' open' : '')}>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={active(n.href) ? 'active' : undefined} onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-right">
          <a href="tel:+16208748375" className="nav-phone">620-874-8375</a>
          <Link href="/quote" className="btn btn-primary" style={{ padding: '11px 20px' }}>Get a Quote</Link>
          <Link href="/login" target="_blank" rel="noopener" className="nav-login">Login</Link>
          <button
            className="nav-toggle"
            aria-label="Menu"
            aria-expanded={open ? 'true' : 'false'}
            onClick={() => setOpen(!open)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
