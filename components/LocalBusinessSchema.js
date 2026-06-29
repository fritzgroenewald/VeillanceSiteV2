export default function LocalBusinessSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'SecuritySystemInstallationService',
    name: 'Veillance Security & Electronics LLC',
    image: 'https://veillancesecurity.com/assets/img/logo-fullcolor.png',
    telephone: '+1-620-874-8375',
    email: 'office@veillancesecurity.com',
    url: 'https://veillancesecurity.com/',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '410 N 6th St, Unit 235',
      addressLocality: 'Garden City',
      addressRegion: 'KS',
      postalCode: '67846-9998',
      addressCountry: 'US',
    },
    areaServed: 'Garden City, Finney County, and southwest Kansas',
    openingHours: 'Mo-Fr 08:00-18:00',
    priceRange: '$$',
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
