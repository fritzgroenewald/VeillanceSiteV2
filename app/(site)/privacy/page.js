import Link from 'next/link';
export const metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <div className="breadcrumb"><Link href="/">Home</Link><span>/</span>Privacy Policy</div>
        <h1>Privacy Policy</h1>
      </div></section>
      <section><div className="container"><article className="article">
        <p className="meta">Veillance Security &amp; Electronics LLC · Last updated June 2026</p>
        <p>Veillance Security &amp; Electronics LLC (&ldquo;Veillance,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) respects your privacy. This policy explains what information we collect through our website and forms, how we use it, and your choices.</p>

        <h2>Information we collect</h2>
        <p><strong>Information you give us:</strong> When you request a quote, request a callback, or contact us, we collect the details you provide — such as your name, phone number, email address, property or site address, and the details of your request.</p>
        <p><strong>Automatically collected information:</strong> Like most websites, we use cookies and analytics tools (including Google Analytics and Google Tag Manager) to understand how visitors use our site. This may include your device type, browser, pages visited, and general location. We may also use Google Ads to measure the performance of our advertising.</p>

        <h2>How we use your information</h2>
        <ul>
          <li>To respond to your request, prepare a quote, schedule a visit, and provide our services.</li>
          <li>To contact you about your request by phone, text, or email.</li>
          <li>To improve our website and understand which services interest our customers.</li>
        </ul>

        <h2>What we don&apos;t do</h2>
        <ul>
          <li>We do not sell or rent your personal information.</li>
          <li>We do not share your information for third-party marketing.</li>
          <li>We do not use your details for unsolicited marketing, telemarketing, or unsolicited proposals — your information is used only to respond to your request.</li>
        </ul>

        <h2>Sharing</h2>
        <p>We only share information with service providers that help us operate — for example, our email and hosting providers and Google&apos;s analytics and advertising tools — and only as needed to run our business or comply with the law.</p>

        <h2>Cookies &amp; analytics</h2>
        <p>You can control cookies through your browser settings. We use Google Analytics and Google Tag Manager; you can opt out of Google Analytics using Google&apos;s opt-out browser add-on.</p>

        <h2>Data retention &amp; your choices</h2>
        <p>We keep your information only as long as needed to serve you and meet legal and business requirements. You can ask us to access, correct, or delete the personal information you have given us by contacting us.</p>

        <h2>Contact us</h2>
        <p>Veillance Security &amp; Electronics LLC<br />410 N 6th St, Unit 235, Garden City, KS 67846-9998<br />Phone: <a href="tel:+16208748375">620-874-8375</a><br />Email: <a href="mailto:office@veillancesecurity.com">office@veillancesecurity.com</a></p>
      </article></div></section>
    </>
  );
}
