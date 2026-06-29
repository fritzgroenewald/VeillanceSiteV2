'use client';
import './login.css';
import Link from 'next/link';
import { useState } from 'react';

export default function LoginPage() {
  const [note, setNote] = useState('');
  return (
    <div className="portal">
      <div className="portal-wrap">
        <div className="portal-card">
          <Link href="/" className="portal-logo"><img src="/assets/img/logo-fullcolor.png" alt="Veillance Security & Electronics" /></Link>
          <h1>Portal Login</h1>
          <p className="portal-sub">Staff &amp; client access — Veillance Security &amp; Electronics</p>
          <form autoComplete="off" onSubmit={(e) => { e.preventDefault(); setNote("The portal isn't active yet — sign-in is coming soon."); }}>
            <div className="field"><label>Username or email</label><input type="text" placeholder="you@example.com" /></div>
            <div className="field"><label>Password</label><input type="password" placeholder="••••••••" /></div>
            <div className="row-between">
              <label className="remember"><input type="checkbox" /> Remember me</label>
              <a className="forgot" onClick={(e) => { e.preventDefault(); setNote('Password reset isn’t set up yet — please contact the office.'); }}>Forgot password?</a>
            </div>
            <button type="submit" className="btn-login">Sign In</button>
            {note ? <div className="login-note">{note}</div> : null}
          </form>
          <div className="secure">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
            Authorized users only · Secure access
          </div>
        </div>
        <div className="portal-foot">© 2026 Veillance Security &amp; Electronics LLC · <Link href="/">Return to website</Link></div>
      </div>
    </div>
  );
}
