const BASE = 'https://veillancesecurity.com';

const routes = [
  '', '/ajax', '/services', '/about', '/portfolio', '/blog', '/contact', '/quote',
  '/privacy', '/blog/wireless-links', '/blog/how-many-cameras', '/blog/wired-vs-wireless', '/blog/monitored-vs-diy',
];

export default function sitemap() {
  const now = new Date();
  return routes.map((r) => ({
    url: BASE + r,
    lastModified: now,
    changeFrequency: r.startsWith('/blog/') ? 'yearly' : 'monthly',
    priority: r === '' ? 1 : r.startsWith('/blog/') ? 0.6 : 0.8,
  }));
}
