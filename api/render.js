const fs = require('fs');
const path = require('path');
const {
  SITE_ORIGIN,
  HERO_IMAGE,
  escapeHtml,
  resolveImg,
  fetchDoc,
  fetchCollection,
  productImages
} = require('./_firestore');

let cachedTemplate = '';
function getTemplate() {
  if (cachedTemplate) return cachedTemplate;
  const candidates = [
    path.join(process.cwd(), 'index.html'),
    path.join(__dirname, '..', 'index.html')
  ];
  for (const file of candidates) {
    if (fs.existsSync(file)) {
      cachedTemplate = fs.readFileSync(file, 'utf8');
      return cachedTemplate;
    }
  }
  throw new Error('index.html template not found');
}

function money(n) {
  return '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN');
}

function replaceMeta(html, pattern, attrName, value) {
  const safe = escapeHtml(value);
  return html.replace(pattern, () => `<meta ${attrName} content="${safe}">`);
}

function injectHeadSeo(html, seo, schemas) {
  let out = html;
  const title = seo.title || 'AURA VERCEL — Streetwear, Clothing, Sneakers, Bags & Lifestyle Store India';
  const desc = seo.description || 'Shop AURA VERCEL for bold Indian streetwear, oversized hoodies, graphic tees, sneakers, shoes, bags, accessories, beauty and toys.';
  const robots = seo.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const canonical = seo.canonical || `${SITE_ORIGIN}/`;
  const ogType = seo.type || 'website';
  const image = seo.image || HERO_IMAGE;

  out = out.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`);
  out = replaceMeta(out, /<meta\s+name="description"\s+content="[^"]*">/, 'name="description"', desc);
  out = replaceMeta(out, /<meta\s+name="robots"\s+content="[^"]*">/, 'name="robots"', robots);
  out = out.replace(/<link\s+rel="canonical"\s+href="[^"]*">/, () => `<link rel="canonical" href="${escapeHtml(canonical)}">`);
  out = replaceMeta(out, /<meta\s+property="og:type"\s+content="[^"]*">/, 'property="og:type"', ogType);
  out = replaceMeta(out, /<meta\s+property="og:title"\s+content="[^"]*">/, 'property="og:title"', title);
  out = replaceMeta(out, /<meta\s+property="og:description"\s+content="[^"]*">/, 'property="og:description"', desc);
  out = replaceMeta(out, /<meta\s+property="og:url"\s+content="[^"]*">/, 'property="og:url"', canonical);
  out = replaceMeta(out, /<meta\s+property="og:image"\s+content="[^"]*">/, 'property="og:image"', image);
  out = replaceMeta(out, /<meta\s+property="og:image:secure_url"\s+content="[^"]*">/, 'property="og:image:secure_url"', image);
  out = replaceMeta(out, /<meta\s+name="twitter:url"\s+content="[^"]*">/, 'name="twitter:url"', canonical);
  out = replaceMeta(out, /<meta\s+name="twitter:title"\s+content="[^"]*">/, 'name="twitter:title"', title);
  out = replaceMeta(out, /<meta\s+name="twitter:description"\s+content="[^"]*">/, 'name="twitter:description"', desc);
  out = replaceMeta(out, /<meta\s+name="twitter:image"\s+content="[^"]*">/, 'name="twitter:image"', image);

  const ldTags = Object.keys(schemas || {})
    .filter((id) => schemas[id])
    .map((id) => `<script type="application/ld+json" id="${escapeHtml(id)}">${JSON.stringify(schemas[id])}</script>`)
    .join('\n  ');
  if (ldTags) {
    out = out.replace('</head>', () => `  ${ldTags}\n</head>`);
  }
  return out;
}

function activateView(html, activeView) {
  let out = html;
  if (activeView !== 'home') {
    out = out.replace('<div class="view" id="view-home">', '<div class="view" id="view-home" hidden>');
  }
  if (activeView === 'shop') {
    out = out.replace('<section class="view" id="view-shop" hidden', '<section class="view" id="view-shop"');
  } else if (activeView === 'product') {
    out = out.replace('<section class="view" id="view-product" hidden', '<section class="view" id="view-product"');
  }
  return out;
}

function buildCatalogListSchema(items, name) {
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: name || 'AURA VERCEL Catalog',
    numberOfItems: items.length,
    itemListElement: items.slice(0, 24).map((p, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      url: `${SITE_ORIGIN}/product/${encodeURIComponent(p.id)}`,
      name: String(p.name || 'Product'),
      image: productImages(p, 800)[0] || HERO_IMAGE
    }))
  };
}

function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url
    }))
  };
}

function buildProductSchema(p) {
  const images = productImages(p, 900);
  const price = Math.max(1, Math.round(Number(p.price) || 0));
  const deliveryFee = Number(p.delivery) > 0 ? Math.round(Number(p.delivery)) : (price >= 1499 ? 0 : 49);
  const productUrl = `${SITE_ORIGIN}/product/${encodeURIComponent(p.id)}`;
  const nextYear = new Date(Date.now() + 365 * 86400 * 1000).toISOString().slice(0, 10);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: String(p.name || 'AURA VERCEL Product'),
    url: productUrl,
    image: images.length ? images : [HERO_IMAGE],
    description: String(p.story || p.desc || 'Shop at AURA VERCEL India.'),
    sku: String(p.id || '').toUpperCase(),
    category: String(p.category || 'Clothing'),
    brand: { '@type': 'Brand', name: 'AURA VERCEL' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: String(price),
      priceValidUntil: nextYear,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      url: productUrl,
      seller: { '@type': 'Organization', name: 'AURA VERCEL' },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', value: String(deliveryFee), currency: 'INR' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'IN' },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2, unitCode: 'DAY' },
          transitTime: { '@type': 'QuantitativeValue', minValue: 2, maxValue: 5, unitCode: 'DAY' }
        }
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'IN',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 30,
        returnMethod: 'https://schema.org/ReturnByMail',
        returnFees: 'https://schema.org/FreeReturn'
      }
    }
  };
  if (Array.isArray(p.colors) && p.colors.length) {
    schema.color = p.colors.map((c) => c && c.n).filter(Boolean).join(', ');
  }
  if (Array.isArray(p.sizes) && p.sizes.length) {
    schema.size = p.sizes.join(', ');
  }
  if (Number(p.reviews) > 0 && Number(p.rating) > 0) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: Number(p.rating).toFixed(1),
      reviewCount: Math.round(Number(p.reviews))
    };
  }
  return schema;
}

function renderSsrProductCards(items) {
  return items.slice(0, 24).map((p) => {
    const href = `/product/${encodeURIComponent(p.id)}`;
    const img = productImages(p, 520)[0] || HERO_IMAGE;
    const price = Math.max(1, Math.round(Number(p.price) || 0));
    return (
      `<article class="card">` +
        `<a class="card__media" href="${href}">` +
          `<img src="${escapeHtml(img)}" alt="${escapeHtml(p.name || 'Product')}" width="520" height="650" loading="lazy">` +
        `</a>` +
        `<div class="card__body">` +
          `<p class="card__cat">${escapeHtml(p.category || '')}</p>` +
          `<h3 class="card__title"><a href="${href}">${escapeHtml(p.name || '')}</a></h3>` +
          `<div class="card__price"><strong>${money(price)}</strong></div>` +
        `</div>` +
      `</article>`
    );
  }).join('');
}

function renderSsrProductView(p) {
  const img = productImages(p, 900)[0] || HERO_IMAGE;
  const price = Math.max(1, Math.round(Number(p.price) || 0));
  const mrp = Math.max(price, Math.round(Number(p.mrp) || price));
  return (
    `<div class="pdp__gallery"><div class="pdp__stage"><img src="${escapeHtml(img)}" alt="${escapeHtml(p.name || 'Product')}" width="900" height="1100"></div></div>` +
    `<div class="pdp__info">` +
      `<p class="eyebrow">${escapeHtml(p.category || 'AURA VERCEL')}</p>` +
      `<h1 class="pdp__title" id="productTitle">${escapeHtml(p.name || '')}</h1>` +
      `<div class="pdp__price"><strong>${money(price)}</strong>${mrp > price ? ` <del>${money(mrp)}</del>` : ''}</div>` +
      `<p class="pdp__desc">${escapeHtml(p.story || p.desc || '')}</p>` +
      `<p><a class="btn btn--primary" href="/shop">Browse all products</a></p>` +
    `</div>`
  );
}

module.exports = async function handler(req, res) {
  let html = getTemplate();
  const parsedUrl = new URL(req.url || '/', SITE_ORIGIN);
  const rawRoute = (req.query && req.query.route) ? String(req.query.route) : parsedUrl.pathname;
  const cleanPath = rawRoute.replace(/^\/+|\/+$/g, '');
  const seg = cleanPath.split('/').filter(Boolean);
  const section = seg[0] || '';
  const params = parsedUrl.searchParams;

  let statusCode = 200;
  let cacheable = true;

  if (section === 'checkout' || section === 'buy-now' || section === 'orders' || section === 'order' || section === 'help') {
    cacheable = false;
    html = injectHeadSeo(html, {
      title: 'AURA VERCEL — Storefront',
      robots: 'noindex, nofollow',
      canonical: `${SITE_ORIGIN}/${section}`
    }, {});
  } else if (section === 'product' && seg[1]) {
    const id = decodeURIComponent(seg[1]);
    const { status, doc } = await fetchDoc(`products/${encodeURIComponent(id)}`);
    if (status === 404) {
      statusCode = 404;
      cacheable = false;
      html = activateView(html, 'shop');
      html = injectHeadSeo(html, {
        title: 'Product not found — AURA VERCEL',
        description: 'This product is no longer available. Browse the latest streetwear, shoes, bags and lifestyle drops at AURA VERCEL.',
        robots: 'noindex, follow',
        canonical: `${SITE_ORIGIN}/shop`
      }, {});
    } else if (doc) {
      const cat = String(doc.category || 'Shop');
      const productUrl = `${SITE_ORIGIN}/product/${encodeURIComponent(doc.id)}`;
      const primaryImg = productImages(doc, 1200)[0] || HERO_IMAGE;
      html = activateView(html, 'product');
      html = html.replace('<div class="container pdp" id="productView"></div>', () => `<div class="container pdp" id="productView">${renderSsrProductView(doc)}</div>`);
      html = injectHeadSeo(html, {
        title: `${doc.name || 'Product'} (${cat}) — Buy Online at AURA VERCEL`,
        description: String(doc.desc || doc.story || `Shop ${doc.name} at AURA VERCEL India with free shipping over ₹1,499 and 30-day returns.`).slice(0, 155),
        canonical: productUrl,
        type: 'product',
        image: primaryImg
      }, {
        'product-schema': buildProductSchema(doc),
        'breadcrumb-schema': buildBreadcrumbSchema([
          { name: 'Home', url: `${SITE_ORIGIN}/` },
          { name: 'Shop', url: `${SITE_ORIGIN}/shop` },
          { name: cat, url: `${SITE_ORIGIN}/shop?cat=${encodeURIComponent(cat)}` },
          { name: String(doc.name || 'Product'), url: productUrl }
        ])
      });
    }
  } else if (section === 'shop') {
    const [products, categories, collections] = await Promise.all([
      fetchCollection('products'),
      fetchCollection('categories'),
      fetchCollection('collections')
    ]);
    const q = (params.get('q') || '').trim();
    const colId = (params.get('collection') || '').trim();
    const catName = (params.get('cat') || '').trim();
    const sort = (params.get('sort') || '').trim();
    const chosen = colId ? (categories.find((c) => c.id === colId) || collections.find((c) => c.id === colId)) : null;

    let list = products.slice();
    if (chosen && Array.isArray(chosen.productIds)) {
      const idSet = new Set(chosen.productIds.map(String));
      list = list.filter((p) => idSet.has(p.id));
    }
    if (catName) list = list.filter((p) => String(p.category || '') === catName);
    if (q) {
      const ql = q.toLowerCase();
      list = list.filter((p) => `${p.name || ''} ${p.category || ''} ${p.desc || ''}`.toLowerCase().includes(ql));
    }
    if (sort === 'popular') list.sort((a, b) => (Number(b.sold) || 0) - (Number(a.sold) || 0));
    else if (sort === 'rating') list.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));

    let title = 'Shop streetwear, clothing, sneakers, bags & lifestyle — AURA VERCEL';
    let heading = 'Shop all';
    let canonical = `${SITE_ORIGIN}/shop`;
    if (q) {
      title = `Search “${q}” — AURA VERCEL`;
      heading = `Results for “${q}”`;
      canonical = `${SITE_ORIGIN}/shop?q=${encodeURIComponent(q)}`;
    } else if (chosen) {
      title = `${chosen.name} — Shop at AURA VERCEL`;
      heading = chosen.name;
      canonical = `${SITE_ORIGIN}/shop?collection=${encodeURIComponent(chosen.id)}`;
    } else if (catName) {
      title = `${catName} — Shop at AURA VERCEL`;
      heading = catName;
      canonical = `${SITE_ORIGIN}/shop?cat=${encodeURIComponent(catName)}`;
    }

    const crumbs = [{ name: 'Home', url: `${SITE_ORIGIN}/` }, { name: 'Shop', url: `${SITE_ORIGIN}/shop` }];
    if (chosen || catName) crumbs.push({ name: heading, url: canonical });

    html = activateView(html, 'shop');
    html = html.replace('<h1 id="shopTitle">Shop all</h1>', () => `<h1 id="shopTitle">${escapeHtml(heading)}</h1>`);
    if (list.length) {
      html = html.replace(
        '<div class="product-grid product-grid--shop" id="shopGrid" aria-live="polite"></div>',
        () => `<div class="product-grid product-grid--shop" id="shopGrid" aria-live="polite">${renderSsrProductCards(list)}</div>`
      );
    }
    html = injectHeadSeo(html, {
      title,
      description: `Browse ${heading} at AURA VERCEL India: streetwear, everyday clothing, footwear, bags, accessories and beauty with free shipping over ₹1,499.`,
      canonical
    }, {
      'breadcrumb-schema': buildBreadcrumbSchema(crumbs),
      'catalog-schema': buildCatalogListSchema(list, heading)
    });
  } else {
    const [products, categories, bannerRes] = await Promise.all([
      fetchCollection('products'),
      fetchCollection('categories'),
      fetchDoc('settings/banner')
    ]);
    const banner = bannerRes && bannerRes.doc ? bannerRes.doc : null;
    if (categories.length) {
      const catLinks = categories.map((c) => {
        const href = `/shop?collection=${encodeURIComponent(c.id)}`;
        const img = resolveImg(String(c.img || ''), 520) || HERO_IMAGE;
        return `<a class="cat-card" href="${href}"><img src="${escapeHtml(img)}" alt="${escapeHtml(c.name || 'Category')}" width="520" height="650" loading="lazy"><span class="cat-card__label"><strong>${escapeHtml(c.name || '')}</strong></span></a>`;
      }).join('');
      html = html.replace('<div class="cat-grid" id="catGrid"></div>', () => `<div class="cat-grid" id="catGrid">${catLinks}</div>`);
    }
    if (products.length) {
      html = html.replace(
        '<div class="product-grid" id="trendingGrid" aria-live="polite"></div>',
        () => `<div class="product-grid" id="trendingGrid" aria-live="polite">${renderSsrProductCards(products.slice(0, 8))}</div>`
      );
    }
    html = injectHeadSeo(html, {
      canonical: `${SITE_ORIGIN}/`,
      image: banner && banner.image ? resolveImg(String(banner.image), 1200) : HERO_IMAGE
    }, {
      'catalog-schema': buildCatalogListSchema(products, 'AURA VERCEL Featured Catalog')
    });
  }

  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', cacheable ? 'public, s-maxage=300, stale-while-revalidate=3600' : 'no-store');
  res.end(html);
};
