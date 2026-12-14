const {
  SITE_ORIGIN,
  HERO_IMAGE,
  escapeXml,
  toIsoDate,
  resolveImg,
  fetchCollection,
  productImages
} = require('./_firestore');

function renderUrl(entry) {
  const images = (entry.images || []).filter(Boolean).slice(0, 3).map((img) =>
    `    <image:image><image:loc>${escapeXml(img.loc)}</image:loc>${img.title ? `<image:title>${escapeXml(img.title)}</image:title>` : ''}</image:image>`
  ).join('\n');
  return [
    '  <url>',
    `    <loc>${escapeXml(entry.loc)}</loc>`,
    entry.lastmod ? `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : '',
    entry.changefreq ? `    <changefreq>${entry.changefreq}</changefreq>` : '',
    entry.priority ? `    <priority>${entry.priority}</priority>` : '',
    images,
    '  </url>'
  ].filter(Boolean).join('\n');
}

module.exports = async function handler(_req, res) {
  const today = new Date().toISOString().slice(0, 10);
  const entries = [
    {
      loc: `${SITE_ORIGIN}/`,
      lastmod: today,
      changefreq: 'daily',
      priority: '1.0',
      images: [{ loc: HERO_IMAGE, title: 'AURA VERCEL Streetwear & Lifestyle Store India' }]
    },
    { loc: `${SITE_ORIGIN}/shop`, lastmod: today, changefreq: 'daily', priority: '0.9' },
    { loc: `${SITE_ORIGIN}/shop?sort=new`, lastmod: today, changefreq: 'daily', priority: '0.8' },
    { loc: `${SITE_ORIGIN}/shop?sort=popular`, lastmod: today, changefreq: 'daily', priority: '0.8' },
    { loc: `${SITE_ORIGIN}/shop?sort=discount`, lastmod: today, changefreq: 'daily', priority: '0.8' }
  ];
  const seen = new Set(entries.map((e) => e.loc));

  const [products, categories, collections] = await Promise.all([
    fetchCollection('products'),
    fetchCollection('categories'),
    fetchCollection('collections')
  ]);

  const addShopFilter = (doc) => {
    if (!doc || !doc.id) return;
    const loc = `${SITE_ORIGIN}/shop?collection=${encodeURIComponent(doc.id)}`;
    if (seen.has(loc)) return;
    seen.add(loc);
    const title = String(doc.name || '').trim();
    const img = resolveImg(String(doc.img || ''));
    entries.push({
      loc,
      lastmod: toIsoDate(doc._updateTime, today),
      changefreq: 'weekly',
      priority: '0.7',
      images: img ? [{ loc: img, title }] : []
    });
  };

  categories.forEach(addShopFilter);
  collections.forEach(addShopFilter);

  products.forEach((doc) => {
    if (!doc || !doc.id) return;
    const loc = `${SITE_ORIGIN}/product/${encodeURIComponent(doc.id)}`;
    if (seen.has(loc)) return;
    seen.add(loc);
    const title = String(doc.name || 'AURA VERCEL Product').trim();
    const images = productImages(doc, 900).slice(0, 3).map((url) => ({ loc: url, title }));
    entries.push({
      loc,
      lastmod: toIsoDate(doc.updatedAt || doc.createdAt || doc._updateTime, today),
      changefreq: 'weekly',
      priority: '0.8',
      images
    });
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    entries.map(renderUrl).join('\n'),
    '</urlset>'
  ].join('\n');

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.end(xml);
};
