import './globals.css';
import Script from 'next/script';

const GA_ID = 'G-YEECBJS09R';
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-KRP4P3BP';

export const metadata = {
  metadataBase: new URL('https://veillancesecurity.com'),
  title: {
    default: 'Veillance Security & Electronics | Camera Experts in Garden City, KS',
    template: '%s | Veillance',
  },
  description:
    'Commercial-grade security cameras, Ajax alarm systems with no monthly fees, and smart automation for businesses and homes in Garden City and southwest Kansas.',
  icons: { icon: '/assets/img/favicon-32.png?v=3', apple: '/assets/img/app-icon-apple.png?v=3' },   // ?v: new icons with the WEB pill, not an old cached copy
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, title: 'Veillance' },
  openGraph: {
    title: 'Veillance Security & Electronics | Camera Experts in Garden City, KS',
    description:
      'Commercial-grade security, Ajax alarms with no monthly fees, and smart automation across southwest Kansas.',
    url: 'https://veillancesecurity.com/',
    type: 'website',
    images: ['/assets/img/logo-fullcolor.png'],
  },
};

export const viewport = { themeColor: '#FFFFFF' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/* Google Tag Manager (noscript) — only when a container ID is set */}
        {GTM_ID ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0" width="0" style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        ) : null}

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap" rel="stylesheet" />

        {children}

        {/* Google Tag Manager */}
        {GTM_ID ? (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        ) : null}

        {/* Google Analytics 4 (direct) */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
