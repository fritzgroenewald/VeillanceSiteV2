import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const {
  SMTP_HOST = 'smtp.hostinger.com',
  SMTP_PORT = '465',
  SMTP_USER = 'office@veillancesecurity.com',
  SMTP_PASS = '',
  LEAD_TO = 'office@veillancesecurity.com',
  PUSHOVER_USER = '',
  PUSHOVER_TOKEN = '',
} = process.env;

const clean = (v) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim();

export async function POST(request) {
  const form = await request.formData();
  const d = Object.fromEntries(form.entries());

  // honeypot: silently accept bots
  if (d.botcheck) return NextResponse.json({ success: true, message: 'Thanks.' });

  const formType = clean(d.form_type) || 'quote';
  const name = clean(d.name);
  const phone = clean(d.phone);
  const email = clean(d.email);
  const reason = String(d.reason ?? '').trim();
  const ptype = clean(d.project_type);
  const message = String(d.message ?? '').trim();
  const address = clean(d.site_address);
  const budget = clean(d.budget);
  const interests = Object.keys(d).filter((k) => k.startsWith('interest_')).map((k) => clean(d[k])).filter(Boolean);

  // validate (mirrors V1 process-quote.php)
  const errors = [];
  if (!name) errors.push('name');
  if (!phone) errors.push('phone');
  if (formType === 'callback') {
    if (!reason) errors.push('reason for callback');
  } else {
    if (!email) errors.push('email');
    if (!ptype) errors.push('project type');
    if (!message) errors.push('project details');
  }
  if (errors.length) {
    return NextResponse.json({ success: false, message: 'Please check these fields: ' + errors.join(', ') + '.' }, { status: 422 });
  }

  // build the message
  let subject, lines;
  if (formType === 'callback') {
    subject = 'Callback request — ' + name;
    lines = ['New CALLBACK request from the Veillance website', '----------------------------------------------',
      'Name:   ' + name, 'Phone:  ' + phone, 'Email:  ' + (email || '(not provided)'), '', 'Reason for callback:', reason];
  } else {
    subject = 'New quote request — ' + name + ' (' + (ptype || 'unspecified') + ')';
    lines = ['New quote request from the Veillance website', '----------------------------------------------',
      'Name:          ' + name, 'Phone:         ' + phone, 'Email:         ' + email, 'Project type:  ' + ptype,
      'Interested in: ' + (interests.join(', ') || '(none selected)'), 'Site address:  ' + (address || '(not provided)'),
      'Budget:        ' + (budget || '(not provided)'), '', 'Project details:', message];
  }
  lines.push('', '----------------------------------------------', 'Submitted: ' + new Date().toLocaleString('en-US'));
  const body = lines.join('\n');

  // 1) email via SMTP (only if a password is configured)
  let emailed = false;
  if (SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: SMTP_HOST, port: Number(SMTP_PORT), secure: Number(SMTP_PORT) === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
      });
      await transporter.sendMail({
        from: 'Veillance Website <' + SMTP_USER + '>', to: LEAD_TO,
        replyTo: email || undefined, subject, text: body,
      });
      emailed = true;
    } catch (e) { console.error('[lead] email error:', e.message); }
  }

  // 2) Pushover push (best effort)
  if (PUSHOVER_USER && PUSHOVER_TOKEN) {
    try {
      const title = (formType === 'callback' ? 'Callback request: ' : 'Quote request: ') + name;
      await fetch('https://api.pushover.net/1/messages.json', {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ token: PUSHOVER_TOKEN, user: PUSHOVER_USER, title, message: body.slice(0, 1000) }),
      });
    } catch (e) { console.error('[lead] pushover error:', e.message); }
  }

  // success unless SMTP is configured but failed
  if (SMTP_PASS && !emailed) {
    return NextResponse.json({ success: false, message: 'We could not send your request right now. Please call 620-874-8375.' }, { status: 500 });
  }
  if (!SMTP_PASS && !PUSHOVER_USER) console.log('[lead] no delivery configured yet:\n' + body);
  return NextResponse.json({ success: true, message: 'Thanks — we got your request.' });
}
