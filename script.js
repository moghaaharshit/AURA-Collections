/* ==========================================================================
   AURA VERCEL — Shop the vibe. Love the style.
   Vanilla JS storefront: catalog, cart, wishlist, search, filters,
   product detail, checkout and order confirmation.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     1. Catalog
  --------------------------------------------------------------------- */
  const U = (id, w) => 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 760) + '&q=78';

  /* Starter catalog — only the studio's "Import starter catalog" button uses this. */
  const STARTER_CATALOG = [
    {
      id: 'bz-01', name: 'Cloud Nine Oversized Tee', category: 'Apparel',
      price: 1299, mrp: 1999, rating: 4.8, reviews: 324, sold: 2310,
      badge: 'Bestseller', badgeType: 'best', createdAt: 14,
      desc: 'Heavyweight 240 GSM cotton with a dropped shoulder and a boxy, lived-in fit.',
      story: 'Our signature Cloud Nine tee is cut from 240 GSM combed cotton that gets softer with every wash. Dropped shoulders, a boxy body and a ribbed neckline that keeps its shape — the one you will reach for on repeat.',
      img: ['1521572163474-6864f9cf17ab', '1583743814966-8936f5b7be1a', '1618354691373-d851c5c3a990'],
      colors: [{ n: 'Cream', h: '#F0E7D8' }, { n: 'Onyx', h: '#171717' }, { n: 'Lilac', h: '#C9BCF7' }],
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'bz-02', name: 'Cloud Street Sweatshirt', category: 'Apparel',
      price: 2499, mrp: 3999, rating: 4.9, reviews: 512, sold: 3180,
      badge: 'Trending', badgeType: 'trending', createdAt: 9,
      desc: 'Heavyweight brushed fleece crewneck with a relaxed, boxy cut and tonal embroidery.',
      story: 'Built from 420 GSM brushed cotton fleece with a ribbed crewneck and tonal AURA VERCEL embroidery at the chest. Dropped shoulders and a slightly boxy body keep the silhouette modern without losing the comfort.',
      img: ['1620799140408-edc6dcb6d633', '1556821840-3a63f95609a7', '1523381210434-271e8be1f52b'],
      colors: [{ n: 'Cream', h: '#F0E7D8' }, { n: 'Onyx', h: '#171717' }, { n: 'Lilac', h: '#C9BCF7' }],
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'bz-03', name: 'Vibe Check Graphic Tee', category: 'Apparel',
      price: 999, mrp: 1499, rating: 4.7, reviews: 208, sold: 1420,
      badge: 'New', badgeType: 'new', createdAt: 2,
      desc: 'Puff-print graphic tee in a relaxed fit with a water-based ink finish.',
      story: 'A relaxed everyday tee with a raised puff-print graphic and a soft-hand water-based ink finish. Pre-shrunk cotton means the fit you buy is the fit you keep.',
      img: ['1576566588028-4147f3842f27', '1503341504253-dff4815485f1', '1618354691373-d851c5c3a990'],
      colors: [{ n: 'White', h: '#FFFFFF' }, { n: 'Onyx', h: '#171717' }, { n: 'Sunset', h: '#FF7849' }],
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: 'bz-04', name: 'Midnight Moto Jacket', category: 'Apparel',
      price: 3199, mrp: 4999, rating: 4.8, reviews: 146, sold: 860,
      badge: 'Limited', badgeType: 'new', createdAt: 18,
      desc: 'Buttery faux-leather moto jacket with an asymmetric zip and matte hardware.',
      story: 'A cropped moto jacket in butter-soft faux leather. Asymmetric zip, notched lapels and matte gunmetal hardware. Cut to hit just above the waist so it layers over everything.',
      img: ['1551028719-00167b16eac5', '1591047139829-d91aecb6caea', '1523381210434-271e8be1f52b'],
      colors: [{ n: 'Espresso', h: '#4B3628' }, { n: 'Sand', h: '#DCC9B0' }],
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'bz-05', name: 'Terracotta Bomber Jacket', category: 'Apparel',
      price: 4499, mrp: 6999, rating: 4.6, reviews: 98, sold: 510,
      badge: 'New', badgeType: 'new', createdAt: 4,
      desc: 'Lightweight bomber in a warm terracotta with ribbed trims and a satin lining.',
      story: 'A clean, collarless bomber in a water-resistant matte shell. Ribbed cuffs and hem, satin lining and a warm terracotta tone that lifts every neutral outfit.',
      img: ['1591047139829-d91aecb6caea', '1551028719-00167b16eac5', '1475178626620-a4d074967452'],
      colors: [{ n: 'Onyx', h: '#171717' }, { n: 'Cream', h: '#F0E7D8' }],
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'bz-06', name: 'Retro Wash Straight Denim', category: 'Apparel',
      price: 2899, mrp: 4299, rating: 4.7, reviews: 174, sold: 990,
      badge: '', badgeType: '', createdAt: 30,
      desc: 'Mid-wash straight-leg denim with a vintage fade and a clean hem.',
      story: 'A straight-leg jean in rigid mid-wash denim with an authentic vintage fade. Sits at the natural waist, falls clean over sneakers and holds its shape all day.',
      img: ['1475178626620-a4d074967452', '1544022613-e87ca75a784a', '1541099649105-f69ad21f3246'],
      colors: [{ n: 'Denim', h: '#5E7EA8' }, { n: 'Washed Black', h: '#3A3A3A' }],
      sizes: ['28', '30', '32', '34', '36']
    },
    {
      id: 'bz-07', name: 'Off-Duty Distressed Denim', category: 'Apparel',
      price: 2199, mrp: 3299, rating: 4.5, reviews: 231, sold: 1180,
      badge: 'Bestseller', badgeType: 'best', createdAt: 21,
      desc: 'Relaxed denim with hand-finished distressing and a faded vintage wash.',
      story: 'Relaxed through the leg with hand-finished distressing at the knee. A faded vintage wash and a hint of stretch mean it feels broken-in from the first wear.',
      img: ['1541099649105-f69ad21f3246', '1544022613-e87ca75a784a', '1475178626620-a4d074967452'],
      colors: [{ n: 'Indigo', h: '#3E5C86' }, { n: 'Washed Black', h: '#3A3A3A' }],
      sizes: ['26', '28', '30', '32', '34', '36']
    },
    {
      id: 'bz-08', name: 'Hype Runner Sneakers', category: 'Footwear',
      price: 3999, mrp: 5999, rating: 4.8, reviews: 689, sold: 4210,
      badge: 'Bestseller', badgeType: 'best', createdAt: 11,
      desc: 'Chunky performance runners with a sculpted midsole and breathable mesh.',
      story: 'A statement runner with a sculpted foam midsole, breathable engineered mesh upper and reflective heel detailing. Light enough for all-day wear, loud enough to finish the fit.',
      img: ['1542291026-7eec264c27ff', '1549298916-b41d501d3772', '1560343090-f0409e92791a'],
      colors: [{ n: 'Solar Red', h: '#E5443C' }, { n: 'Triple White', h: '#F4F1EC' }, { n: 'Onyx', h: '#171717' }],
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11']
    },
    {
      id: 'bz-09', name: 'Court Classic Sneakers', category: 'Footwear',
      price: 2799, mrp: 3999, rating: 4.7, reviews: 421, sold: 2640,
      badge: '', badgeType: '', createdAt: 26,
      desc: 'Low-top leather sneakers with a cupsole and tonal stitching.',
      story: 'The clean court sneaker, done properly. Smooth leather upper, cushioned cupsole and tonal stitching that works with denim, tailoring, everything.',
      img: ['1600185365483-26d7a4cc7519', '1491553895911-0055eca6402d', '1549298916-b41d501d3772'],
      colors: [{ n: 'Triple White', h: '#F4F1EC' }, { n: 'Cream', h: '#E8DDC9' }],
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10']
    },
    {
      id: 'bz-10', name: 'Daybreak Chunky Trainers', category: 'Footwear',
      price: 3499, mrp: 4899, rating: 4.6, reviews: 287, sold: 1310,
      badge: 'New', badgeType: 'new', createdAt: 3,
      desc: 'Retro-futuristic trainers on an exaggerated EVA platform.',
      story: 'Layered suede and mesh panels on an exaggerated EVA platform. Cushioned insole and a padded collar keep the chunk feeling light.',
      img: ['1595950653106-6c9ebd614d3a', '1560343090-f0409e92791a', '1549298916-b41d501d3772'],
      colors: [{ n: 'Sand', h: '#DCC9B0' }, { n: 'Grey', h: '#9A9A9A' }, { n: 'Lilac', h: '#C9BCF7' }],
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11']
    },
    {
      id: 'bz-11', name: 'Everyday Low-Top Sneakers', category: 'Footwear',
      price: 1899, mrp: 2699, rating: 4.5, reviews: 356, sold: 1980,
      badge: '', badgeType: '', createdAt: 34,
      desc: 'Clean leather low-tops with a cushioned insole and vulcanised sole.',
      story: 'A clean leather low-top with a cushioned insole and vulcanised rubber sole. The kind of sneaker that goes with everything and only looks better with wear.',
      img: ['1549298916-b41d501d3772', '1491553895911-0055eca6402d', '1560343090-f0409e92791a'],
      colors: [{ n: 'Cream', h: '#EFE6D6' }, { n: 'Onyx', h: '#171717' }, { n: 'Sage', h: '#A9B49B' }],
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10']
    },
    {
      id: 'bz-12', name: 'City Pack Backpack', category: 'Bags',
      price: 2299, mrp: 3499, rating: 4.7, reviews: 312, sold: 1760,
      badge: '', badgeType: '', createdAt: 17,
      desc: 'Water-resistant 22L daypack with a padded laptop sleeve.',
      story: 'A 22 litre daypack in water-resistant recycled nylon. Padded 15-inch laptop sleeve, quick-access front pocket and a back panel that breathes on long commutes.',
      img: ['1553062407-98eeb64c6a62', '1584917865442-de89df76afd3', '1548036328-c9fa89d128fa'],
      colors: [{ n: 'Onyx', h: '#171717' }, { n: 'Sage', h: '#A9B49B' }],
      sizes: null
    },
    {
      id: 'bz-13', name: 'Bougie Mini Shoulder Bag', category: 'Bags',
      price: 2699, mrp: 3999, rating: 4.8, reviews: 188, sold: 1120,
      badge: 'Trending', badgeType: 'trending', createdAt: 7,
      desc: 'Quilted mini shoulder bag with a chain strap and gold hardware.',
      story: 'Small bag, main character energy. Quilted vegan leather, a chain-and-leather shoulder strap and brushed gold hardware. Fits your phone, cardholder and lipstick — nothing more.',
      img: ['1548036328-c9fa89d128fa', '1590874103328-eac38a683ce7', '1584917865442-de89df76afd3'],
      colors: [{ n: 'Onyx', h: '#171717' }, { n: 'Rose', h: '#E9B8C4' }, { n: 'Espresso', h: '#4B3628' }],
      sizes: null
    },
    {
      id: 'bz-14', name: 'Studio Top-Handle Bag', category: 'Bags',
      price: 1799, mrp: 2599, rating: 4.6, reviews: 142, sold: 760,
      badge: '', badgeType: '', createdAt: 29,
      desc: 'Structured top-handle bag in glossy vegan leather with a detachable strap.',
      story: 'A structured top-handle bag with a glossy finish and room for the daily essentials. Comes with a detachable crossbody strap so you can switch the mood in seconds.',
      img: ['1584917865442-de89df76afd3', '1590874103328-eac38a683ce7', '1548036328-c9fa89d128fa'],
      colors: [{ n: 'Cream', h: '#EFE6D6' }, { n: 'Onyx', h: '#171717' }],
      sizes: null
    },
    {
      id: 'bz-15', name: 'Aurora Chrono Watch', category: 'Accessories',
      price: 4299, mrp: 6499, rating: 4.9, reviews: 207, sold: 980,
      badge: 'Bestseller', badgeType: 'best', createdAt: 23,
      desc: 'Sapphire-glass chronograph on a brushed stainless steel bracelet.',
      story: 'A 40mm chronograph with a brushed stainless case, sapphire crystal glass and 50m water resistance. Japanese quartz movement and a bracelet you can size at home.',
      img: ['1523170335258-f5ed11844a49', '1524805444758-089113d48a6d', '1434056886845-dac89ffe9b56'],
      colors: [{ n: 'Silver', h: '#C9CCD1' }, { n: 'Gold', h: '#D8B26A' }, { n: 'Onyx', h: '#171717' }],
      sizes: null
    },
    {
      id: 'bz-16', name: 'Noir Minimal Watch', category: 'Accessories',
      price: 3199, mrp: 4799, rating: 4.7, reviews: 163, sold: 720,
      badge: '', badgeType: '', createdAt: 40,
      desc: 'Ultra-slim 36mm watch with a matte black dial and leather strap.',
      story: 'A 36mm ultra-slim case with a matte black dial, minimalist indices and a soft Italian leather strap. Quiet, precise and easy to wear every day.',
      img: ['1524805444758-089113d48a6d', '1434056886845-dac89ffe9b56', '1523170335258-f5ed11844a49'],
      colors: [{ n: 'Onyx', h: '#171717' }, { n: 'Espresso', h: '#4B3628' }],
      sizes: null
    },
    {
      id: 'bz-17', name: 'Sunburst Shades', category: 'Accessories',
      price: 1299, mrp: 1999, rating: 4.6, reviews: 274, sold: 1640,
      badge: 'Bestseller', badgeType: 'best', createdAt: 13,
      desc: 'Acetate sunglasses with UV400 gradient lenses.',
      story: 'Hand-finished acetate frames with UV400 gradient lenses and stainless spring hinges. Comes with a soft microfibre pouch that lives in your bag.',
      img: ['1511499767150-a48a237f0083', '1572635196237-14b3f281503f', '1577803645773-f96470509666'],
      colors: [{ n: 'Tortoise', h: '#8A5A32' }, { n: 'Onyx', h: '#171717' }],
      sizes: null
    },
    {
      id: 'bz-18', name: 'Retro Round Sunglasses', category: 'Accessories',
      price: 1499, mrp: 2299, rating: 4.5, reviews: 119, sold: 540,
      badge: 'New', badgeType: 'new', createdAt: 1,
      desc: 'Slim round frames with a metal bridge and tinted lenses.',
      story: 'Seventies-inspired round frames with a slim metal bridge and tinted nylon lenses. Light on the face, heavy on personality.',
      img: ['1572635196237-14b3f281503f', '1577803645773-f96470509666', '1511499767150-a48a237f0083'],
      colors: [{ n: 'Gold', h: '#D8B26A' }, { n: 'Silver', h: '#C9CCD1' }],
      sizes: null
    },
    {
      id: 'bz-19', name: 'Studio Cap', category: 'Accessories',
      price: 899, mrp: 1299, rating: 4.6, reviews: 198, sold: 1230,
      badge: '', badgeType: '', createdAt: 32,
      desc: 'Washed cotton six-panel cap with tonal AURA VERCEL embroidery.',
      story: 'A six-panel washed cotton cap with an adjustable metal buckle and tonal AURA VERCEL embroidery. Low profile, broken-in from day one.',
      img: ['1588850561407-ed78c282e89b', '1521369909029-2afed882baee'],
      colors: [{ n: 'Cream', h: '#EFE6D6' }, { n: 'Onyx', h: '#171717' }, { n: 'Sunset', h: '#FF7849' }],
      sizes: null
    },
    {
      id: 'bz-20', name: 'Gold Layer Necklace', category: 'Accessories',
      price: 1699, mrp: 2499, rating: 4.8, reviews: 233, sold: 1410,
      badge: '', badgeType: '', createdAt: 19,
      desc: '18k gold-plated double chain with a freshwater pearl detail.',
      story: 'A double-layer chain in 18k gold plating with a single freshwater pearl. Tarnish-resistant, hypoallergenic and made to be layered.',
      img: ['1611652022419-a9419f74343d', '1515562141207-7a88fb7ce338', '1599643478518-a784e5dc4c8f'],
      colors: [{ n: 'Gold', h: '#D8B26A' }, { n: 'Silver', h: '#C9CCD1' }],
      sizes: null
    },
    {
      id: 'bz-21', name: 'Solstice Eau de Parfum', category: 'Beauty',
      price: 2499, mrp: 3499, rating: 4.8, reviews: 301, sold: 1590,
      badge: 'Trending', badgeType: 'trending', createdAt: 6,
      desc: 'Amber, neroli and warm cedar. A 50ml parfum that lasts all day.',
      story: 'Sun-warmed amber and neroli over a base of cedar and musk. A 50ml eau de parfum with 20% concentration, blended in India and made to linger.',
      img: ['1592945403244-b3fbafd7f539', '1541643600914-78b084683601', '1585386959984-a4155224a1ad'],
      colors: [{ n: '50ml', h: '#E3CDA4' }],
      sizes: null
    },
    {
      id: 'bz-22', name: 'Bloom Body Mist', category: 'Beauty',
      price: 899, mrp: 1299, rating: 4.5, reviews: 176, sold: 870,
      badge: 'New', badgeType: 'new', createdAt: 5,
      desc: 'Peony and white musk body mist in a 150ml glass bottle.',
      story: 'Fresh peony, pear and white musk in a lightweight body mist. Layer it under Solstice for a longer-wearing signature.',
      img: ['1541643600914-78b084683601', '1585386959984-a4155224a1ad', '1592945403244-b3fbafd7f539'],
      colors: [{ n: '150ml', h: '#F3D9E4' }],
      sizes: null
    }
  ];

  /* The storefront starts empty: nothing shows until it is added in the studio. */
  const PRODUCTS = [];
  const TRENDING_IDS = [];
  const BEST_IDS = [];
  const NEW_IDS = [];
  const FLASH_IDS = [];

  /* ---------------------------------------------------------------------
     1b. Backend config — Firebase (auth + Firestore) and Cloudinary
  --------------------------------------------------------------------- */
  const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyAbBjqG9Dkf_VEftMjTRXRs-BFF32odFEg',
    authDomain: 'aura-vercel.firebaseapp.com',
    projectId: 'aura-vercel',
    storageBucket: 'aura-vercel.firebasestorage.app',
    messagingSenderId: '933138083857',
    appId: '1:933138083857:web:8a6e38329b14258eee81b0'
  };
  /* Unsigned uploads: the Cloudinary API secret never reaches the browser, so it must
     never be added here (this file is served publicly). */
  const CLOUDINARY = {
    cloudName: 'diavzcw31',
    /* Cloudinary preset names are case-sensitive. The console may store "Aura Vercel"
       with an underscore, so both spellings are tried before giving up. */
    uploadPresets: ['Aura Vercel', 'Aura_Vercel'],
    uploadPreset: 'Aura Vercel'
  };
  const ADMIN_PASSWORD = 'vanshmogha@123';
  const FREE_SHIPPING = 1499;
  /* Completed orders are removed from Firestore this long after they were marked completed. */
  const ORDER_PURGE_HOURS = 24;
  /* A shopper keeps seeing a completed order in “My orders” for this long after completion. */
  const ORDER_HISTORY_DAYS = 7;
  const PROMO_CODE = 'AURA10';
  const MAX_QTY = 10;

  const INFO = {
    shipping: {
      title: 'Shipping & delivery',
      body: [
        'Orders are dispatched from our Bengaluru studio within 48 hours, Monday to Saturday.',
        'Standard delivery takes 2–4 business days across metros and 4–7 days for the rest of India.',
        'Shipping is free on all orders over ₹1,499. Below that, a flat ₹49 delivery fee applies.',
        'Every order ships with tracking, sent to your email and phone as soon as it leaves us.'
      ]
    },
    returns: {
      title: 'Returns & exchanges',
      body: [
        'Changed your mind? You have 30 days from delivery to return unused items in original condition.',
        'Start a return from your confirmation email or write to hello@auravercel.in with your order ID.',
        'Exchanges for a different size are free, once per order. Refunds land within 5–7 business days.',
        'Sale items are eligible for exchange or store credit within 14 days.'
      ]
    },
    'size-guide': {
      title: 'Size guide',
      body: [
        'Tops: S 36–38in chest, M 38–40in, L 40–42in, XL 42–44in, XXL 44–46in. Boxy fits run slightly large — size down for a closer fit.',
        'Bottoms: 26–36 waist in inches, high-rise wide leg. Inside leg 30in across all sizes.',
        'Footwear: true to size. If you are between sizes or have a wider foot, take the next size up.',
        'Bags and accessories are one size. Still unsure? Message our team and we will measure the exact piece for you.'
      ]
    },
    faq: {
      title: 'Frequently asked questions',
      body: [
        'How long does delivery take? 2–4 days in metros, 4–7 days elsewhere, dispatched within 48 hours.',
        'Do you ship internationally? Not yet — India only for now.',
        'Is cash on delivery available? Yes, on every order up to ₹10,000 with no extra fee.',
        'How do I use my 10% code? Add AURA10 at cart or checkout. One use per order.',
        'Can I change my order? Email us within 2 hours of placing it and we will do our best.'
      ]
    },
    track: {
      title: 'Track your order',
      body: [
        'Once your order is dispatched, the tracking link is emailed to you automatically.',
        'You can also reply to your order confirmation email with your order ID and we will send the latest status.',
        'Demo note: this storefront does not connect to a courier, so no live tracking is available here.'
      ]
    },
    story: {
      title: 'Our story',
      body: [
        'AURA VERCEL started in 2023 with 40 oversized tees and one rule: never make anything boring.',
        'We design in Bengaluru, produce in small runs with partner units in Tiruppur and Noida, and restock only what people actually love.',
        'No seasonal treadmill. No endless colourways. Just well-made pieces with a point of view — and a wink.',
        'Shop the vibe. Love the style.'
      ]
    },
    sustainability: {
      title: 'Sustainability',
      body: [
        'Small runs mean less waste. We produce to demand and only restock proven pieces.',
        'Our tees and hoodies use organic or Better Cotton Initiative cotton; trims are recycled where possible.',
        'Packaging is plastic-free: recycled kraft mailers, paper tape and a compostable inner bag.',
        'We are not perfect. Every year we publish what changed and what still needs work.'
      ]
    },
    careers: {
      title: 'Careers',
      body: [
        'We are a small team of 14 designers, marketers and operators in Bengaluru.',
        'We hire for taste, speed and ownership — not job titles.',
        'Open roles this quarter: content creator, customer experience associate, production intern.',
        'Send work you are proud of to careers@auravercel.in. No cover letter needed.'
      ]
    },
    press: {
      title: 'Press',
      body: [
        'For interviews, samples and campaign assets, write to press@auravercel.in.',
        'Recent coverage: Vogue India (Emerging Labels), Grazia (Street Style Report), Elle (Drop 04 review).',
        'Brand assets and founder imagery are available on request.'
      ]
    },
    contact: {
      title: 'Talk to us',
      body: [
        'Email: hello@auravercel.in — we reply within one business day.',
        'Call or WhatsApp: +91 90000 12345, Monday to Saturday, 9am–9pm IST.',
        'Studio: 4th Floor, Randhir House, Indiranagar, Bengaluru 560038. Visits by appointment.',
        'Order issues? Include your AUR order ID so we can move fast.'
      ]
    },
    privacy: {
      title: 'Privacy policy',
      body: [
        'We collect only what we need to fulfil your order: name, contact details and delivery address.',
        'Your data is never sold. Payment details are handled by our payment partner and never stored on our servers.',
        'Cart and wishlist preferences live in your own browser storage and can be cleared at any time.',
        'This demo storefront keeps all data on your device — nothing is transmitted to a server.'
      ]
    },
    terms: {
      title: 'Terms of service',
      body: [
        'By shopping with AURA VERCEL you agree to provide accurate delivery information.',
        'Prices are in Indian Rupees and include applicable GST.',
        'This storefront is a demonstration: orders are simulated locally and no payment is captured.',
        'For the full commercial terms, contact hello@auravercel.in.'
      ]
    },
    cookies: {
      title: 'Cookie notice',
      body: [
        'We use a small amount of local storage to remember your bag, wishlist and applied promo code.',
        'No advertising or third-party tracking cookies are set by this storefront.',
        'Clearing your browser data removes your saved bag and wishlist.'
      ]
    }
  };

  /* ---------------------------------------------------------------------
     2. Helpers
  --------------------------------------------------------------------- */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const money = (value) => '₹' + Math.round(value).toLocaleString('en-IN');
  const pct = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100);
  const clamp = (n, min, max) => Math.min(Math.max(n, min), max);
  const pad2 = (n) => String(n).padStart(2, '0');
  const debounce = (fn, wait) => {
    let t;
    return function () {
      const args = arguments;
      clearTimeout(t);
      t = setTimeout(() => fn.apply(null, args), wait);
    };
  };
  const escapeHtml = (str) => String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem('buuzo_' + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (err) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem('buuzo_' + key, JSON.stringify(value));
      } catch (err) {
        /* storage may be unavailable — the app keeps working in memory */
      }
    }
  };

  const productById = (id) => PRODUCTS.find((p) => p.id === id);
  /* Category names that actually exist in the store — from products and from the studio. */
  function adminCategoryNames() {
    return categories.map((c) => c.name).filter(Boolean);
  }
  function storefrontCategories() {
    const names = PRODUCTS.map((p) => p.category).filter(Boolean).concat(categories.map((c) => c.name));
    const seen = {};
    return names.filter((name) => {
      if (seen[name]) return false;
      seen[name] = true;
      return true;
    });
  }
  const imgSrc = (src, width) => (/^https?:\/\//i.test(String(src || '')) ? String(src) : U(src, width || 760));
  const imgUrl = (product, index, width) => imgSrc(product.img[index] || product.img[0], width || 760);

  /* Colour-linked images and size-linked prices */
  const colorImageList = (product, color) => {
    const map = product.colorImages || {};
    if (map[color] && map[color].length) return map[color];
    const first = product.colors && product.colors[0];
    if (first && first.n === color && product.img && product.img.length) return product.img;
    return null;
  };

  const galleryEntries = (product) => {
    const entries = [];
    const colors = product.colors || [];
    colors.forEach((c) => {
      const list = colorImageList(product, c.n) || [];
      list.forEach((src) => entries.push({ src: src, color: c.n }));
    });
    if (!entries.length) {
      (product.img || []).forEach((src) => entries.push({ src: src, color: defaultColor(product) }));
    }
    return entries;
  };

  const unitPrice = (product, size) => {
    const map = product.sizePrices || {};
    const value = Number(map[size]);
    return value > 0 ? value : product.price;
  };

  const unitMrp = (product, size) => {
    const price = unitPrice(product, size);
    if (!product.mrp || product.mrp <= price) return product.mrp || price;
    if (price === product.price) return product.mrp;
    return Math.round(price * (product.mrp / product.price));
  };
  const starMarkup = (rating, cls) => {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      const icon = rating >= i - 0.25 ? 'fa-solid fa-star' : rating >= i - 0.75 ? 'fa-solid fa-star-half-stroke' : 'fa-regular fa-star';
      html += '<i class="' + icon + '" aria-hidden="true"></i>';
    }
    return '<span class="stars ' + (cls || '') + '" aria-hidden="true">' + html + '</span>';
  };

  /* ---------------------------------------------------------------------
     3. State
  --------------------------------------------------------------------- */
  const state = {
    cart: Array.isArray(store.get('cart', [])) ? store.get('cart', []) : [],
    wishlist: Array.isArray(store.get('wishlist', [])) ? store.get('wishlist', []) : [],
    promo: store.get('promo', '') || '',
    filters: { cats: [], maxPrice: 5000, rating: false, sale: false, q: '' },
    sort: 'featured',
    lastOrder: store.get('lastOrder', null),
    orderIds: Array.isArray(store.get('orderIds', [])) ? store.get('orderIds', []) : [],
    ordersCache: store.get('ordersCache', {}) || {},
    customerEmail: store.get('customerEmail', '') || '',
    buyNow: null,
    checkoutMode: 'cart'
  };

  const views = ['home', 'shop', 'product', 'checkout', 'order', 'orders'];
  const cartKey = (id, size, color) => id + '|' + (size || '-') + '|' + (color || '-');
  const getProduct = (id) => productById(id);
  const defaultSize = (p) => (p.sizes ? p.sizes[Math.min(1, p.sizes.length - 1)] : '');
  const defaultColor = (p) => (p.colors && p.colors.length ? p.colors[0].n : '');

  /* ---------------------------------------------------------------------
     4. Cart & wishlist engine
  --------------------------------------------------------------------- */
  function saveCart() {
    store.set('cart', state.cart);
    updateBadges();
    renderCart();
    renderCheckoutSummary();
  }

  function addToCart(id, qty, size, color) {
    if (!authUser) {
      return requireAuth('Sign in with Google to add items to your bag.', () => addToCart(id, qty, size, color));
    }
    const p = getProduct(id);
    if (!p) return false;
    qty = clamp(Number(qty) || 1, 1, MAX_QTY);
    const s = size === undefined || size === null ? defaultSize(p) : size;
    const c = color === undefined || color === null ? defaultColor(p) : color;
    const key = cartKey(id, s, c);
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty = clamp(existing.qty + qty, 1, MAX_QTY);
    } else {
      state.cart.push({ key, id, qty, size: s, color: c });
    }
    saveCart();
    pulseCartIcon();
    const variant = [s, c].filter(Boolean).join(' · ');
    toast('Added to bag — ' + escapeHtml(p.name) + (variant ? ' (' + escapeHtml(variant) + ')' : ''), {
      actionLabel: 'View bag',
      onAction: () => openDrawer('cart')
    });
    return true;
  }

  function changeQty(key, delta) {
    const item = state.cart.find((i) => i.key === key);
    if (!item) return;
    item.qty = clamp(item.qty + delta, 0, MAX_QTY);
    if (item.qty === 0) {
      state.cart = state.cart.filter((i) => i.key !== key);
    }
    saveCart();
  }

  function removeFromCart(key) {
    state.cart = state.cart.filter((i) => i.key !== key);
    saveCart();
    toast('Removed from your bag', { warn: true });
  }

  function checkoutItems() {
    if (state.checkoutMode === 'buy' && state.buyNow) return [state.buyNow];
    return state.cart;
  }
  function isBuyNowCheckout() {
    return state.checkoutMode === 'buy' && !!state.buyNow;
  }
  function cartTotals(items) {
    const list = items || state.cart;
    let subtotal = 0;
    let mrpTotal = 0;
    let count = 0;
    list.forEach((item) => {
      const p = getProduct(item.id);
      if (!p) return;
      subtotal += unitPrice(p, item.size) * item.qty;
      mrpTotal += unitMrp(p, item.size) * item.qty;
      count += item.qty;
    });
    const standardDelivery = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : 49;
    /* Product-specific delivery charges: added once per distinct product in the bag. */
    let productDelivery = 0;
    const chargedProducts = [];
    list.forEach((item) => {
      const p = getProduct(item.id);
      if (!p || !(Number(p.delivery) > 0) || chargedProducts.indexOf(item.id) > -1) return;
      chargedProducts.push(item.id);
      productDelivery += Math.round(Number(p.delivery));
    });
    /* If a product has its own delivery charge, that is exactly what is charged — the flat
       ₹49 rule never stacks on top of it. Products without a charge use the usual rule. */
    const delivery = subtotal === 0 ? 0 : (productDelivery > 0 ? productDelivery : standardDelivery);
    const promoDiscount = state.promo === PROMO_CODE && subtotal > 0 ? Math.min(Math.round(subtotal * 0.1), 500) : 0;
    return {
      subtotal,
      savings: mrpTotal - subtotal,
      delivery,
      productDelivery,
      promoDiscount,
      total: Math.max(0, subtotal - promoDiscount + delivery),
      count
    };
  }

  function toggleWishlist(id) {
    const p = getProduct(id);
    if (!p) return;
    if (!requireAuth('Sign in with Google to save favourites to your wishlist.', () => toggleWishlist(id))) return;
    const index = state.wishlist.indexOf(id);
    const added = index === -1;
    if (added) state.wishlist.push(id);
    else state.wishlist.splice(index, 1);
    store.set('wishlist', state.wishlist);
    updateBadges();
    renderWishlist();
    syncWishlistButtons();
    toast(added ? 'Saved to wishlist — ' + escapeHtml(p.name) : 'Removed from wishlist', { warn: !added });
  }

  function syncWishlistButtons() {
    $$('[data-wish]').forEach((btn) => {
      const active = state.wishlist.includes(btn.dataset.wish);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
      btn.setAttribute('aria-label', (active ? 'Remove ' : 'Save ') + (btn.dataset.wishname || 'product') + (active ? ' from' : ' to') + ' wishlist');
      const icon = btn.querySelector('i');
      if (icon) icon.className = (active ? 'fa-solid' : 'fa-regular') + ' fa-heart';
    });
  }

  function updateBadges() {
    const totals = cartTotals();
    const wishCount = state.wishlist.length;
    const cartBadge = $('#cartCount');
    const wishBadge = $('#wishlistCount');
    if (cartBadge) {
      cartBadge.textContent = totals.count;
      cartBadge.dataset.count = totals.count;
    }
    if (wishBadge) {
      wishBadge.textContent = wishCount;
      wishBadge.dataset.count = wishCount;
    }
    const cartDrawerCount = $('#cartDrawerCount');
    if (cartDrawerCount) cartDrawerCount.textContent = totals.count;
    const wishDrawerCount = $('#wishlistDrawerCount');
    if (wishDrawerCount) wishDrawerCount.textContent = wishCount;

    const meter = $('#shipMeter');
    const meterText = $('#shipMeterText');
    const meterFill = $('#shipMeterFill');
    if (meter && meterText && meterFill) {
      const remaining = FREE_SHIPPING - totals.subtotal;
      if (totals.subtotal === 0) {
        meterText.textContent = 'Free shipping on orders over ' + money(FREE_SHIPPING);
        meterFill.style.width = '0%';
        meter.classList.remove('is-free');
      } else if (totals.productDelivery > 0) {
        meterText.textContent = 'Delivery ' + money(totals.productDelivery) + ' for this order — set per product';
        meterFill.style.width = clamp((totals.subtotal / FREE_SHIPPING) * 100, 4, 100) + '%';
        meter.classList.remove('is-free');
      } else if (remaining > 0) {
        meterText.textContent = 'Add ' + money(remaining) + ' for free express shipping';
        meterFill.style.width = clamp((totals.subtotal / FREE_SHIPPING) * 100, 4, 100) + '%';
        meter.classList.remove('is-free');
      } else {
        meterText.innerHTML = '<i class="fa-solid fa-truck-fast" aria-hidden="true"></i> Free express shipping unlocked';
        meterFill.style.width = '100%';
        meter.classList.add('is-free');
      }
    }
  }

  function pulseCartIcon() {
    const badge = $('#cartCount');
    if (!badge) return;
    badge.classList.remove('is-pop');
    void badge.offsetWidth;
    badge.classList.add('is-pop');
  }

  /* ---------------------------------------------------------------------
     5. Product card rendering
  --------------------------------------------------------------------- */
  function badgeMarkup(p) {
    if (!p.badge) return '';
    const typeClass = p.badgeType ? ' pcard__badge--' + p.badgeType : '';
    return '<span class="pcard__badge' + typeClass + '">' + escapeHtml(p.badge) + '</span>';
  }

  function productCard(p, opts) {
    const options = opts || {};
    const wished = state.wishlist.includes(p.id);
    const alt = imgUrl(p, 1, 600);
    const claimed = options.stock ? clamp(34 + (p.sold % 55), 34, 92) : 0;
    return (
      '<article class="pcard" data-pid="' + p.id + '">' +
        '<div class="pcard__media">' +
          '<a class="pcard__link" href="#/product/' + p.id + '" aria-label="View ' + escapeHtml(p.name) + '">' +
            '<img src="' + imgUrl(p, 0, 640) + '" alt="' + escapeHtml(p.name) + '" loading="lazy" width="640" height="784">' +
            '<img class="pcard__img--alt" src="' + alt + '" alt="" loading="lazy" aria-hidden="true" width="640" height="784">' +
          '</a>' +
          '<div class="pcard__badges">' + badgeMarkup(p) + '</div>' +
          '<button type="button" class="pcard__wish' + (wished ? ' is-active' : '') + '" data-wish="' + p.id + '" data-wishname="' + escapeHtml(p.name) + '" aria-label="' + (wished ? 'Remove ' : 'Save ') + escapeHtml(p.name) + (wished ? ' from' : ' to') + ' wishlist" aria-pressed="' + wished + '">' +
            '<i class="' + (wished ? 'fa-solid' : 'fa-regular') + ' fa-heart" aria-hidden="true"></i>' +
          '</button>' +
          '<button type="button" class="pcard__quick" data-quick="' + p.id + '">' +
            '<i class="fa-solid fa-eye" aria-hidden="true"></i> Quick view' +
          '</button>' +
        '</div>' +
        '<div class="pcard__body">' +
          '<p class="pcard__cat">' + p.category + '</p>' +
          '<h3 class="pcard__name"><a href="#/product/' + p.id + '">' + escapeHtml(p.name) + '</a></h3>' +
          '<p class="pcard__rating">' + starMarkup(p.rating) + '<b>' + p.rating.toFixed(1) + '</b><span>(' + p.reviews + ')</span></p>' +
        '</div>' +
        '<div class="pcard__foot">' +
          '<div class="pcard__prices">' +
            '<span class="pcard__price">' + money(p.price) + '</span>' +
            '<span class="pcard__mrp"><s>' + money(p.mrp) + '</s><span class="pcard__off">' + pct(p) + '% off</span></span>' +
          '</div>' +
          '<button type="button" class="pcard__add" data-add="' + p.id + '" aria-label="Add ' + escapeHtml(p.name) + ' to bag">' +
            '<i class="fa-solid fa-plus" aria-hidden="true"></i>' +
          '</button>' +
        '</div>' +
        (options.stock
          ? '<div class="pcard__stock"><div class="pcard__stock-bar"><i style="width:' + claimed + '%"></i></div>' +
            '<div class="pcard__stock-label"><span><b>' + claimed + '%</b> claimed</span><span>' + (options.stockLabel || 'Ends soon') + '</span></div></div>'
          : '') +
      '</article>'
    );
  }

  function skeletonGrid(count) {
    let html = '';
    for (let i = 0; i < count; i++) {
      html += '<div class="skel-card" aria-hidden="true"><div class="skel skel--media"></div>' +
        '<div class="skel skel--line sk-40"></div><div class="skel skel--line sk-80"></div>' +
        '<div class="skel skel--line sk-60"></div></div>';
    }
    return html;
  }

  function renderProducts(container, products, opts) {
    if (!container) return;
    const options = opts || {};
    const token = String(Date.now() + Math.random());
    container.dataset.token = token;
    if (!container.dataset.ready) {
      container.innerHTML = skeletonGrid(Math.min(Math.max(products.length, 2), 8));
    }
    setTimeout(() => {
      if (container.dataset.token !== token) return;
      if (!products.length) {
        container.innerHTML = '';
        container.dataset.ready = '1';
        return;
      }
      container.innerHTML = products.map((p) => productCard(p, options)).join('');
      container.dataset.ready = '1';
      syncWishlistButtons();
    }, container.dataset.ready ? 40 : 360);
  }

  function initHomeGrids() {
    renderAllHomeSections();
  }

  /* Categories, tabs and nav links are built from real data only. */
  function renderNavCategories() {
    const list = storefrontCategories();
    /* Only categories created in the admin panel appear in the menu/sidebar. */
    const adminList = adminCategoryNames();
    if (trendFilter !== 'all' && list.indexOf(trendFilter) === -1) trendFilter = 'all';
    const nav = $('#navCatLinks');
    if (nav) {
      nav.innerHTML = adminList.map((name) =>
        '<a href="#/shop?cat=' + encodeURIComponent(name) + '">' + escapeHtml(name) + '</a>'
      ).join('');
    }
    const navTitle = $('.nav-dropdown__title');
    if (navTitle) navTitle.hidden = !adminList.length;
    const mobileCats = $('#mobileCats');
    if (mobileCats) mobileCats.hidden = !adminList.length;
    const chips = $('#mobileCatChips');
    if (chips) {
      chips.innerHTML = adminList.map((name) =>
        '<a href="#/shop?cat=' + encodeURIComponent(name) + '" class="chip">' + escapeHtml(name) + '</a>'
      ).join('');
    }
    const tabs = $('#trendTabs');
    if (tabs) {
      tabs.innerHTML = '<button class="pill' + (trendFilter === 'all' ? ' is-active' : '') + '" role="tab" aria-selected="' + (trendFilter === 'all') + '" data-trend="all">All</button>' +
        list.map((name) =>
          '<button class="pill' + (trendFilter === name ? ' is-active' : '') + '" role="tab" aria-selected="' + (trendFilter === name) + '" data-trend="' + escapeHtml(name) + '">' + escapeHtml(name) + '</button>'
        ).join('');
    }
  }

  function setSectionVisible(id, visible) {
    const el = document.getElementById(id);
    if (el) el.hidden = !visible;
  }

  /* A section only appears when it actually has content to show. */
  function updateStorefrontVisibility() {
    setSectionVisible('categories', categories.length > 0);
    setSectionVisible('trending', sectionList('obsessed').length > 0);
    setSectionVisible('best-sellers', sectionList('best').length > 0);
    setSectionVisible('new-arrivals', sectionList('new').length > 0);
    setSectionVisible('flash-sale', sectionList('flash').length > 0);
    setSectionVisible('featured-collections', collections.length > 0);
  }

  /* ---------------------------------------------------------------------
     6. Drawers, modal, scrim
  --------------------------------------------------------------------- */
  const scrim = $('#scrim');
  let lastFocused = null;

  function overlayElements() {
    return $$('.drawer.is-open, .mobile-menu.is-open, .modal.is-open, .filters.is-open');
  }

  function refreshScrim() {
    if (!scrim) return;
    const open = overlayElements().length > 0;
    if (open) {
      scrim.hidden = false;
      document.body.classList.add('is-locked');
      requestAnimationFrame(() => scrim.classList.add('is-on'));
    } else {
      scrim.classList.remove('is-on');
      document.body.classList.remove('is-locked');
      window.setTimeout(() => {
        if (!overlayElements().length) scrim.hidden = true;
      }, 320);
    }
  }

  function lockDrawerState(el, isOpen) {
    if (!el) return;
    el.classList.toggle('is-open', isOpen);
    el.setAttribute('aria-hidden', String(!isOpen));
  }

  function openDrawer(which) {
    lastFocused = document.activeElement;
    lockDrawerState($('#cartDrawer'), which === 'cart');
    lockDrawerState($('#wishlistDrawer'), which === 'wishlist');
    closeMobileMenu(true);
    closeFilters(true);
    refreshScrim();
    const panel = which === 'cart' ? $('#cartDrawer') : $('#wishlistDrawer');
    if (panel) {
      const target = panel.querySelector('.drawer__close');
      if (target) setTimeout(() => target.focus({ preventScroll: true }), 220);
    }
  }

  function closeDrawers() {
    lockDrawerState($('#cartDrawer'), false);
    lockDrawerState($('#wishlistDrawer'), false);
  }

  function openModal(html) {
    const modal = $('#quickView');
    const body = $('#quickViewBody');
    if (!modal || !body) return;
    lastFocused = document.activeElement;
    body.innerHTML = html;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    closeDrawers();
    closeMobileMenu(true);
    closeFilters(true);
    refreshScrim();
    setTimeout(() => {
      const close = $('#quickViewBody .modal__close');
      if (close) close.focus({ preventScroll: true });
    }, 240);
  }

  function closeModal() {
    const modal = $('#quickView');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    refreshScrim();
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
  }

  function closeMobileMenu(silent) {
    const menu = $('#mobileMenu');
    if (!menu) return;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    const toggle = $('#menuToggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (!silent) refreshScrim();
  }

  function closeFilters(silent) {
    const panel = $('#filterPanel');
    if (!panel) return;
    panel.classList.remove('is-open');
    const toggle = $('#filterToggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (!silent) refreshScrim();
  }

  function closeSearchPanels() {
    const sheet = $('#searchSheet');
    if (sheet) sheet.hidden = true;
    const st = $('#searchToggle');
    if (st) st.setAttribute('aria-expanded', 'false');
    $$('.search__panel').forEach((panel) => { panel.hidden = true; });
    $$('.search__input').forEach((input) => input.setAttribute('aria-expanded', 'false'));
  }

  function closeAllOverlays(silent) {
    closeDrawers();
    closeMobileMenu(true);
    closeFilters(true);
    const modal = $('#quickView');
    if (modal) {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }
    const auth = $('#authModal');
    if (auth) {
      auth.classList.remove('is-open');
      auth.setAttribute('aria-hidden', 'true');
    }
    closeSearchPanels();
    refreshScrim();
    if (!silent && lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
  }

  /* ---------------------------------------------------------------------
     7. Toast
  --------------------------------------------------------------------- */
  function toast(message, opts) {
    const options = opts || {};
    const wrap = $('#toasts');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'toast' + (options.warn ? ' toast--warn' : '');
    el.innerHTML = '<i class="fa-solid ' + (options.warn ? 'fa-circle-exclamation' : 'fa-circle-check') + '" aria-hidden="true"></i>' +
      '<span>' + message + '</span>';
    if (options.actionLabel) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast__action';
      btn.textContent = options.actionLabel;
      btn.addEventListener('click', () => {
        if (typeof options.onAction === 'function') options.onAction();
        el.remove();
      });
      el.appendChild(btn);
    }
    wrap.appendChild(el);
    const life = options.duration || 3600;
    setTimeout(() => {
      el.classList.add('is-out');
      setTimeout(() => el.remove(), 320);
    }, life);
  }

  /* ---------------------------------------------------------------------
     8. Rendering: cart & wishlist
  --------------------------------------------------------------------- */
  function emptyState(icon, title, text, ctaLabel, ctaHref) {
    return (
      '<div class="empty">' +
        '<span class="empty__icon"><i class="fa-solid ' + icon + '" aria-hidden="true"></i></span>' +
        '<h3>' + title + '</h3>' +
        '<p>' + text + '</p>' +
        (ctaLabel ? '<a class="btn btn--primary" href="' + ctaHref + '" data-close-drawer>' + ctaLabel + '</a>' : '') +
      '</div>'
    );
  }

  function renderCart() {
    const body = $('#cartItems');
    const foot = $('#cartFoot');
    const meter = $('#shipMeter');
    if (!body) return;
    const totals = cartTotals();
    if (!state.cart.length) {
      body.innerHTML = emptyState('fa-bag-shopping', 'Your bag is feeling light', 'Add something you love — your future favourite is waiting.', 'Shop new arrivals', '#/shop?sort=new');
      if (foot) foot.hidden = true;
      if (meter) meter.hidden = true;
      return;
    }
    if (foot) foot.hidden = false;
    if (meter) meter.hidden = false;
    body.innerHTML = state.cart.map((item) => {
      const p = getProduct(item.id);
      if (!p) return '';
      const variant = [item.size, item.color].filter(Boolean).join(' · ');
      return (
        '<div class="citem" data-key="' + item.key + '">' +
          '<a class="citem__media" href="#/product/' + p.id + '" aria-label="View ' + escapeHtml(p.name) + '">' +
            '<img src="' + imgUrl(p, 0, 200) + '" alt="' + escapeHtml(p.name) + '" loading="lazy" width="200" height="250">' +
          '</a>' +
          '<div class="citem__body">' +
            '<a class="citem__name" href="#/product/' + p.id + '">' + escapeHtml(p.name) + '</a>' +
            (variant ? '<p class="citem__meta">' + escapeHtml(variant) + '</p>' : '<p class="citem__meta">' + p.category + '</p>') +
            '<div class="citem__row">' +
              '<div class="qty qty--sm">' +
                '<button type="button" data-qty="-1" data-key="' + item.key + '" aria-label="Decrease quantity of ' + escapeHtml(p.name) + '"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>' +
                '<span aria-live="polite">' + item.qty + '</span>' +
                '<button type="button" data-qty="1" data-key="' + item.key + '" aria-label="Increase quantity of ' + escapeHtml(p.name) + '"' + (item.qty >= MAX_QTY ? ' disabled' : '') + '><i class="fa-solid fa-plus" aria-hidden="true"></i></button>' +
              '</div>' +
              '<span class="citem__price">' + money(unitPrice(p, item.size) * item.qty) + '</span>' +
            '</div>' +
            '<button type="button" class="citem__remove" data-remove="' + item.key + '">Remove</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    setMoney('#cartSubtotal', totals.subtotal);
    setMoney('#cartSavings', totals.savings);
    setMoney('#cartDelivery', totals.delivery === 0 ? 'Free' : money(totals.delivery));
    setMoney('#cartDiscount', '−' + money(totals.promoDiscount));
    setMoney('#cartTotal', totals.total);
    const discountRow = $('#cartDiscountRow');
    if (discountRow) discountRow.hidden = totals.promoDiscount === 0;
    syncPromoUI();
  }

  function setMoney(selector, value) {
    const el = $(selector);
    if (el) el.textContent = typeof value === 'number' ? money(value) : value;
  }

  function syncPromoUI() {
    const applied = state.promo === PROMO_CODE;
    const hint = $('#cartPromoHint');
    const coHint = $('#promoHint');
    const text = applied ? 'AURA10 applied — 10% off your order.' : '';
    [hint, coHint].forEach((el) => {
      if (!el) return;
      el.textContent = el === hint ? text : (applied ? 'AURA10 applied to your order.' : '');
      el.classList.toggle('is-error', false);
    });
    const cartPromo = $('#cartPromo');
    if (cartPromo) cartPromo.value = applied ? PROMO_CODE : '';
    const coPromo = $('#checkoutPromo');
    if (coPromo) coPromo.value = applied ? PROMO_CODE : '';
  }

  function promoError(message) {
    const hint = $('#cartPromoHint');
    if (hint) {
      hint.textContent = message;
      hint.classList.add('is-error');
    }
    const coHint = $('#promoHint');
    if (coHint) {
      coHint.textContent = message;
      coHint.classList.add('is-error');
    }
    toast(message, { warn: true });
  }

  function applyPromo(code) {
    const clean = String(code || '').trim().toUpperCase();
    if (!clean) {
      promoError('Enter a promo code first.');
      return;
    }
    if (clean !== PROMO_CODE) {
      promoError('That code is not valid. Try AURA10.');
      return;
    }
    state.promo = clean;
    store.set('promo', clean);
    saveCart();
    toast('Promo applied — 10% off (up to ₹500).');
  }

  function renderWishlist() {
    const body = $('#wishlistItems');
    if (!body) return;
    const items = state.wishlist.map(getProduct).filter(Boolean);
    if (!items.length) {
      body.innerHTML = emptyState('fa-heart', 'No favourites yet', 'Tap the heart on anything you love and it will live here.', 'Find your favourites', '#/shop');
      return;
    }
    body.innerHTML = items.map((p) => {
      const inCart = state.cart.some((item) => item.id === p.id);
      return (
        '<div class="citem">' +
          '<a class="citem__media" href="#/product/' + p.id + '" aria-label="View ' + escapeHtml(p.name) + '">' +
            '<img src="' + imgUrl(p, 0, 200) + '" alt="' + escapeHtml(p.name) + '" loading="lazy" width="200" height="250">' +
          '</a>' +
          '<div class="citem__body">' +
            '<a class="citem__name" href="#/product/' + p.id + '">' + escapeHtml(p.name) + '</a>' +
            '<p class="citem__meta">' + p.category + ' · ' + money(p.price) + '</p>' +
            '<div class="wish-item__actions">' +
              '<button type="button" class="btn btn--soft" data-move="' + p.id + '">' +
                '<i class="fa-solid fa-bag-shopping" aria-hidden="true"></i> ' + (inCart ? 'In bag' : 'Move to bag') +
              '</button>' +
              '<button type="button" class="citem__remove" data-wish="' + p.id + '" data-wishname="' + escapeHtml(p.name) + '">Remove</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  /* ---------------------------------------------------------------------
     9. Quick view
  --------------------------------------------------------------------- */
  const qv = { id: null, size: '', color: '', qty: 1 };

  function openQuickView(id) {
    const p = getProduct(id);
    if (!p) return;
    qv.id = id;
    qv.size = defaultSize(p);
    qv.color = defaultColor(p);
    qv.qty = 1;
    const wished = state.wishlist.includes(id);
    const html =
      '<button type="button" class="modal__close" data-close-modal aria-label="Close quick view"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>' +
      '<div class="qv">' +
        '<div class="qv__media"><img id="qvImg" src="' + imgSrc(((colorImageList(p, qv.color) || p.img || [])[0]), 800) + '" alt="' + escapeHtml(p.name) + '" width="800" height="800"></div>' +
        '<div class="qv__body">' +
          '<p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true"></span> ' + p.category + ' · ' + escapeHtml(p.badge || 'Just in') + '</p>' +
          '<h2 id="quickViewTitle">' + escapeHtml(p.name) + '</h2>' +
          '<div class="pdp__rating">' + starMarkup(p.rating) + '<b>' + p.rating.toFixed(1) + '</b><span>(' + p.reviews + ' reviews)</span></div>' +
          '<div class="qv__price-row"><span class="qv__price" id="qvPrice">' + money(p.price) + '</span><s class="qv__mrp" id="qvMrp">' + money(p.mrp) + '</s><span class="pdp__off" id="qvOff">' + pct(p) + '% off</span></div>' +
          '<p class="qv__desc">' + escapeHtml(p.desc) + '</p>' +
          (p.colors && p.colors.length
            ? '<div><p class="qv__label">Colour: <span id="qvColorName">' + escapeHtml(qv.color) + '</span></p><div class="swatches">' +
              p.colors.map((c) => '<button type="button" class="swatch' + (c.n === qv.color ? ' is-active' : '') + '" style="background:' + c.h + '" data-qv-color="' + escapeHtml(c.n) + '" aria-label="' + escapeHtml(c.n) + '" aria-pressed="' + (c.n === qv.color) + '"></button>').join('') +
              '</div></div>'
            : '') +
          (p.sizes
            ? '<div><p class="qv__label">Size: <span id="qvSizeName">' + escapeHtml(qv.size) + '</span></p><div class="sizes">' +
              p.sizes.map((s) => '<button type="button" class="size' + (s === qv.size ? ' is-active' : '') + '" data-qv-size="' + escapeHtml(s) + '" aria-pressed="' + (s === qv.size) + '">' + escapeHtml(s) + '</button>').join('') +
              '</div></div>'
            : '') +
          '<div class="qv__row"><p class="qv__label">Quantity</p>' +
            '<div class="qty"><button type="button" data-qv-qty="-1" aria-label="Decrease quantity"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>' +
            '<span id="qvQty">1</span>' +
            '<button type="button" data-qv-qty="1" aria-label="Increase quantity"><i class="fa-solid fa-plus" aria-hidden="true"></i></button></div>' +
          '</div>' +
          '<div class="qv__actions">' +
            '<button type="button" class="btn btn--primary" data-qv-add>Add to bag <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i></button>' +
            '<button type="button" class="btn btn--ghost" data-wish="' + p.id + '" data-wishname="' + escapeHtml(p.name) + '" aria-pressed="' + wished + '">' +
              '<i class="' + (wished ? 'fa-solid' : 'fa-regular') + ' fa-heart" aria-hidden="true"></i>' + (wished ? 'Saved' : 'Save') +
            '</button>' +
          '</div>' +
          '<a class="qv__link" href="#/product/' + p.id + '">View full details <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' +
          '<p class="qv__perks"><span><i class="fa-solid fa-truck-fast" aria-hidden="true"></i> Free shipping over ₹1,499</span><span><i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 30-day returns</span></p>' +
        '</div>' +
      '</div>';
    openModal(html);
  }

  /* ---------------------------------------------------------------------
     10. Product detail page
  --------------------------------------------------------------------- */
  const pdp = { id: null, size: '', color: '', qty: 1, imgIndex: 0 };

  async function loadReviews(productId) {
    const listEl = $('#reviewsList');
    if (!listEl) return;
    listEl.textContent = 'Loading reviews…';
    if (!fbDb) {
      listEl.textContent = 'Reviews are unavailable right now.';
      return;
    }
    try {
      const snap = await fbDb.collection('reviews').where('productId', '==', productId).get();
      const reviews = [];
      snap.forEach((doc) => {
        const d = doc.data() || {};
        reviews.push({
          id: doc.id,
          name: String(d.name || 'Shopper'),
          rating: Number(d.rating) || 0,
          text: String(d.text || ''),
          createdAt: Number(d.createdAt) || 0
        });
      });
      reviews.sort((a, b) => b.createdAt - a.createdAt);
      renderReviewsList(reviews);
    } catch (err) {
      console.warn('AURA VERCEL: reviews could not load.', err);
      listEl.textContent = 'Reviews could not load.';
    }
  }

  function renderReviewsList(reviews) {
    const listEl = $('#reviewsList');
    if (!listEl) return;
    if (!reviews.length) {
      listEl.innerHTML = '<p class="admin-hint">No reviews yet. Be the first to review this product.</p>';
      return;
    }
    listEl.innerHTML = reviews.map((r) =>
      '<article class="review">' +
        '<div class="review__head">' +
          '<strong>' + escapeHtml(r.name) + '</strong>' +
          '<span class="review__stars" aria-label="' + r.rating + ' out of 5">' + '★'.repeat(Math.max(0, Math.min(5, r.rating))) + '☆'.repeat(Math.max(0, 5 - Math.min(5, r.rating))) + '</span>' +
          '<time>' + (r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-IN') : '') + '</time>' +
        '</div>' +
        '<p class="review__text">' + escapeHtml(r.text) + '</p>' +
      '</article>'
    ).join('');
  }

  function renderPDP(id) {
    const p = getProduct(id);
    const root = $('#productView');
    if (!p || !root) return;
    pdp.id = id;
    pdp.size = defaultSize(p);
    pdp.color = defaultColor(p);
    pdp.qty = 1;
    pdp.imgIndex = 0;

    $('#productCrumbCat').textContent = p.category;
    $('#productCrumbCat').setAttribute('href', '#/shop?cat=' + encodeURIComponent(p.category));
    $('#productCrumbName').textContent = p.name;

    const wished = state.wishlist.includes(id);
    const badgeRow = p.badge
      ? '<div class="pdp__badges"><span class="pcard__badge' + (p.badgeType ? ' pcard__badge--' + p.badgeType : '') + '">' + escapeHtml(p.badge) + '</span>' +
        (pct(p) >= 30 ? '<span class="pcard__badge pcard__badge--save">' + pct(p) + '% off</span>' : '') + '</div>'
      : (pct(p) >= 30 ? '<div class="pdp__badges"><span class="pcard__badge pcard__badge--save">' + pct(p) + '% off</span></div>' : '');

    const entries = galleryEntries(p);
    const startIndex = entries.findIndex((entry) => entry.color === pdp.color);
    pdp.imgIndex = startIndex > -1 ? startIndex : 0;

    root.innerHTML =
      '<div class="gallery">' +
        '<div class="gallery__main" id="galleryMain">' +
          '<img id="galleryImg" src="' + imgSrc(entries[pdp.imgIndex] ? entries[pdp.imgIndex].src : '', 900) + '" alt="' + escapeHtml(p.name) + '" width="900" height="1024">' +
          '<div class="gallery__badges">' + badgeRow + '</div>' +
          '<button type="button" class="gallery__wish' + (wished ? ' is-active' : '') + '" data-wish="' + p.id + '" data-wishname="' + escapeHtml(p.name) + '" aria-pressed="' + wished + '">' +
            '<i class="' + (wished ? 'fa-solid' : 'fa-regular') + ' fa-heart" aria-hidden="true"></i>' +
          '</button>' +
          '<span class="gallery__zoom-hint"><i class="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i> Hover to zoom</span>' +
        '</div>' +
        '<div class="gallery__thumbs">' +
          entries.map((entry, i) =>
            '<button type="button" class="gallery__thumb' + (i === pdp.imgIndex ? ' is-active' : '') + '" data-thumb="' + i + '" aria-label="View ' + escapeHtml(entry.color) + ' image ' + (i + 1) + ' of ' + entries.length + '">' +
              '<img src="' + imgSrc(entry.src, 240) + '" alt="" aria-hidden="true" loading="lazy" width="240" height="240">' +
            '</button>'
          ).join('') +
        '</div>' +
      '</div>' +
      '<div class="pdp__info">' +
        '<p class="eyebrow" style="margin-bottom:0"><span class="eyebrow__dot" aria-hidden="true"></span> ' + p.category + ' · AURA VERCEL ' + (p.badge ? escapeHtml(p.badge) : 'Original') + '</p>' +
        '<h1 class="pdp__title" id="productTitle">' + escapeHtml(p.name) + '</h1>' +
        '<div class="pdp__rating">' + starMarkup(p.rating) + '<b>' + p.rating.toFixed(1) + '</b><span>(' + p.reviews + ' reviews)</span><span class="dot" aria-hidden="true"></span>' +
          '<a href="#reviews">' + (p.sold > 999 ? (Math.round(p.sold / 100) / 10) + 'k' : p.sold) + ' sold</a></div>' +
        '<div class="pdp__price-row"><span class="pdp__price" id="pdpPrice">' + money(unitPrice(p, pdp.size)) + '</span>' +
          '<s class="pdp__mrp" id="pdpMrp">' + money(unitMrp(p, pdp.size)) + '</s><span class="pdp__off" id="pdpOff">Save ' + money(Math.max(0, unitMrp(p, pdp.size) - unitPrice(p, pdp.size))) + ' (' + Math.round(((unitMrp(p, pdp.size) - unitPrice(p, pdp.size)) / unitMrp(p, pdp.size)) * 100) + '%)</span></div>' +
        '<p class="pdp__tax">Inclusive of all taxes · ' + (p.delivery > 0 ? 'Delivery ' + money(p.delivery) : 'Free shipping over ' + money(FREE_SHIPPING)) + '</p>' +
        '<p class="pdp__desc">' + escapeHtml(p.story) + '</p>' +
        (p.colors && p.colors.length
          ? '<div class="pdp__block"><p class="pdp__label">Colour <span id="pdpColorName">' + escapeHtml(pdp.color) + '</span></p>' +
            '<div class="swatches">' + p.colors.map((c) =>
              '<button type="button" class="swatch' + (c.n === pdp.color ? ' is-active' : '') + '" style="background:' + c.h + '" data-color="' + escapeHtml(c.n) + '" aria-label="Colour ' + escapeHtml(c.n) + '" aria-pressed="' + (c.n === pdp.color) + '"></button>'
            ).join('') + '</div></div>'
          : '') +
        (p.sizes
          ? '<div class="pdp__block"><p class="pdp__label">Size <span id="pdpSizeName">' + escapeHtml(pdp.size) + '</span>' +
            '<button type="button" data-info="size-guide">Size guide</button></p>' +
            '<div class="sizes">' + p.sizes.map((s) =>
              '<button type="button" class="size' + (s === pdp.size ? ' is-active' : '') + '" data-size="' + escapeHtml(s) + '" aria-pressed="' + (s === pdp.size) + '">' + escapeHtml(s) + '</button>'
            ).join('') + '</div></div>'
          : '') +
        '<div class="pdp__block"><p class="pdp__label">Quantity</p>' +
          '<div class="qty"><button type="button" data-pdp-qty="-1" aria-label="Decrease quantity"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>' +
          '<span id="pdpQty" aria-live="polite">1</span>' +
          '<button type="button" data-pdp-qty="1" aria-label="Increase quantity"><i class="fa-solid fa-plus" aria-hidden="true"></i></button></div></div>' +
        '<div class="pdp__actions">' +
          '<button type="button" class="btn btn--primary btn--lg" data-pdp-add>Add to bag <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i></button>' +
          '<button type="button" class="btn btn--dark btn--lg" data-pdp-buy>Buy it now</button>' +
        '</div>' +
        '<div class="pdp__meta">' +
          '<span><i class="fa-solid fa-truck-fast" aria-hidden="true"></i> Free shipping over ₹1,499</span>' +
          '<span><i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 30-day easy returns</span>' +
          '<span><i class="fa-solid fa-money-bill-wave" aria-hidden="true"></i> Cash on delivery</span>' +
        '</div>' +
        '<div class="pdp__accordion">' +
          '<details open><summary>Product details <i class="fa-solid fa-plus" aria-hidden="true"></i></summary>' +
            '<p>' + escapeHtml(p.story) + ' Category: ' + p.category + '. SKU: ' + p.id.toUpperCase() + '.</p></details>' +
          '<details><summary>Shipping &amp; returns <i class="fa-solid fa-plus" aria-hidden="true"></i></summary>' +
            '<p>Dispatched within 48 hours. Delivery in 2–4 business days for metros, 4–7 days elsewhere. Free returns within 30 days of delivery — items must be unworn with tags attached.</p></details>' +
          '<details><summary>Care instructions <i class="fa-solid fa-plus" aria-hidden="true"></i></summary>' +
            '<p>Machine wash cold inside out, do not bleach, tumble dry low. For fragrance and accessories, store away from direct sunlight.</p></details>' +
        '</div>' +
        '<div class="pdp__reviews" id="reviews">' +
          '<h2 class="pdp__reviews-title">Reviews &amp; ratings</h2>' +
          '<div id="reviewsList" class="reviews-list">Loading reviews…</div>' +
          '<form class="review-form" id="reviewForm" novalidate>' +
            '<label class="admin-field"><span>Your rating</span>' +
              '<select id="reviewRating" required>' +
                '<option value="">Select rating</option>' +
                '<option value="5">5 — Excellent</option>' +
                '<option value="4">4 — Good</option>' +
                '<option value="3">3 — Okay</option>' +
                '<option value="2">2 — Poor</option>' +
                '<option value="1">1 — Bad</option>' +
              '</select>' +
            '</label>' +
            '<label class="admin-field"><span>Your review</span>' +
              '<textarea id="reviewText" rows="3" maxlength="500" placeholder="Share your experience with this product" required></textarea>' +
            '</label>' +
            '<button type="submit" class="btn btn--primary btn--sm" id="reviewSubmit">Post review</button>' +
            '<p class="admin-upload__hint" id="reviewStatus" role="status" aria-live="polite"></p>' +
          '</form>' +
        '</div>' +
      '</div>';

    /* Gallery interactions — image choice also sets the colour */
    const main = $('#galleryMain');
    const mainImg = $('#galleryImg');
    const setActiveColor = (name) => {
      pdp.color = name;
      $$('[data-color]', root).forEach((b) => {
        const on = b.dataset.color === name;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      const label = $('#pdpColorName');
      if (label) label.textContent = name;
    };
    const updatePdpPrice = () => {
      const price = unitPrice(p, pdp.size);
      const mrp = unitMrp(p, pdp.size);
      const priceEl = $('#pdpPrice');
      const mrpEl = $('#pdpMrp');
      const offEl = $('#pdpOff');
      if (priceEl) priceEl.textContent = money(price);
      if (mrpEl) {
        mrpEl.textContent = money(mrp);
        mrpEl.hidden = mrp <= price;
      }
      if (offEl) {
        const off = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
        offEl.hidden = off <= 0;
        offEl.textContent = 'Save ' + money(Math.max(0, mrp - price)) + ' (' + off + '%)';
      }
    };
    const showEntry = (index) => {
      const entry = entries[index] || entries[0];
      if (!entry) return;
      pdp.imgIndex = entries.indexOf(entry);
      if (mainImg) {
        mainImg.src = imgSrc(entry.src, 900);
        mainImg.alt = p.name + ' — ' + entry.color;
      }
      $$('[data-thumb]', root).forEach((b) => {
        b.classList.toggle('is-active', Number(b.dataset.thumb) === pdp.imgIndex);
      });
      if (entry.color) setActiveColor(entry.color);
    };
    $$('[data-thumb]', root).forEach((btn) => {
      btn.addEventListener('click', () => showEntry(Number(btn.dataset.thumb)));
    });
    updatePdpPrice();
    if (main && mainImg && window.matchMedia('(hover: hover)').matches) {
      main.addEventListener('mouseenter', () => main.classList.add('is-zooming'));
      main.addEventListener('mouseleave', () => {
        main.classList.remove('is-zooming');
        mainImg.style.transformOrigin = 'center';
      });
      main.addEventListener('mousemove', (e) => {
        const rect = main.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        mainImg.style.transformOrigin = x + '% ' + y + '%';
      });
    }

    /* Colours — switching colour switches the gallery */
    $$('[data-color]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveColor(btn.dataset.color);
        const first = entries.findIndex((entry) => entry.color === pdp.color);
        if (first > -1) showEntry(first);
      });
    });

    /* Sizes */
    $$('[data-size]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        pdp.size = btn.dataset.size;
        $$('[data-size]', root).forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        const label = $('#pdpSizeName');
        if (label) label.textContent = pdp.size;
        updatePdpPrice();
      });
    });

    /* Quantity */
    const qtyEl = $('#pdpQty');
    $$('[data-pdp-qty]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        pdp.qty = clamp(pdp.qty + Number(btn.dataset.pdpQty), 1, MAX_QTY);
        qtyEl.textContent = pdp.qty;
      });
    });

    /* Add / buy */
    const addBtn = $('[data-pdp-add]', root);
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        addToCart(p.id, pdp.qty, pdp.size, pdp.color);
      });
    }
    const buyBtn = $('[data-pdp-buy]', root);
    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        if (!authUser) {
          requireAuth('Sign in with Google to buy this item.', () => {
            state.buyNow = { key: cartKey(p.id, pdp.size, pdp.color), id: p.id, qty: pdp.qty, size: pdp.size == null ? '' : pdp.size, color: pdp.color == null ? '' : pdp.color };
            state.checkoutMode = 'buy';
            navigate('#/buy-now');
          });
          return;
        }
        state.buyNow = { key: cartKey(p.id, pdp.size, pdp.color), id: p.id, qty: pdp.qty, size: pdp.size == null ? '' : pdp.size, color: pdp.color == null ? '' : pdp.color };
        state.checkoutMode = 'buy';
        navigate('#/buy-now');
      });
    }

    syncWishlistButtons();
    renderRelated(p);
    loadReviews(p.id);
    const reviewForm = $('#reviewForm');
    if (reviewForm) {
      reviewForm.onsubmit = async (e) => {
        e.preventDefault();
        const status = $('#reviewStatus');
        if (!authUser) {
          requireAuth('Sign in with Google to write a review.', () => {});
          return;
        }
        const rating = Number(($('#reviewRating') || {}).value || 0);
        const text = String(($('#reviewText') || {}).value || '').trim();
        if (!rating || rating < 1 || rating > 5) {
          if (status) { status.classList.add('is-error'); status.textContent = 'Please choose a rating.'; }
          return;
        }
        if (!text) {
          if (status) { status.classList.add('is-error'); status.textContent = 'Please write a review.'; }
          return;
        }
        if (!fbDb) {
          if (status) { status.classList.add('is-error'); status.textContent = 'Reviews are unavailable right now.'; }
          return;
        }
        const btn = $('#reviewSubmit');
        if (btn) { btn.disabled = true; btn.textContent = 'Posting…'; }
        if (status) { status.classList.remove('is-error'); status.textContent = ''; }
        try {
          await fbDb.collection('reviews').add({
            productId: p.id,
            uid: authUser.uid,
            name: authUser.displayName || (authUser.email ? authUser.email.split('@')[0] : 'Shopper'),
            rating: rating,
            text: text,
            createdAt: Date.now()
          });
          if (status) status.textContent = 'Review posted. Thank you!';
          toast('Review posted — thank you!');
          const form = $('#reviewForm');
          if (form) form.reset();
          loadReviews(p.id);
        } catch (err) {
          if (status) { status.classList.add('is-error'); status.textContent = 'Could not post review: ' + (err.message || 'unknown error'); }
        } finally {
          if (btn) { btn.disabled = false; btn.textContent = 'Post review'; }
        }
      };
    }
  }

  function renderRelated(p) {
    const grid = $('#relatedGrid');
    if (!grid) return;
    const same = PRODUCTS.filter((item) => item.category === p.category && item.id !== p.id);
    const others = PRODUCTS.filter((item) => item.category !== p.category && item.id !== p.id);
    const list = same.concat(others).slice(0, 4);
    renderProducts(grid, list, {});
  }

  /* ---------------------------------------------------------------------
     11. Shop view: filters, sorting, search results
  --------------------------------------------------------------------- */
  function readShopParams(params) {
    state.filters = {
      cats: [],
      maxPrice: 5000,
      rating: false,
      sale: false,
      q: (params.get('q') || '').trim(),
      collection: (params.get('collection') || '').trim()
    };
    const cat = params.get('cat');
    if (cat) {
      cat.split(',').forEach((c) => {
        const match = storefrontCategories().find((x) => x.toLowerCase() === c.trim().toLowerCase());
        if (match && !state.filters.cats.includes(match)) state.filters.cats.push(match);
      });
    }
    state.sort = params.get('sort') || 'featured';
    const sortSelect = $('#sortSelect');
    if (sortSelect) {
      const allowed = Array.from(sortSelect.options).map((o) => o.value);
      if (!allowed.includes(state.sort)) state.sort = 'featured';
      sortSelect.value = state.sort;
    }
    const range = $('#priceRange');
    if (range) range.value = state.filters.maxPrice;
    syncFilterInputs();
  }

  function renderCategoryFilters() {
    const wrap = $('#categoryFilters');
    if (!wrap) return;
    const list = storefrontCategories();
    wrap.innerHTML = list.length
      ? list.map((name) => {
          const count = PRODUCTS.filter((p) => p.category === name).length;
          return '<label class="check"><input type="checkbox" name="category" value="' + escapeHtml(name) + '">' +
            '<span>' + escapeHtml(name) + '</span><small>' + count + '</small></label>';
        }).join('')
      : '<p class="admin-hint">No categories yet.</p>';
  }

  function syncFilterInputs() {
    renderCategoryFilters();
    $$('#categoryFilters input').forEach((input) => {
      input.checked = state.filters.cats.includes(input.value);
    });
    const rating = $('#ratingFilter');
    if (rating) rating.checked = state.filters.rating;
    const sale = $('#dealFilter');
    if (sale) sale.checked = state.filters.sale;
    const range = $('#priceRange');
    if (range) range.value = state.filters.maxPrice;
    const output = $('#priceOutput');
    if (output) output.textContent = money(state.filters.maxPrice);

  }

  function filteredProducts() {
    let list = PRODUCTS.slice();
    const f = state.filters;
    if (f.collection) {
      const category = categories.find((c) => c.id === f.collection);
      const collection = category ? null : findCollection(f.collection);
      const ids = category ? categoryProductIds(category) : (collection ? collection.productIds : []);
      list = list.filter((p) => ids.includes(p.id));
    }
    if (f.cats.length) list = list.filter((p) => f.cats.includes(p.category));
    if (f.maxPrice < 5000) list = list.filter((p) => p.price <= f.maxPrice);
    if (f.rating) list = list.filter((p) => p.rating >= 4.5);
    if (f.sale) list = list.filter((p) => p.mrp > p.price);
    if (f.q) {
      const q = f.q.toLowerCase();
      list = list.filter((p) =>
        (p.name + ' ' + p.category + ' ' + p.desc + ' ' + p.colors.map((c) => c.n).join(' ')).toLowerCase().includes(q)
      );
    }
    switch (state.sort) {
      case 'new': list.sort((a, b) => a.createdAt - b.createdAt); break;
      case 'popular': list.sort((a, b) => b.sold - a.sold); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'discount': list.sort((a, b) => pct(b) - pct(a)); break;
      default: break;
    }
    return list;
  }

  function renderShop() {
    const grid = $('#shopGrid');
    if (!grid) return;
    const list = filteredProducts();
    const f = state.filters;

    const title = $('#shopTitle');
    const crumb = $('#shopCrumb');
    if (title) {
      if (f.q) title.textContent = 'Results for “' + f.q + '”';
      else if (f.collection) {
        const chosen = categories.find((c) => c.id === f.collection) || findCollection(f.collection);
        title.textContent = chosen ? chosen.name : 'Shop all';
      }
      else if (f.cats.length === 1) title.textContent = f.cats[0];
      else if (f.cats.length > 1) title.textContent = 'Filtered edit';
      else title.textContent = 'Shop all';
    }
    if (crumb) crumb.textContent = title ? title.textContent : 'Shop';
    const countEl = $('#shopCount');
    if (countEl) countEl.textContent = list.length + (list.length === 1 ? ' product' : ' products');

    syncFilterInputs();
    renderActiveFilters();

    if (!list.length) {
      const emptyCatalog = !PRODUCTS.length;
      grid.innerHTML =
        '<div class="empty" style="grid-column:1/-1">' +
          '<span class="empty__icon"><i class="fa-solid ' + (emptyCatalog ? 'fa-box-open' : 'fa-magnifying-glass') + '" aria-hidden="true"></i></span>' +
          '<h3>' + (emptyCatalog ? 'No products yet' : 'Nothing matches that yet') + '</h3>' +
          '<p>' + (emptyCatalog ? 'New pieces will show here as soon as they are added.' : 'Try a different category, widen your price range or clear the filters.') + '</p>' +
          (emptyCatalog ? '' : '<button type="button" class="btn btn--primary" data-clear-all>Clear all filters</button>') +
        '</div>';
      grid.dataset.ready = '1';
      return;
    }

    renderProducts(grid, list, {});
  }

  function renderActiveFilters() {
    const wrap = $('#activeFilters');
    if (!wrap) return;
    const f = state.filters;
    const chips = [];
    f.cats.forEach((c) => chips.push('<span class="filter-chip">' + c + ' <button type="button" data-clear="cat:' + c + '" aria-label="Remove ' + c + ' filter"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></span>'));
    if (f.maxPrice < 5000) chips.push('<span class="filter-chip">Under ' + money(f.maxPrice) + ' <button type="button" data-clear="price" aria-label="Remove price filter"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></span>');
    if (f.rating) chips.push('<span class="filter-chip">4.5+ rated <button type="button" data-clear="rating" aria-label="Remove rating filter"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></span>');
    if (f.sale) chips.push('<span class="filter-chip">On sale <button type="button" data-clear="sale" aria-label="Remove sale filter"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></span>');
    if (f.q) chips.push('<span class="filter-chip">“' + escapeHtml(f.q) + '” <button type="button" data-clear="q" aria-label="Clear search"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></span>');
    wrap.innerHTML = chips.join('');
  }

  function clearAllFilters() {
    state.filters = { cats: [], maxPrice: 5000, rating: false, sale: false, q: '' };
    state.sort = 'featured';
    const sortSelect = $('#sortSelect');
    if (sortSelect) sortSelect.value = 'featured';
    syncFilterInputs();
    renderShop();
  }

  /* ---------------------------------------------------------------------
     12. Search
  --------------------------------------------------------------------- */
  function searchMatches(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) =>
      (p.name + ' ' + p.category + ' ' + p.desc + ' ' + p.badge).toLowerCase().includes(q)
    ).sort((a, b) => {
      const aName = a.name.toLowerCase().indexOf(q);
      const bName = b.name.toLowerCase().indexOf(q);
      return (aName === -1 ? 99 : aName) - (bName === -1 ? 99 : bName);
    });
  }

  function suggestionMarkup(query, panel) {
    const matches = searchMatches(query).slice(0, 5);
    if (!matches.length) {
      return '<p class="search__empty">No matches for “' + escapeHtml(query) + '”. Try “hoodie”, “sneakers” or “perfume”.</p>';
    }
    return '<p class="search__label">Products</p>' +
      matches.map((p) =>
        '<button type="button" class="search-result" role="option" data-search-id="' + p.id + '">' +
          '<img src="' + imgUrl(p, 0, 120) + '" alt="" aria-hidden="true" loading="lazy" width="60" height="60">' +
          '<span class="search-result__body"><span class="search-result__name">' + escapeHtml(p.name) + '</span>' +
          '<span class="search-result__meta">' + p.category + ' · ' + money(p.price) + '</span></span>' +
          '<span class="search-result__price">' + p.rating.toFixed(1) + ' ★</span>' +
        '</button>'
      ).join('') +
      '<button type="button" class="search-result search-result--all" data-search-all="' + escapeHtml(query) + '">' +
        '<span>See all results for “' + escapeHtml(query) + '”</span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i>' +
      '</button>';
  }

  function setupSearch(inputSelector, panelSelector) {
    const input = $(inputSelector);
    const panel = $(panelSelector);
    if (!input || !panel) return;

    const update = debounce(() => {
      const value = input.value.trim();
      if (!value) {
        panel.hidden = true;
        input.setAttribute('aria-expanded', 'false');
        return;
      }
      panel.innerHTML = suggestionMarkup(value, panel);
      panel.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    }, 140);

    input.addEventListener('input', update);
    input.addEventListener('focus', () => {
      if (input.value.trim()) update();
    });
    input.addEventListener('keydown', (e) => {
      const items = $$('.search-result', panel);
      const active = panel.querySelector('.search-result.is-active');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (!items.length) return;
        e.preventDefault();
        let index = items.indexOf(active);
        index = e.key === 'ArrowDown' ? index + 1 : index - 1;
        if (index < 0) index = items.length - 1;
        if (index >= items.length) index = 0;
        items.forEach((el) => el.classList.remove('is-active'));
        items[index].classList.add('is-active');
        items[index].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        if (active) {
          e.preventDefault();
          if (active.dataset.searchId) navigate('#/product/' + active.dataset.searchId);
          else submitSearch(active.dataset.searchAll);
        }
      } else if (e.key === 'Escape') {
        panel.hidden = true;
        input.setAttribute('aria-expanded', 'false');
      }
    });

    const form = input.closest('form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        submitSearch(input.value);
      });
    }
  }

  function submitSearch(query) {
    const q = String(query || '').trim();
    if (!q) {
      const input = $('#searchInput') || $('#searchInputMobile');
      if (input) input.focus();
      return;
    }
    closeSearchPanels();
    navigate('#/shop?q=' + encodeURIComponent(q));
  }

  /* ---------------------------------------------------------------------
     13. Checkout & order
  --------------------------------------------------------------------- */
  function renderCheckoutSummary() {
    const wrap = $('#checkoutItems');
    if (!wrap) return;
    const items = checkoutItems();
    const totals = cartTotals(items);
    if (!items.length) {
      wrap.innerHTML = '<p style="font-family:var(--font-alt);font-size:.84rem;color:var(--muted)">Your bag is empty.</p>';
    } else {
      wrap.innerHTML = items.map((item) => {
        const p = getProduct(item.id);
        if (!p) return '';
        const variant = [item.size, item.color].filter(Boolean).join(' · ');
        return '<div class="summary-item">' +
          '<div class="summary-item__media"><img src="' + imgUrl(p, 0, 140) + '" alt="" aria-hidden="true" loading="lazy" width="70" height="84"><span>' + item.qty + '</span></div>' +
          '<div class="summary-item__body"><span class="summary-item__name">' + escapeHtml(p.name) + '</span>' +
          (variant ? '<span class="summary-item__meta">' + escapeHtml(variant) + '</span>' : '') + '</div>' +
          '<span class="summary-item__price">' + money(p.price * item.qty) + '</span>' +
        '</div>';
      }).join('');
    }
    setMoney('#coSubtotal', totals.subtotal);
    setMoney('#coSavings', totals.savings);
    setMoney('#coDelivery', totals.delivery === 0 ? 'Free' : money(totals.delivery));
    setMoney('#coDiscount', '−' + money(totals.promoDiscount));
    setMoney('#coTotal', totals.total);
    const row = $('#coDiscountRow');
    if (row) row.hidden = totals.promoDiscount === 0;
    const place = $('#placeOrder');
    if (place) {
      place.disabled = checkoutItems().length === 0;
      place.innerHTML = 'Place order · ' + money(totals.total) + ' <i class="fa-solid fa-lock" aria-hidden="true"></i>';
    }
    const editBag = $('.summary-card__edit');
    if (editBag) editBag.hidden = isBuyNowCheckout();
    applyPaymentMethods();
  }

  const checkoutRules = {
    fullName: (v) => (v.trim().length >= 3 ? '' : 'Please enter your full name'),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email address'),
    phone: (v) => (/^[6-9]\d{9}$/.test(v.replace(/\s|-/g, '')) ? '' : 'Enter a valid 10-digit mobile number'),
    address: (v) => (v.trim().length >= 10 ? '' : 'Add your building, street and area'),
    city: (v) => (v.trim().length >= 2 ? '' : 'Enter your city'),
    state: (v) => (v ? '' : 'Select your state'),
    pincode: (v) => (/^\d{6}$/.test(v.trim()) ? '' : 'Enter a valid 6-digit PIN code')
  };

  function setFieldError(name, message) {
    const input = $('#checkoutForm [name="' + name + '"]');
    const error = $('#err-' + name);
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (error) error.textContent = message;
  }

  function validateCheckout() {
    let firstInvalid = null;
    Object.keys(checkoutRules).forEach((name) => {
      const input = $('#checkoutForm [name="' + name + '"]');
      if (!input) return;
      const message = checkoutRules[name](input.value || '');
      setFieldError(name, message);
      if (message && !firstInvalid) firstInvalid = input;
    });
    return firstInvalid;
  }

  function makeOrderId() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let id = '';
    for (let i = 0; i < 6; i++) id += chars.charAt(Math.floor(Math.random() * chars.length));
    return 'AUR-' + id;
  }

  /* ---- Current location for checkout ---- */
  let checkoutCoords = null;

  function mapLink(lat, lng) {
    return 'https://www.google.com/maps/search/?api=1&query=' + lat + ',' + lng;
  }

  function fillCheckoutFromAddress(a) {
    const form = $('#checkoutForm');
    if (!form || !a) return;
    const setIfEmpty = (name, value) => {
      const el = form.querySelector('[name="' + name + '"]');
      if (!el || !value) return;
      if (el.value && String(el.value).trim()) return;
      el.value = value;
      el.dispatchEvent(new Event('input', { bubbles: true }));
    };
    const street = [a.house_number, a.road, a.suburb || a.neighbourhood || a.quarter].filter(Boolean).join(', ');
    const fallbackLine = a.display_name ? String(a.display_name).split(',').slice(0, 3).join(',').trim() : '';
    setIfEmpty('address', street || fallbackLine);
    setIfEmpty('landmark', a.suburb || a.neighbourhood || '');
    setIfEmpty('city', a.city || a.town || a.village || a.state_district || a.county || '');
    const pin = String(a.postcode || '').replace(/\D/g, '').slice(0, 6);
    if (pin.length === 6) setIfEmpty('pincode', pin);
    const select = form.querySelector('[name="state"]');
    const stateName = String(a.state || '').toLowerCase();
    if (select && !select.value && stateName) {
      const match = Array.from(select.options).find((o) => o.value && (o.value.toLowerCase() === stateName || stateName.indexOf(o.value.toLowerCase()) === 0));
      if (match) {
        select.value = match.value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  }

  async function reverseGeocode(lat, lng) {
    try {
      const res = await fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&lat=' + lat + '&lon=' + lng, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const data = await res.json();
        if (data && data.address) return data.address;
      }
    } catch (err) {
      /* fall through to the backup provider */
    }
    try {
      const res = await fetch('https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + lat + '&longitude=' + lng + '&localityLanguage=en');
      if (!res.ok) return null;
      const d = await res.json();
      return {
        road: d.locality || '',
        city: d.city || d.locality || '',
        state: d.principalSubdivision || '',
        postcode: d.postcode || ''
      };
    } catch (err) {
      return null;
    }
  }

  function renderGeoStatus(lat, lng, addr) {
    const status = $('#geoStatus');
    if (!status) return;
    status.classList.remove('is-error');
    const label = addr ? 'Location added — please check the address above.' : 'Location captured — the map link will be saved with your order.';
    status.innerHTML = escapeHtml(label) + ' <a href="' + mapLink(lat, lng) + '" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>';
  }

  function useCurrentLocation() {
    const status = $('#geoStatus');
    const btn = $('#useLocation');
    if (!navigator.geolocation) {
      if (status) { status.classList.add('is-error'); status.textContent = 'This browser cannot share your location — type the address instead.'; }
      return;
    }
    if (status) { status.classList.remove('is-error'); status.textContent = 'Getting your location…'; }
    if (btn) btn.disabled = true;
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = Number(pos.coords.latitude.toFixed(6));
      const lng = Number(pos.coords.longitude.toFixed(6));
      checkoutCoords = { lat: lat, lng: lng };
      const addr = await reverseGeocode(lat, lng);
      if (addr) fillCheckoutFromAddress(addr);
      renderGeoStatus(lat, lng, addr);
      if (btn) btn.disabled = false;
      toast('Location added to your address.');
    }, (err) => {
      if (status) {
        status.classList.add('is-error');
        status.textContent = err && err.code === 1
          ? 'Location permission blocked. Allow it in your browser settings, or type the address.'
          : 'Could not get your location. Please type the address.';
      }
      if (btn) btn.disabled = false;
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  }

  function placeOrder(event) {
    event.preventDefault();
    if (!authUser) {
      requireAuth('Sign in with Google to place your order.', () => placeOrder(event));
      return;
    }
    if (!checkoutItems().length) {
      toast('Your bag is empty — add something first.', { warn: true });
      navigate('#/shop');
      return;
    }
    const invalid = validateCheckout();
    if (invalid) {
      toast('Please check the highlighted details.', { warn: true });
      invalid.focus();
      invalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const paymentInput = $('#checkoutForm [name="payment"]:checked');
    const online = paymentInput && paymentInput.value === 'online';
    const built = readCheckoutOrder();
    if (online) {
      startOnlinePayment(built.order, built.buyMode, $('#placeOrder'));
      return;
    }
    finalizeOrder(built.order, built.buyMode);
  }

  function readCheckoutOrder() {
    const data = new FormData($('#checkoutForm'));
    const buyMode = isBuyNowCheckout();
    const orderItems = checkoutItems();
    const totals = cartTotals(orderItems);
    const eta = new Date();
    eta.setDate(eta.getDate() + 4);
    const paymentValue = String(data.get('payment') || 'cod');
    const order = {
      id: makeOrderId(),
      name: String(data.get('fullName') || '').trim(),
      email: String(data.get('email') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      address: String(data.get('address') || '').trim(),
      landmark: String(data.get('landmark') || '').trim(),
      city: String(data.get('city') || '').trim(),
      state: String(data.get('state') || '').trim(),
      pincode: String(data.get('pincode') || '').trim(),
      payment: paymentValue === 'online' ? 'Online payment (Razorpay)' : 'Cash on delivery',
      paymentStatus: paymentValue === 'online' ? 'pending' : 'cod',
      items: orderItems.map((item) => {
        const p = getProduct(item.id);
        return { id: item.id, name: p ? p.name : 'Item', qty: Number(item.qty) || 1, size: item.size == null ? '' : item.size, color: item.color == null ? '' : item.color, price: p ? Number(unitPrice(p, item.size)) || 0 : 0 };
      }),
      totals,
      eta: eta.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }),
      placedAt: new Date().toLocaleString('en-IN'),
      location: checkoutCoords
        ? { lat: checkoutCoords.lat, lng: checkoutCoords.lng, mapUrl: mapLink(checkoutCoords.lat, checkoutCoords.lng) }
        : null
    };
    return { order: order, buyMode: buyMode, online: paymentValue === 'online' };
  }

  function finalizeOrder(order, buyMode) {
    if (fbDb) {
      const uid = fbAuth && fbAuth.currentUser ? fbAuth.currentUser.uid : '';
      const payload = JSON.parse(JSON.stringify(Object.assign({}, order, {
        status: 'pending',
        uid: uid || '',
        userEmail: authUser && authUser.email ? authUser.email : order.email,
        createdAt: Date.now(),
        statusUpdatedAt: Date.now()
      })));
      fbDb.collection('orders').doc(order.id).set(payload).catch((err) => console.warn('AURA VERCEL: order could not be saved to Firestore.', err));
    }
    const enrichedOrder = Object.assign({}, order, { status: 'pending', createdAt: Date.now(), statusUpdatedAt: Date.now() });
    state.lastOrder = enrichedOrder;
    store.set('lastOrder', enrichedOrder);
    if (state.orderIds.indexOf(order.id) === -1) state.orderIds.unshift(order.id);
    state.orderIds = state.orderIds.slice(0, 40);
    store.set('orderIds', state.orderIds);
    state.ordersCache[order.id] = enrichedOrder;
    store.set('ordersCache', state.ordersCache);
    state.customerEmail = order.email || '';
    store.set('customerEmail', state.customerEmail);
    if (buyMode) {
      state.buyNow = null;
      state.checkoutMode = 'cart';
    } else {
      state.cart = [];
      state.promo = '';
      store.set('cart', []);
      store.set('promo', '');
    }
    saveCart();
    updateBadges();
    renderOrder(order);
    navigate('#/order');
    toast('Order placed — thank you, ' + order.name.split(' ')[0] + '!');
  }

  const PENDING_PAYMENT_KEY = 'auraPendingPayment';

  async function startOnlinePayment(order, buyMode, btn) {
    if (typeof window.Razorpay !== 'function') {
      toast('Payment could not start. Please refresh the page and try again.', { warn: true });
      return;
    }
    const original = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = 'Starting secure payment… <i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>';
    }
    let pendingStored = false;
    try {
      const res = await fetch('/api/razorpay?action=create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order: {
            id: order.id,
            amount: order.totals.total,
            name: order.name,
            email: order.email,
            phone: order.phone
          }
        })
      });
      const data = await res.json().catch(function () { return {}; });
      if (!res.ok || !data.order_id || !data.key_id) throw new Error(data.message || 'Could not start online payment.');
      try {
        localStorage.setItem(PENDING_PAYMENT_KEY, JSON.stringify({ order: order, buyMode: buyMode, rpOrderId: data.order_id }));
        pendingStored = true;
      } catch (err) { /* storage may be blocked */ }

      const rzp = new window.Razorpay({
        key: data.key_id,
        amount: Math.round(Number(data.amount || order.totals.total) * 100),
        currency: 'INR',
        name: 'AURA VERCEL',
        description: 'Order ' + order.id,
        order_id: data.order_id,
        prefill: {
          name: order.name,
          email: order.email,
          contact: String(order.phone || '').replace(/\D/g, '').slice(-10)
        },
        theme: { color: '#1A1720' },
        handler: async function (response) {
          try {
            const vres = await fetch('/api/razorpay?action=verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              })
            });
            const vdata = await vres.json().catch(function () { return {}; });
            if (!vres.ok || !vdata.verified) throw new Error(vdata.message || 'Payment could not be verified.');
            try { localStorage.removeItem(PENDING_PAYMENT_KEY); } catch (err) {}
            order.payment = 'Online payment (Razorpay)';
            order.paymentStatus = 'paid';
            order.rpOrderId = response.razorpay_order_id;
            order.rpPaymentId = response.razorpay_payment_id;
            finalizeOrder(order, !!buyMode);
          } catch (err) {
            toast((err && err.message) ? err.message : 'Payment could not be verified. Please contact support.', { warn: true });
            if (btn) { btn.disabled = false; btn.innerHTML = original; }
          }
        },
        modal: {
          ondismiss: function () {
            try { localStorage.removeItem(PENDING_PAYMENT_KEY); } catch (err) {}
            if (btn) { btn.disabled = false; btn.innerHTML = original; }
            toast('Payment was cancelled. Your order was not placed.', { warn: true });
          }
        }
      });
      rzp.open();
    } catch (err) {
      if (pendingStored) {
        try { localStorage.removeItem(PENDING_PAYMENT_KEY); } catch (e) {}
      }
      if (btn) { btn.disabled = false; btn.innerHTML = original; }
      toast((err && err.message) ? err.message : 'Could not start online payment. Please try again.', { warn: true });
    }
  }

  async function resumePendingPayment() {
    let pending = null;
    try { pending = JSON.parse(localStorage.getItem(PENDING_PAYMENT_KEY) || 'null'); } catch (err) { pending = null; }
    const params = new URLSearchParams(location.search);
    const rpPaymentId = params.get('razorpay_payment_id') || '';
    const rpOrderId = params.get('razorpay_order_id') || '';
    const rpSignature = params.get('razorpay_signature') || '';
    if (rpPaymentId || rpOrderId || rpSignature) {
      try { history.replaceState(null, '', location.pathname + location.hash); } catch (err) {}
    }
    if (!pending && !(rpPaymentId && rpOrderId && rpSignature)) return;
    if (rpPaymentId && rpOrderId && rpSignature) {
      const orderIdToVerify = (pending && pending.rpOrderId) ? pending.rpOrderId : rpOrderId;
      if (orderIdToVerify && orderIdToVerify !== rpOrderId) {
        toast('Payment reference did not match. Please check your orders.', { warn: true });
        return;
      }
      try {
        const res = await fetch('/api/razorpay?action=verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            razorpay_order_id: rpOrderId,
            razorpay_payment_id: rpPaymentId,
            razorpay_signature: rpSignature
          })
        });
        const data = await res.json().catch(function () { return {}; });
        if (!res.ok || !data.verified) throw new Error(data.message || 'Could not verify the payment.');
        if (pending && pending.order) {
          try { localStorage.removeItem(PENDING_PAYMENT_KEY); } catch (err) {}
          pending.order.payment = 'Online payment (Razorpay)';
          pending.order.paymentStatus = 'paid';
          pending.order.rpOrderId = rpOrderId;
          pending.order.rpPaymentId = rpPaymentId;
          finalizeOrder(pending.order, !!pending.buyMode);
          return;
        }
        toast('Payment verified. Please check your orders.', { warn: true });
      } catch (err) {
        toast((err && err.message) ? err.message : 'Could not verify the payment. Please contact support.', { warn: true });
      }
      return;
    }
    // Pending order but no redirect params (user closed the modal) — just clean up.
    try { localStorage.removeItem(PENDING_PAYMENT_KEY); } catch (err) {}
  }

  function renderOrder(order) {
    if (!order) return;
    const set = (sel, value) => { const el = $(sel); if (el) el.textContent = value; };
    const cancelBtn = $('#cancelOrderBtn');
    if (cancelBtn) cancelBtn.hidden = !canCancelOrder(order);
    set('#orderName', order.name.split(' ')[0] || 'friend');
    set('#orderEmail', order.email);
    set('#orderId', order.id);
    set('#orderPayment', order.payment);
    set('#orderTotal', money(order.totals.total));
    set('#orderAddress', [order.address, order.landmark, order.city + ', ' + order.state + ' - ' + order.pincode].filter(Boolean).join(', '));
    set('#orderEta', order.eta);
    const items = $('#orderItems');
    if (items) {
      items.innerHTML = order.items.map((item) => {
        const p = getProduct(item.id);
        const variant = [item.size, item.color].filter(Boolean).join(' · ');
        return '<div class="summary-item">' +
          '<div class="summary-item__media">' + (p ? '<img src="' + imgUrl(p, 0, 140) + '" alt="" aria-hidden="true" loading="lazy" width="70" height="84">' : '') + '<span>' + item.qty + '</span></div>' +
          '<div class="summary-item__body"><span class="summary-item__name">' + escapeHtml(item.name) + '</span>' +
          (variant ? '<span class="summary-item__meta">' + escapeHtml(variant) + '</span>' : '') + '</div>' +
          '<span class="summary-item__price">' + money(item.price * item.qty) + '</span>' +
        '</div>';
      }).join('');
    }
  }

  /* ---- My orders (storefront) ---- */
  const ORDER_STATUS_META = {
    pending: { label: 'Order placed', className: 'is-pending' },
    shipped: { label: 'Shipped', className: 'is-shipped' },
    completed: { label: 'Delivered', className: 'is-done' }
  };

  function orderStatusMeta(status) {
    return ORDER_STATUS_META[status] || ORDER_STATUS_META.pending;
  }

  function orderWhen(order) {
    if (order.placedAt) return order.placedAt;
    if (order.createdAt) return new Date(Number(order.createdAt)).toLocaleString('en-IN');
    return '';
  }

  function myOrderCard(order) {
    const status = orderStatusMeta(order.status);
    const items = Array.isArray(order.items) ? order.items : [];
    const total = Number(order.totals && order.totals.total) || 0;
    const thumbs = items.slice(0, 4).map((it) => {
      const p = getProduct(it.id);
      return '<span class="my-order__thumb">' + (p ? '<img src="' + imgUrl(p, 0, 120) + '" alt="" loading="lazy" width="46" height="56">' : '') + '</span>';
    }).join('');
    const extra = items.length > 4 ? '<span class="my-order__more">+' + (items.length - 4) + ' more</span>' : '';
    const addr = [order.city, order.state].filter(Boolean).join(', ');
    return '<article class="my-order">' +
      '<div class="my-order__top"><div><strong>' + escapeHtml(order.id) + '</strong>' +
        '<span class="my-order__meta">' + escapeHtml(orderWhen(order)) + ' · ' + items.length + (items.length === 1 ? ' item' : ' items') + ' · ' + money(total) + '</span></div>' +
        '<span class="my-order__status ' + status.className + '">' + status.label + '</span></div>' +
      '<div class="my-order__items">' + thumbs + extra + '</div>' +
      (addr ? '<span class="my-order__addr">Delivering to ' + escapeHtml(addr) + '</span>' : '') +
      '<div class="my-order__foot"><span class="my-order__total">' + money(total) + '</span>' +
        cancelOrderButtonHtml(order.id, canCancelOrder(order)) +
        '<button class="btn btn--ghost btn--sm" type="button" data-order-view="' + escapeHtml(order.id) + '">View order <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button></div>' +
    '</article>';
  }

  function renderOrdersList(orders) {
    const wrap = $('#ordersList');
    if (!wrap) return;
    if (!orders.length) {
      wrap.innerHTML = '<div class="empty">' +
        '<span class="empty__icon"><i class="fa-solid fa-box" aria-hidden="true"></i></span>' +
        '<h3>No orders yet</h3>' +
        '<p>Your AURA VERCEL orders will appear here with live status the moment you check out.</p>' +
        '<a class="btn btn--primary" href="#/shop">Start shopping</a>' +
      '</div>';
      return;
    }
    wrap.innerHTML = orders.map(myOrderCard).join('');
  }

  /* Drops completed orders from a shopper's history once the retention window has passed. */
  function pruneOrderHistory(ids, cache) {
    const cutoff = Date.now() - ORDER_HISTORY_DAYS * 24 * 3600 * 1000;
    return (ids || []).filter((id) => {
      const o = cache[id];
      if (!o) return false;
      const at = Number(o.completedAt) || Number(o.statusUpdatedAt) || 0;
      if (o.status === 'completed' && at && at <= cutoff) {
        delete cache[id];
        return false;
      }
      return true;
    });
  }

  function renderOrdersFromCache() {
    const ids = pruneOrderHistory(state.orderIds, state.ordersCache);
    const orders = ids.map((id) => state.ordersCache[id]).filter(Boolean)
      .sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
    renderOrdersList(orders);
  }

  async function loadMyOrders() {
    const cache = state.ordersCache || {};
    const ids = (state.orderIds || []).slice();
    const addDoc = (doc) => {
      if (ids.indexOf(doc.id) === -1) ids.push(doc.id);
      cache[doc.id] = Object.assign({ id: doc.id }, doc.data() || {});
    };
    if (fbDb && authUser) {
      try {
        const snap = await fbDb.collection('orders').where('uid', '==', authUser.uid).get();
        snap.forEach(addDoc);
      } catch (err) {
        console.warn('AURA VERCEL: account orders could not load.', err);
      }
    }
    if (fbDb && state.customerEmail) {
      try {
        const snap = await fbDb.collection('orders').where('email', '==', state.customerEmail).get();
        snap.forEach(addDoc);
      } catch (err) {
        console.warn('AURA VERCEL: guest orders could not load.', err);
      }
    }
    if (fbDb) {
      const docs = await Promise.all(ids.slice(0, 20).map((id) => fbDb.collection('orders').doc(id).get().catch(() => null)));
      docs.forEach((doc) => {
        if (doc && doc.exists) cache[doc.id] = Object.assign({ id: doc.id }, doc.data() || {});
      });
    }
    state.orderIds = pruneOrderHistory(ids, cache);
    store.set('orderIds', state.orderIds);
    state.ordersCache = cache;
    store.set('ordersCache', cache);
    const orders = state.orderIds.map((id) => cache[id]).filter(Boolean)
      .sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
    renderOrdersList(orders);
  }

  const CANCEL_WINDOW_MS = 24 * 3600 * 1000;

  function canCancelOrder(order) {
    if (!order) return false;
    const status = String(order.status || '').toLowerCase();
    if (status && status !== 'pending') return false;
    const created = Number(order.createdAt) || Number(order.statusUpdatedAt) || 0;
    if (created && (Date.now() - created) > CANCEL_WINDOW_MS) return false;
    return true;
  }

  async function cancelOrder(orderId) {
    const order = (state.ordersCache || {})[orderId] || (state.lastOrder && state.lastOrder.id === orderId ? state.lastOrder : null);
    if (!order) { toast('Order not found.', { warn: true }); return; }
    if (!canCancelOrder(order)) { toast('This order can no longer be cancelled.', { warn: true }); return; }
    if (!window.confirm('Cancel order ' + orderId + '? It will be removed permanently.')) return;
    try {
      if (fbDb) await fbDb.collection('orders').doc(orderId).delete();
    } catch (err) {
      console.warn('AURA VERCEL: order could not be deleted.', err);
      toast('Could not cancel order. Try again.', { warn: true });
      return;
    }
    state.orderIds = (state.orderIds || []).filter((id) => id !== orderId);
    store.set('orderIds', state.orderIds);
    if (state.ordersCache) { delete state.ordersCache[orderId]; store.set('ordersCache', state.ordersCache); }
    if (state.lastOrder && state.lastOrder.id === orderId) { state.lastOrder = null; store.set('lastOrder', null); }
    toast('Order cancelled and removed.');
    const list = document.querySelector('#ordersList');
    if (list) renderOrdersFromCache();
    navigate('#/orders');
  }

  function cancelOrderButtonHtml(orderId, show) {
    if (!show) return '';
    return '<button class="btn btn--ghost btn--sm" type="button" data-order-cancel="' + escapeHtml(orderId) + '"><i class="fa-solid fa-xmark" aria-hidden="true"></i> Cancel order</button>';
  }

  function downloadReceipt() {
    const order = state.lastOrder;
    if (!order) {
      toast('No order to save yet.', { warn: true });
      return;
    }
    const lines = [
      'AURA VERCEL — ORDER SUMMARY',
      'Shop the vibe. Love the style.',
      '',
      'Order ID: ' + order.id,
      'Placed: ' + order.placedAt,
      'Customer: ' + order.name,
      'Email: ' + order.email,
      'Phone: +91 ' + order.phone,
      'Payment: ' + order.payment,
      '',
      'DELIVERY ADDRESS',
      order.address,
      order.landmark,
      order.city + ', ' + order.state + ' - ' + order.pincode,
      'Estimated delivery: ' + order.eta,
      '',
      'ITEMS',
      order.items.map((i) => i.qty + ' x ' + i.name + (i.size ? ' (' + i.size + ')' : '') + (i.color ? ' / ' + i.color : '') + ' — ' + money(i.price * i.qty)).join('\n'),
      '',
      'Subtotal: ' + money(order.totals.subtotal),
      'You save: ' + money(order.totals.savings),
      'Delivery: ' + (order.totals.delivery === 0 ? 'Free' : money(order.totals.delivery)),
      'Promo discount: ' + money(order.totals.promoDiscount),
      'TOTAL: ' + money(order.totals.total),
      '',
      'Demo order — no payment was captured and nothing will be shipped.'
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'buuzo-order-' + order.id + '.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast('Order details downloaded.');
  }

  /* ---------------------------------------------------------------------
     14. Info modal for footer pages
  --------------------------------------------------------------------- */
  function openInfoModal(key) {
    const info = INFO[key];
    if (!info) {
      toast('This page is not available in the demo store.', { warn: true });
      return;
    }
    const html =
      '<button type="button" class="modal__close" data-close-modal aria-label="Close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>' +
      '<div style="padding:clamp(22px,4vw,40px);max-width:620px" id="quickViewTitle">' +
        '<p class="eyebrow" style="margin-bottom:10px"><span class="eyebrow__dot" aria-hidden="true"></span> AURA VERCEL help</p>' +
        '<h2 style="font-size:clamp(1.6rem,1.2rem+1.4vw,2.1rem);margin-bottom:14px">' + escapeHtml(info.title) + '</h2>' +
        '<div style="display:grid;gap:11px">' + info.body.map((p) => '<p style="font-family:var(--font-alt);font-size:.9rem;color:var(--ink-2);line-height:1.65">' + escapeHtml(p) + '</p>').join('') + '</div>' +
        '<div style="margin-top:22px;display:flex;flex-wrap:wrap;gap:10px">' +
          '<a class="btn btn--primary" href="#/shop">Shop the collection <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' +
          '<a class="btn btn--ghost" href="mailto:hello@auravercel.in">Email us</a>' +
        '</div>' +
      '</div>';
    openModal(html);
  }

  /* ---------------------------------------------------------------------
     14b. SEO — per-view metadata and product structured data
  --------------------------------------------------------------------- */
  const SITE_URL = 'https://auravercel.in/';
  const SITE_ORIGIN = 'https://auravercel.in';
  const SEO_DEFAULT = {
    title: 'AURA VERCEL — Streetwear, Clothing, Sneakers, Bags & Lifestyle Store India',
    description: 'Shop AURA VERCEL for bold Indian streetwear, oversized hoodies, graphic tees, sneakers, shoes, bags, accessories, beauty and toys. Free shipping over ₹1,499, COD & 30-day returns across India.',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80'
  };

  function setHeadTag(selector, attr, value) {
    const el = document.head.querySelector(selector);
    if (el && value !== undefined && value !== null && value !== '') el.setAttribute(attr, value);
  }

  function cleanPageUrl(path) {
    if (!path) return SITE_URL;
    return SITE_ORIGIN + (path.charAt(0) === '/' ? path : '/' + path);
  }

  function setJsonLd(id, data) {
    let tag = document.getElementById(id);
    if (!data) {
      if (tag) tag.remove();
      return;
    }
    if (!tag) {
      tag = document.createElement('script');
      tag.type = 'application/ld+json';
      tag.id = id;
      document.head.appendChild(tag);
    }
    tag.textContent = JSON.stringify(data);
  }

  function updateSeo(options) {
    const o = options || {};
    const title = o.title || SEO_DEFAULT.title;
    const description = o.description || SEO_DEFAULT.description;
    const image = o.image || SEO_DEFAULT.image;
    const robots = o.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
    const canonicalUrl = cleanPageUrl(o.canonical !== undefined ? o.canonical : o.path);
    document.title = title;
    setHeadTag('meta[name="description"]', 'content', description);
    setHeadTag('meta[name="robots"]', 'content', robots);
    setHeadTag('link[rel="canonical"]', 'href', canonicalUrl);
    setHeadTag('meta[property="og:title"]', 'content', title);
    setHeadTag('meta[property="og:description"]', 'content', description);
    setHeadTag('meta[property="og:url"]', 'content', canonicalUrl);
    setHeadTag('meta[property="og:type"]', 'content', o.type || 'website');
    setHeadTag('meta[property="og:image"]', 'content', image);
    setHeadTag('meta[property="og:image:secure_url"]', 'content', image);
    setHeadTag('meta[name="twitter:url"]', 'content', canonicalUrl);
    setHeadTag('meta[name="twitter:title"]', 'content', title);
    setHeadTag('meta[name="twitter:description"]', 'content', description);
    setHeadTag('meta[name="twitter:image"]', 'content', image);
  }

  function setBreadcrumbSchema(items) {
    if (!items || !items.length) {
      setJsonLd('breadcrumb-schema', null);
      return;
    }
    setJsonLd('breadcrumb-schema', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((entry, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: entry.name,
        item: cleanPageUrl(entry.path)
      }))
    });
  }

  function setCatalogSchema(items, listName) {
    if (!items || !items.length) {
      setJsonLd('catalog-schema', null);
      return;
    }
    setJsonLd('catalog-schema', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: listName || 'AURA VERCEL Catalog',
      numberOfItems: items.length,
      itemListElement: items.slice(0, 24).map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: cleanPageUrl('/product/' + p.id),
        name: p.name,
        image: imgSrc((galleryEntries(p)[0] || {}).src || p.img[0], 800)
      }))
    });
  }

  function setProductSchema(product) {
    if (!product) {
      setJsonLd('product-schema', null);
      return;
    }
    const entries = galleryEntries(product);
    const images = entries.slice(0, 5).map((entry) => imgSrc(entry.src, 900));
    const size = defaultSize(product);
    const price = unitPrice(product, size);
    const deliveryFee = Number(product.delivery) > 0
      ? Math.round(Number(product.delivery))
      : (price >= FREE_SHIPPING ? 0 : 49);
    const productUrl = cleanPageUrl('/product/' + product.id);
    const nextYear = new Date(Date.now() + 365 * 86400 * 1000).toISOString().slice(0, 10);
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      url: productUrl,
      image: images,
      description: product.story || product.desc,
      sku: product.id.toUpperCase(),
      category: product.category,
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
    if (product.colors && product.colors.length) {
      data.color = product.colors.map((c) => c.n).join(', ');
    }
    if (product.sizes && product.sizes.length) {
      data.size = product.sizes.join(', ');
    }
    if (product.reviews > 0 && product.rating > 0) {
      data.aggregateRating = {
        '@type': 'AggregateRating',
        ratingValue: product.rating.toFixed(1),
        reviewCount: product.reviews
      };
    }
    setJsonLd('product-schema', data);
  }

  /* ---------------------------------------------------------------------
     15. Router
  --------------------------------------------------------------------- */
  let catalogReady = false;

  function parseRoute() {
    const hash = location.hash || '';
    if (hash && hash !== '#') {
      const raw = hash.replace(/^#\/?/, '');
      const parts = raw.split('?');
      return {
        path: parts[0].replace(/\/+$/, ''),
        params: new URLSearchParams(parts[1] || '')
      };
    }
    const cleanPath = (location.pathname || '/').replace(/^\/+|\/+$/g, '');
    return {
      path: cleanPath === 'index.html' ? '' : cleanPath,
      params: new URLSearchParams(location.search || '')
    };
  }

  function showView(name) {
    views.forEach((v) => {
      const el = $('#view-' + v);
      if (el) el.hidden = v !== name;
    });
    $$('.tabbar__item').forEach((tab) => {
      tab.classList.toggle('is-active', tab.dataset.tab === name);
    });
  }

  function navigate(hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  function applyShopSeo(params) {
    const f = state.filters;
    const chosen = f.collection
      ? (categories.find((c) => c.id === f.collection) || findCollection(f.collection))
      : null;
    let title = 'Shop streetwear, clothing, sneakers, bags & lifestyle — AURA VERCEL';
    let description = 'Browse the full AURA VERCEL edit: streetwear, oversized hoodies, tees, footwear, bags, accessories and beauty. Free shipping over ₹1,499 across India.';
    let canonical = '/shop';
    if (f.q) {
      title = 'Search “' + f.q + '” — AURA VERCEL';
      canonical = '/shop?q=' + encodeURIComponent(f.q);
    } else if (chosen) {
      title = chosen.name + ' — Shop at AURA VERCEL';
      description = 'Explore ' + chosen.name + ' at AURA VERCEL. Bold fits, fast India delivery and 30-day easy returns.';
      canonical = '/shop?collection=' + encodeURIComponent(chosen.id);
    } else if (f.cats.length === 1) {
      title = f.cats[0] + ' — Shop at AURA VERCEL';
      description = 'Shop ' + f.cats[0] + ' online at AURA VERCEL India with free shipping over ₹1,499.';
      canonical = '/shop?cat=' + encodeURIComponent(f.cats[0]);
    } else if (params && params.get('sort')) {
      const sortLabel = { new: 'New arrivals', popular: 'Best sellers', rating: 'Top rated', discount: 'Sale & offers' }[params.get('sort')];
      if (sortLabel) title = sortLabel + ' — AURA VERCEL';
    }
    updateSeo({ title, description, path: canonical });
    const crumbs = [{ name: 'Home', path: '' }, { name: 'Shop', path: '/shop' }];
    if (chosen) crumbs.push({ name: chosen.name, path: canonical });
    else if (f.cats.length === 1) crumbs.push({ name: f.cats[0], path: canonical });
    setBreadcrumbSchema(crumbs);
    setCatalogSchema(filteredProducts(), chosen ? chosen.name : 'AURA VERCEL Shop');
  }

  function applyProductSeo(product) {
    updateSeo({
      title: product.name + ' (' + product.category + ') — Buy Online at AURA VERCEL',
      description: (product.desc || product.story || 'Shop ' + product.name + ' at AURA VERCEL India with free shipping over ₹1,499 and 30-day returns.').slice(0, 155),
      path: '/product/' + product.id,
      type: 'product',
      image: imgSrc((galleryEntries(product)[0] || {}).src, 1200)
    });
    setProductSchema(product);
    setCatalogSchema(null);
    setBreadcrumbSchema([
      { name: 'Home', path: '' },
      { name: 'Shop', path: '/shop' },
      { name: product.category, path: '/shop?cat=' + encodeURIComponent(product.category) },
      { name: product.name, path: '/product/' + product.id }
    ]);
  }

  function route() {
    const { path, params } = parseRoute();
    closeAllOverlays(true);
    const seg = path.split('/').filter(Boolean);
    const section = seg[0] || '';

    if (!section) {
      updateSeo({ path: '' });
      setProductSchema(null);
      setBreadcrumbSchema(null);
      setCatalogSchema(PRODUCTS, 'AURA VERCEL Featured Catalog');
      showView('home');
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    if (section === 'shop') {
      closeDrawers();
      readShopParams(params);
      showView('shop');
      setProductSchema(null);
      renderShop();
      applyShopSeo(params);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    if (section === 'product') {
      const id = seg[1];
      const product = getProduct(id);
      if (!product) {
        if (!catalogReady) {
          showView('product');
          return;
        }
        toast('That product no longer exists.', { warn: true });
        navigate('#/shop');
        return;
      }
      showView('product');
      applyProductSeo(product);
      renderPDP(id);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    if (section === 'buy-now') {
      if (!state.buyNow) {
        toast('Please choose a product first.', { warn: true });
        navigate('#/shop');
        return;
      }
      state.checkoutMode = 'buy';
      showView('checkout');
      applyPaymentMethods();
      updateSeo({ title: 'Buy now — AURA VERCEL', robots: 'noindex, follow', path: '/buy-now' });
      setProductSchema(null);
      setBreadcrumbSchema(null);
      setCatalogSchema(null);
      renderCheckoutSummary();
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    if (section === 'checkout') {
      state.checkoutMode = 'cart';
      if (!state.cart.length) {
        toast('Your bag is empty — let’s find something you love.', { warn: true });
        showView('shop');
        readShopParams(new URLSearchParams());
        renderShop();
        applyShopSeo(new URLSearchParams());
        return;
      }
      showView('checkout');
      applyPaymentMethods();
      updateSeo({ title: 'Secure checkout — AURA VERCEL', robots: 'noindex, follow', path: '/checkout' });
      setProductSchema(null);
      setBreadcrumbSchema(null);
      setCatalogSchema(null);
      renderCheckoutSummary();
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    if (section === 'orders') {
      showView('orders');
      updateSeo({ title: 'My orders — AURA VERCEL', robots: 'noindex, nofollow', path: '/orders' });
      setProductSchema(null);
      setBreadcrumbSchema(null);
      setCatalogSchema(null);
      renderOrdersFromCache();
      loadMyOrders();
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    if (section === 'order') {
      if (!state.lastOrder) {
        showView('home');
        return;
      }
      renderOrder(state.lastOrder);
      showView('order');
      updateSeo({ title: 'Order ' + state.lastOrder.id + ' — AURA VERCEL', robots: 'noindex, nofollow', path: '/order' });
      setProductSchema(null);
      setBreadcrumbSchema(null);
      setCatalogSchema(null);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    if (section === 'help') {
      updateSeo({ title: 'AURA VERCEL help & policies', robots: 'noindex, follow', path: '/help' });
      openInfoModal(seg[1] || 'faq');
      return;
    }

    /* In-page anchor on the home view */
    const target = document.getElementById(section);
    if (target) {
      showView('home');
      window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
      return;
    }

    showView('home');
  }

  /* ---------------------------------------------------------------------
     16. Countdown, newsletter, misc UI
  --------------------------------------------------------------------- */
  function initCountdown() {
    const nodes = {
      days: $('#cd-days'), hours: $('#cd-hours'), mins: $('#cd-mins'), secs: $('#cd-secs')
    };
    if (!nodes.secs) return;
    let deadline = Number(store.get('flashDeadline', 0));
    if (!deadline || deadline < Date.now()) {
      deadline = Date.now() + 26 * 60 * 60 * 1000;
      store.set('flashDeadline', deadline);
    }
    let previous = '';
    const render = () => {
      const diff = Math.max(0, deadline - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      nodes.days.textContent = pad2(days);
      nodes.hours.textContent = pad2(hours);
      nodes.mins.textContent = pad2(mins);
      nodes.secs.textContent = pad2(secs);
      if (secs !== previous) {
        nodes.secs.classList.remove('is-tick');
        void nodes.secs.offsetWidth;
        nodes.secs.classList.add('is-tick');
        previous = secs;
      }
    };
    render();
    window.setInterval(render, 1000);
  }

  function bindAuth() {
    const toggle = $('#accountToggle');
    if (toggle) toggle.addEventListener('click', openAccountModal);
    const tabAccount = $('#tabAccount');
    if (tabAccount) tabAccount.addEventListener('click', openAccountModal);
    const tabOrders = $('#tabOrders');
    if (tabOrders) tabOrders.addEventListener('click', openOrders);
    const ordersList = $('#ordersList');
    if (ordersList) ordersList.addEventListener('click', (e) => {
      const cancelBtn = e.target.closest('[data-order-cancel]');
      if (cancelBtn) { cancelOrder(cancelBtn.dataset.orderCancel); return; }
      const btn = e.target.closest('[data-order-view]');
      if (!btn) return;
      const order = (state.ordersCache || {})[btn.dataset.orderView];
      if (!order) return;
      state.lastOrder = order;
      store.set('lastOrder', order);
      renderOrder(order);
      navigate('#/order');
    });

    const modal = $('#authModal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target.closest('#authGoogleBtn')) { shopperGoogleSignIn(); return; }
        if (e.target === modal || e.target.closest('#authClose')) { closeAuthModal(); return; }
        const action = e.target.closest('[data-auth-action]');
        if (action) handleAuthAction(action.dataset.authAction);
      });
    }

    const newsBtn = $('#newsletterGoogle');
    if (newsBtn) {
      newsBtn.addEventListener('click', () => {
        const status = $('#newsletterStatus');
        if (authUser) {
          if (status) status.textContent = 'You’re in! Use code AURA10 for 10% off your first order.';
          return;
        }
        requireAuth('Join the AURA VERCEL club with Google and get 10% off your first order.', () => {
          store.set('newsletter', authUser && authUser.email ? authUser.email : 'member');
          const statusEl = $('#newsletterStatus');
          if (statusEl) statusEl.textContent = 'You’re in! Use code AURA10 for 10% off your first order.';
          toast('You’re in the AURA VERCEL club — code AURA10 is yours.');
        });
      });
    }
  }

  function openOrders() {
    navigate('#/orders');
  }

  function initReveals() {
    const items = $$('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el) => observer.observe(el));
  }

  function initStickyHeader() {
    const header = $('#siteHeader');
    if (!header) return;
    const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initTabs() {
    const tabs = $('#trendTabs');
    if (!tabs) return;
    tabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-trend]');
      if (!btn) return;
      $$('[data-trend]', tabs).forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      trendFilter = btn.dataset.trend;
      homeLimits.obsessed = SECTION_PAGE;
      renderHomeSection('obsessed');
    });
  }

  /* ---------------------------------------------------------------------
     17. Global events
  --------------------------------------------------------------------- */
  function bindEvents() {
    /* Header + menus */
    $('#menuToggle').addEventListener('click', () => {
      const menu = $('#mobileMenu');
      lastFocused = document.activeElement;
      lockDrawerState(null, false);
      closeDrawers();
      menu.classList.add('is-open');
      menu.setAttribute('aria-hidden', 'false');
      $('#menuToggle').setAttribute('aria-expanded', 'true');
      refreshScrim();
      setTimeout(() => $('#menuClose').focus({ preventScroll: true }), 220);
    });
    $('#menuClose').addEventListener('click', () => {
      closeMobileMenu();
      if (lastFocused) lastFocused.focus({ preventScroll: true });
    });

    $('#searchToggle').addEventListener('click', () => {
      const sheet = $('#searchSheet');
      const open = sheet.hidden;
      sheet.hidden = !open;
      $('#searchToggle').setAttribute('aria-expanded', String(open));
      if (open) {
        $('#searchInputMobile').focus();
      }
    });
    $('#searchSheetClose').addEventListener('click', () => {
      closeSearchPanels();
      $('#searchToggle').focus();
    });

    $('#cartToggle').addEventListener('click', () => openDrawer('cart'));
    $('#wishlistToggle').addEventListener('click', () => {
      requireAuth('Sign in with Google to view your wishlist.', () => openDrawer('wishlist'));
    });

    $$('[data-close-drawer]').forEach((btn) => btn.addEventListener('click', () => closeDrawers()));
    $('#quickView').addEventListener('click', (e) => {
      if (e.target === $('#quickView') || e.target.closest('[data-close-modal]')) closeModal();
    });

    scrim.addEventListener('click', () => {
      closeDrawers();
      closeMobileMenu(true);
      closeFilters(true);
      if ($('#quickView').classList.contains('is-open')) closeModal();
      closeAuthModal();
      closeSearchPanels();
      refreshScrim();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (overlayElements().length) {
          closeDrawers();
          closeMobileMenu(true);
          closeFilters(true);
          if ($('#quickView').classList.contains('is-open')) closeModal();
          closeAuthModal();
          refreshScrim();
        }
        closeSearchPanels();
      }
      if (e.key === 'Tab') {
        const panel = $('.drawer.is-open, .modal.is-open, .mobile-menu.is-open, .filters.is-open');
        if (!panel) return;
        const focusables = $$('a[href], button:not([disabled]), input, select, textarea, summary, [tabindex]:not([tabindex="-1"])', panel)
          .filter((el) => el.offsetWidth > 0 || el.offsetHeight > 0);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
      /* "/" focuses search */
      if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
        e.preventDefault();
        if (window.matchMedia('(min-width: 900px)').matches) {
          $('#searchInput').focus();
        } else {
          const sheet = $('#searchSheet');
          sheet.hidden = false;
          $('#searchToggle').setAttribute('aria-expanded', 'true');
          $('#searchInputMobile').focus();
        }
      }
    });

    /* Cart drawer promo */
    $('#cartPromoForm').addEventListener('submit', (e) => {
      e.preventDefault();
      applyPromo($('#cartPromo').value);
    });
    $('#applyPromoCheckout').addEventListener('click', () => applyPromo($('#checkoutPromo').value));
    $('#checkoutPromo').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyPromo(e.target.value);
      }
    });

    /* Checkout form */
    const checkoutForm = $('#checkoutForm');
    checkoutForm.addEventListener('submit', placeOrder);
    const useLocation = $('#useLocation');
    if (useLocation) useLocation.addEventListener('click', useCurrentLocation);
    checkoutForm.addEventListener('input', (e) => {
      const name = e.target.name;
      if (checkoutRules[name]) {
        const input = e.target;
        if (input.getAttribute('aria-invalid') === 'true') {
          setFieldError(name, checkoutRules[name](input.value || ''));
        }
      }
    });
    checkoutForm.addEventListener('change', (e) => {
      if (e.target.name === 'state') setFieldError('state', checkoutRules.state(e.target.value));
      if (e.target.name === 'phone') setFieldError('phone', checkoutRules.phone(e.target.value));
    });
    $('#downloadReceipt').addEventListener('click', downloadReceipt);
    const cancelBtn = $('#cancelOrderBtn');
    if (cancelBtn) cancelBtn.addEventListener('click', () => {
      const order = state.lastOrder;
      if (order) cancelOrder(order.id);
    });

    /* Newsletter + shopper account */
    bindAuth();

    /* Shop filters */
    $('#sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderShop();
    });
    $('#categoryFilters').addEventListener('change', () => {
      state.filters.cats = $$('#categoryFilters input:checked').map((i) => i.value);
      renderShop();
    });
    $('#ratingFilter').addEventListener('change', (e) => {
      state.filters.rating = e.target.checked;
      renderShop();
    });
    $('#dealFilter').addEventListener('change', (e) => {
      state.filters.sale = e.target.checked;
      renderShop();
    });
    const applyPrice = debounce(() => renderShop(), 160);
    $('#priceRange').addEventListener('input', (e) => {
      state.filters.maxPrice = Number(e.target.value);
      $('#priceOutput').textContent = money(state.filters.maxPrice);
      applyPrice();
    });
    $('#clearFilters').addEventListener('click', clearAllFilters);
    $('#filterToggle').addEventListener('click', () => {
      const panel = $('#filterPanel');
      lastFocused = document.activeElement;
      panel.classList.add('is-open');
      $('#filterToggle').setAttribute('aria-expanded', 'true');
      refreshScrim();
      setTimeout(() => $('#filterClose').focus({ preventScroll: true }), 240);
    });
    $('#filterClose').addEventListener('click', () => {
      closeFilters();
      if (lastFocused) lastFocused.focus({ preventScroll: true });
    });
    $('#filterApply').addEventListener('click', () => {
      closeFilters();
      renderShop();
    });
    $('#activeFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-clear]');
      if (!btn) return;
      const value = btn.dataset.clear;
      if (value.startsWith('cat:')) {
        const cat = value.slice(4);
        state.filters.cats = state.filters.cats.filter((c) => c !== cat);
      } else if (value === 'price') {
        state.filters.maxPrice = 5000;
      } else if (value === 'rating') {
        state.filters.rating = false;
      } else if (value === 'sale') {
        state.filters.sale = false;
      } else if (value === 'q') {
        state.filters.q = '';
      }
      renderShop();
    });

    /* Delegated product actions */
    document.addEventListener('click', (e) => {
      const add = e.target.closest('[data-add]');
      if (add) {
        const p = getProduct(add.dataset.add);
        if (p) {
          const doAdd = () => {
            if (!addToCart(p.id, 1, defaultSize(p), defaultColor(p))) return;
            add.classList.add('is-added');
            add.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
            setTimeout(() => {
              add.classList.remove('is-added');
              add.innerHTML = '<i class="fa-solid fa-plus" aria-hidden="true"></i>';
            }, 1200);
          };
          if (!authUser) {
            requireAuth('Sign in with Google to add items to your bag.', doAdd);
            return;
          }
          doAdd();
        }
        return;
      }
      const wish = e.target.closest('[data-wish]');
      if (wish) {
        e.preventDefault();
        toggleWishlist(wish.dataset.wish);
        return;
      }
      const quick = e.target.closest('[data-quick]');
      if (quick) {
        openQuickView(quick.dataset.quick);
        return;
      }
      const qtyBtn = e.target.closest('[data-qty]');
      if (qtyBtn) {
        changeQty(qtyBtn.dataset.key, Number(qtyBtn.dataset.qty));
        return;
      }
      const remove = e.target.closest('[data-remove]');
      if (remove) {
        removeFromCart(remove.dataset.remove);
        return;
      }
      const move = e.target.closest('[data-move]');
      if (move) {
        const p = getProduct(move.dataset.move);
        if (p) addToCart(p.id, 1, defaultSize(p), defaultColor(p));
        return;
      }
      const closeDrawerBtn = e.target.closest('[data-close-drawer]');
      if (closeDrawerBtn) {
        closeDrawers();
        refreshScrim();
        return;
      }
      const searchId = e.target.closest('[data-search-id]');
      if (searchId) {
        navigate('#/product/' + searchId.dataset.searchId);
        closeSearchPanels();
        return;
      }
      const searchAll = e.target.closest('[data-search-all]');
      if (searchAll) {
        submitSearch(searchAll.dataset.searchAll);
        return;
      }
      const clearAll = e.target.closest('[data-clear-all]');
      if (clearAll) {
        clearAllFilters();
        return;
      }
      const info = e.target.closest('[data-info]');
      if (info) {
        e.preventDefault();
        openInfoModal(info.dataset.info);
        return;
      }
      const infoLink = e.target.closest('a[href^="#/help/"]');
      if (infoLink) {
        e.preventDefault();
        openInfoModal(infoLink.getAttribute('href').replace('#/help/', ''));
        return;
      }
      /* Close mobile menu after choosing a link */
      if (e.target.closest('#mobileMenu a') && !e.target.closest('[data-info]')) {
        closeMobileMenu(true);
        refreshScrim();
      }
      /* Close the mobile search sheet after submitting a link */
      if (e.target.closest('#searchSheet a')) closeSearchPanels();
    });

    /* Quick view interactions */
    $('#quickViewBody').addEventListener('click', (e) => {
      const color = e.target.closest('[data-qv-color]');
      if (color) {
        qv.color = color.dataset.qvColor;
        $$('#quickViewBody [data-qv-color]').forEach((b) => {
          b.classList.toggle('is-active', b === color);
          b.setAttribute('aria-pressed', String(b === color));
        });
        $('#qvColorName').textContent = qv.color;
        const colorProduct = getProduct(qv.id);
        const colorSrc = colorProduct ? (colorImageList(colorProduct, qv.color) || colorProduct.img || [])[0] : '';
        const colorImg = $('#qvImg');
        if (colorImg && colorSrc) colorImg.src = imgSrc(colorSrc, 800);
        return;
      }
      const size = e.target.closest('[data-qv-size]');
      if (size) {
        qv.size = size.dataset.qvSize;
        $$('#quickViewBody [data-qv-size]').forEach((b) => {
          b.classList.toggle('is-active', b === size);
          b.setAttribute('aria-pressed', String(b === size));
        });
        $('#qvSizeName').textContent = qv.size;
        const sizeProduct = getProduct(qv.id);
        if (sizeProduct) {
          const sizePrice = unitPrice(sizeProduct, qv.size);
          const sizeMrp = unitMrp(sizeProduct, qv.size);
          const priceEl = $('#qvPrice');
          const mrpEl = $('#qvMrp');
          const offEl = $('#qvOff');
          if (priceEl) priceEl.textContent = money(sizePrice);
          if (mrpEl) mrpEl.textContent = money(sizeMrp);
          if (offEl) offEl.textContent = (sizeMrp > sizePrice ? Math.round(((sizeMrp - sizePrice) / sizeMrp) * 100) : 0) + '% off';
        }
        return;
      }
      const qtyBtn = e.target.closest('[data-qv-qty]');
      if (qtyBtn) {
        qv.qty = clamp(qv.qty + Number(qtyBtn.dataset.qvQty), 1, MAX_QTY);
        $('#qvQty').textContent = qv.qty;
        return;
      }
      const addBtn = e.target.closest('[data-qv-add]');
      if (addBtn) {
        if (!addToCart(qv.id, qv.qty, qv.size, qv.color)) return;
        closeModal();
        openDrawer('cart');
        return;
      }
    });

    /* Close search panel on outside click */
    document.addEventListener('click', (e) => {
      $$('.search').forEach((search) => {
        if (!search.contains(e.target)) {
          const panel = search.querySelector('.search__panel');
          if (panel) panel.hidden = true;
          const input = search.querySelector('.search__input');
          if (input) input.setAttribute('aria-expanded', 'false');
        }
      });
    });

    window.addEventListener('hashchange', route);
    window.addEventListener('popstate', route);
  }

  /* ---------------------------------------------------------------------
     4b. Shopper accounts — Continue with Google
  --------------------------------------------------------------------- */
  let authUser = null;
  let pendingAuth = null;

  function authError(message) {
    const el = $('#authError');
    if (!el) return;
    el.hidden = false;
    el.textContent = message;
  }

  function renderAuthBody(message) {
    const body = $('#authBody');
    if (!body) return;
    if (authUser) {
      const name = authUser.displayName || (authUser.email || '').split('@')[0] || 'AURA VERCEL shopper';
      const initial = escapeHtml(name.charAt(0).toUpperCase());
      const email = authUser.email ? escapeHtml(authUser.email) : '';
      body.innerHTML =
        '<div class="auth-profile">' +
          '<span class="auth-avatar" aria-hidden="true">' + initial + '</span>' +
          '<div><h2 id="authTitle">' + escapeHtml(name) + '</h2>' +
            (email ? '<p class="auth-profile__email">' + email + '</p>' : '') + '</div>' +
        '</div>' +
        '<div class="auth-links">' +
          '<button type="button" class="auth-link" data-auth-action="orders"><i class="fa-solid fa-box" aria-hidden="true"></i><span>My orders</span><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>' +
          '<button type="button" class="auth-link" data-auth-action="wishlist"><i class="fa-regular fa-heart" aria-hidden="true"></i><span>Wishlist</span><em>' + state.wishlist.length + '</em><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>' +
          '<button type="button" class="auth-link" data-auth-action="bag"><i class="fa-solid fa-bag-shopping" aria-hidden="true"></i><span>Your bag</span><em>' + cartTotals().count + '</em><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>' +
        '</div>' +
        '<button type="button" class="btn btn--ghost btn--block auth-signout" data-auth-action="signout">Sign out</button>' +
        '<p class="auth-fine">Signed in securely with Google.</p>';
      return;
    }
    body.innerHTML =
      '<p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true"></span> AURA VERCEL account</p>' +
      '<h2 id="authTitle">Continue with Google</h2>' +
      '<p class="auth-sub">' + escapeHtml(message || 'Sign in to save favourites, build your bag and track your orders.') + '</p>' +
      '<button type="button" class="btn btn--google btn--block" id="authGoogleBtn"><i class="fa-brands fa-google" aria-hidden="true"></i> Continue with Google</button>' +
      '<p class="auth-error" id="authError" role="alert" hidden></p>' +
      '<p class="auth-fine">We only receive your name and email from Google.</p>';
  }

  function openAuthModal(options) {
    const opts = options || {};
    if (typeof opts.then === 'function') pendingAuth = opts.then;
    const modal = $('#authModal');
    if (!modal) return;
    renderAuthBody(opts.message);
    lastFocused = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    refreshScrim();
    const target = modal.querySelector('#authGoogleBtn, .auth-link');
    if (target) setTimeout(() => target.focus({ preventScroll: true }), 200);
  }

  function closeAuthModal() {
    const modal = $('#authModal');
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    pendingAuth = null;
    refreshScrim();
  }

  function requireAuth(message, then) {
    if (authUser) {
      if (typeof then === 'function') then();
      return true;
    }
    openAuthModal({ message: message, then: then });
    return false;
  }

  function openAccountModal() {
    if (!authUser) {
      openAuthModal({ message: 'Sign in with Google to see your orders, wishlist and bag.' });
      return;
    }
    pendingAuth = null;
    openAuthModal({});
  }

  async function shopperGoogleSignIn() {
    const btn = $('#authGoogleBtn');
    if (!fbAuth) {
      authError('Google sign-in is unavailable. Check your connection and reload.');
      return;
    }
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Connecting…';
    }
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const result = await fbAuth.signInWithPopup(provider);
      authUser = (result && result.user) || authUser;
      const done = pendingAuth;
      pendingAuth = null;
      closeAuthModal();
      if (typeof done === 'function') done();
      const firstName = (authUser && authUser.displayName ? authUser.displayName : 'shopper').split(' ')[0];
      toast('Welcome, ' + escapeHtml(firstName) + '!');
    } catch (err) {
      const code = err && err.code ? err.code : '';
      if (code === 'auth/popup-blocked' || code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        authError('Google sign-in did not finish. Allow popups for this site and try again.');
      } else if (code === 'auth/unauthorized-domain') {
        authError('This domain is not authorised in Firebase Auth. Add it under Authentication → Settings → Authorised domains.');
      } else {
        authError('Sign-in failed. ' + (err && err.message ? err.message : 'Please try again.'));
      }
    } finally {
      const googleBtn = $('#authGoogleBtn');
      if (googleBtn) {
        googleBtn.disabled = false;
        googleBtn.innerHTML = '<i class="fa-brands fa-google" aria-hidden="true"></i> Continue with Google';
      }
    }
  }

  function handleAuthAction(action) {
    if (action === 'orders') {
      closeAuthModal();
      navigate('#/orders');
      return;
    }
    if (action === 'wishlist') {
      closeAuthModal();
      openDrawer('wishlist');
      return;
    }
    if (action === 'bag') {
      closeAuthModal();
      openDrawer('cart');
      return;
    }
    if (action === 'signout') {
      if (!fbAuth) return;
      fbAuth.signOut().then(() => {
        authUser = null;
        closeAuthModal();
        toast('Signed out of your AURA VERCEL account.');
      }).catch(() => authError('Could not sign out. Please try again.'));
    }
  }

  /* ---------------------------------------------------------------------
     17b. Admin studio — logo gate, product CRUD, Cloudinary
  --------------------------------------------------------------------- */
  let fbAuth = null;
  let fbDb = null;
  let editorColors = [];
  let editorSizes = [];
  let logoClicks = 0;
  let logoTimer = 0;

  function initBackend() {
    if (!window.firebase || typeof firebase.initializeApp !== 'function') return;
    try {
      const app = firebase.apps && firebase.apps.length ? firebase.app() : firebase.initializeApp(FIREBASE_CONFIG);
      fbAuth = firebase.auth(app);
      fbDb = firebase.firestore(app);
      if (typeof fbAuth.onAuthStateChanged === 'function') {
        fbAuth.onAuthStateChanged((user) => {
          authUser = user || null;
          const modal = $('#authModal');
          if (modal && modal.classList.contains('is-open') && !user) {
            renderAuthBody('Sign in with Google to continue.');
          }
        });
      }
    } catch (err) {
      console.warn('AURA VERCEL studio: Firebase could not start.', err);
    }
  }

  function normalizeProduct(id, data) {
    const price = Math.max(1, Math.round(Number(data.price) || 0));
    const mrp = Math.max(price, Math.round(Number(data.mrp) || price));
    const images = Array.isArray(data.img) ? data.img.filter(Boolean) : (data.img ? [data.img] : []);
    const stamp = data.createdAt && typeof data.createdAt.toMillis === 'function'
      ? data.createdAt.toMillis()
      : (Number(data.createdAt) || Date.now());
    return {
      id: id,
      name: String(data.name || 'Untitled product'),
      category: String(data.category || 'Uncategorised'),
      price: price,
      mrp: mrp,
      delivery: Math.max(0, Math.round(Number(data.delivery) || 0)),
      rating: clamp(Number(data.rating) || 4.6, 0, 5),
      reviews: Math.max(0, Math.round(Number(data.reviews) || 0)),
      sold: Math.max(0, Math.round(Number(data.sold) || 0)),
      badge: data.badge ? String(data.badge) : '',
      badgeType: data.badgeType ? String(data.badgeType) : '',
      desc: String(data.desc || ''),
      story: String(data.story || data.desc || ''),
      img: images.length ? images.map(String) : ['1441986300917-64674bd600d8'],
      colors: Array.isArray(data.colors)
        ? data.colors.map((c) => ({ n: String(c.n || 'Default'), h: String(c.h || '#EEEEEE') }))
        : [],
      colorImages: data.colorImages && typeof data.colorImages === 'object'
        ? Object.keys(data.colorImages).reduce((acc, key) => {
            const list = Array.isArray(data.colorImages[key])
              ? data.colorImages[key].filter(Boolean).map(String)
              : [];
            if (list.length) acc[key] = list;
            return acc;
          }, {})
        : {},
      sizes: Array.isArray(data.sizes) ? data.sizes.map(String) : [],
      sizePrices: data.sizePrices && typeof data.sizePrices === 'object'
        ? Object.keys(data.sizePrices).reduce((acc, key) => {
            const value = Number(data.sizePrices[key]);
            if (value > 0) acc[key] = Math.round(value);
            return acc;
          }, {})
        : {},
      stamp: stamp,
      /* Storefront sorts 'new' ascending: smaller number = newer product. */
      createdAt: -stamp / 1000
    };
  }

  function rebuildFeaturedLists() {
    const bySold = PRODUCTS.slice().sort((a, b) => b.sold - a.sold).map((p) => p.id);
    const byDate = PRODUCTS.slice().sort((a, b) => a.createdAt - b.createdAt).map((p) => p.id);
    const byDiscount = PRODUCTS.slice().sort((a, b) => pct(b) - pct(a)).map((p) => p.id);
    const take = (arr, n) => arr.slice(0, Math.max(0, Math.min(n, arr.length)));
    TRENDING_IDS.length = 0;
    TRENDING_IDS.push(...take(bySold, 8));
    BEST_IDS.length = 0;
    BEST_IDS.push(...take(bySold, 4));
    NEW_IDS.length = 0;
    NEW_IDS.push(...take(byDate, 4));
    FLASH_IDS.length = 0;
    FLASH_IDS.push(...take(byDiscount, 4));
  }

  function refreshStorefront() {
    rebuildFeaturedLists();
    initHomeGrids();
    renderNavCategories();
    renderCategoryGrid();
    renderCollectionGrid();
    renderCategoryFilters();
    renderShop();
    const parsed = parseRoute();
    const seg = parsed.path.split('/').filter(Boolean);
    const section = seg[0] || '';
    if (!section) {
      setCatalogSchema(PRODUCTS, 'AURA VERCEL Featured Catalog');
    } else if (section === 'shop') {
      applyShopSeo(parsed.params);
    } else if (section === 'product') {
      const id = seg[1];
      const product = getProduct(id);
      if (product) {
        applyProductSeo(product);
        renderPDP(id);
      } else if (catalogReady) {
        toast('That product no longer exists.', { warn: true });
        navigate('#/shop');
      }
    }
    syncWishlistButtons();
  }

  async function loadCatalogFromCloud() {
    if (!fbDb) {
      catalogReady = true;
      refreshStorefront();
      return;
    }
    try {
      const snap = await fbDb.collection('products').get();
      if (snap && !snap.empty) {
        const items = [];
        snap.forEach((doc) => items.push(normalizeProduct(doc.id, doc.data())));
        items.sort((a, b) => a.createdAt - b.createdAt);
        PRODUCTS.length = 0;
        items.forEach((p) => PRODUCTS.push(p));
      }
    } catch (err) {
      console.warn('AURA VERCEL studio: catalog could not be loaded from Firestore.', err);
    } finally {
      catalogReady = true;
      refreshStorefront();
    }
  }

  /* ---- Gate ---- */
  function openAdminGate() {
    const gate = $('#adminGate');
    if (!gate) return;
    gate.classList.add('is-open');
    gate.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    const form = $('#adminLoginForm');
    const error = $('#adminError');
    if (form) form.hidden = false;
    if (error) { error.hidden = true; error.textContent = ''; }
    const pass = $('#adminPassword');
    if (pass) pass.value = '';
    setTimeout(() => { if (pass) pass.focus({ preventScroll: true }); }, 220);
  }

  function closeAdminGate() {
    const gate = $('#adminGate');
    if (!gate) return;
    gate.classList.remove('is-open');
    gate.setAttribute('aria-hidden', 'true');
    if ($('#adminPanel') && !$('#adminPanel').hidden) return;
    document.body.classList.remove('is-locked');
  }

  function handleAdminLogin(e) {
    e.preventDefault();
    const pass = $('#adminPassword');
    const error = $('#adminError');
    if (!pass || !error) return;
    if (pass.value !== ADMIN_PASSWORD) {
      error.hidden = false;
      error.textContent = 'That password is not right. Try again.';
      pass.select();
      pass.focus({ preventScroll: true });
      return;
    }
    error.hidden = true;
    closeAdminGate();
    openAdminPanel();
  }

  /* ---- Panel ---- */
  function openAdminPanel() {
    const panel = $('#adminPanel');
    if (!panel) return;
    panel.hidden = false;
    document.body.classList.add('is-locked');
    const status = $('#adminStatus');
    if (status) status.textContent = fbDb ? '' : 'Cloud sync unavailable — changes will not be saved.';
    renderAdminList();
    reconcileCategoryProducts();
    showAdminView('products');
    const closeBtn = $('#adminClose');
    if (closeBtn) setTimeout(() => closeBtn.focus({ preventScroll: true }), 120);
  }

  function closeAdminPanel() {
    const panel = $('#adminPanel');
    if (panel) panel.hidden = true;
    closeAdminEditor();
    document.body.classList.remove('is-locked');
  }

  function renderAdminList() {
    const list = $('#adminList');
    if (!list) return;
    const count = $('#adminCount');
    if (count) {
      count.textContent = PRODUCTS.length + (PRODUCTS.length === 1 ? ' product' : ' products') +
        (fbDb ? ' · synced with Firestore' : ' · local catalog');
    }
    if (!PRODUCTS.length) {
      list.innerHTML =
        '<div class="admin-empty">' +
          '<i class="fa-solid fa-box-open" aria-hidden="true"></i>' +
          '<h2>No products yet</h2>' +
          '<p>Add your first product, or import the starter catalog and start editing.</p>' +
          '<button class="btn btn--primary btn--sm" type="button" data-admin-action="new"><i class="fa-solid fa-plus" aria-hidden="true"></i> Add product</button>' +
        '</div>';
      return;
    }
    list.innerHTML = PRODUCTS.map((p) =>
      '<article class="admin-row">' +
        '<img class="admin-row__img" src="' + imgSrc((p.img && p.img[0]) || '', 180) + '" alt="" width="64" height="80" loading="lazy">' +
        '<div class="admin-row__main">' +
          '<h3>' + escapeHtml(p.name) + '</h3>' +
          '<p>' + escapeHtml(p.category) + ' · ' + money(p.price) +
            (p.badge ? ' · ' + escapeHtml(p.badge) : '') + '</p>' +
        '</div>' +
        '<span class="admin-row__imgs">' + (p.img ? p.img.length : 0) + ' img</span>' +
        '<div class="admin-row__actions">' +
          '<button class="admin-icon-btn" type="button" data-admin-action="edit" data-id="' + escapeHtml(p.id) + '" aria-label="Edit ' + escapeHtml(p.name) + '"><i class="fa-solid fa-pen" aria-hidden="true"></i></button>' +
          '<button class="admin-icon-btn admin-icon-btn--danger" type="button" data-admin-action="delete" data-id="' + escapeHtml(p.id) + '" aria-label="Delete ' + escapeHtml(p.name) + '"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>' +
        '</div>' +
      '</article>'
    ).join('');
  }

  /* ---- Product editor ---- */
  function clearEditorMessages() {
    const error = $('#apFormError');
    const status = $('#apUploadStatus');
    if (error) { error.hidden = true; error.textContent = ''; }
    if (status) { status.textContent = ''; status.classList.remove('is-error'); }
  }

  /* A category owns its products; the product's category name is the source of truth. */
  function categoryProductIds(cat) {
    const ids = cat.productIds.slice();
    PRODUCTS.forEach((p) => { if (p.category === cat.name && ids.indexOf(p.id) === -1) ids.push(p.id); });
    return ids;
  }

  async function saveCategoryLinks(cat, ids) {
    cat.productIds = ids;
    if (!fbDb) return true;
    try {
      await fbDb.collection('categories').doc(cat.id).set({ productIds: ids }, { merge: true });
      return true;
    } catch (err) {
      console.warn('AURA VERCEL studio: category link could not be saved.', err);
      return false;
    }
  }

  /* Put the saved product into its chosen category and out of any other one. */
  async function syncProductCategories(productId, categoryName) {
    const target = categories.find((c) => c.name === categoryName);
    const pending = [];
    if (target && target.productIds.indexOf(productId) === -1) {
      pending.push(saveCategoryLinks(target, target.productIds.concat(productId)));
    }
    categories.forEach((c) => {
      if (c !== target && c.productIds.indexOf(productId) > -1) {
        pending.push(saveCategoryLinks(c, c.productIds.filter((pid) => pid !== productId)));
      }
    });
    if (pending.length) await Promise.all(pending);
    renderCategoryGrid();
    renderAdminCategoryList();
  }

  async function unlinkProductFromCategories(productId) {
    const pending = categories
      .filter((c) => c.productIds.indexOf(productId) > -1)
      .map((c) => saveCategoryLinks(c, c.productIds.filter((pid) => pid !== productId)));
    if (pending.length) await Promise.all(pending);
    renderCategoryGrid();
    renderAdminCategoryList();
  }

  /* Repairs categories saved before product links were written. */
  async function reconcileCategoryProducts() {
    if (!categories.length || !PRODUCTS.length) return;
    const pending = [];
    categories.forEach((c) => {
      const expected = categoryProductIds(c);
      if (expected.length !== c.productIds.length) pending.push(saveCategoryLinks(c, expected));
    });
    if (!pending.length) return;
    await Promise.all(pending);
    renderCategoryGrid();
    renderAdminCategoryList();
    const status = $('#adminStatus');
    if (status) status.textContent = 'Category links repaired.';
  }

  /* The category picker lists only categories the studio has actually created. */
  function renderProductCategoryOptions(selected) {
    const select = $('#apCategory');
    if (!select) return;
    const list = categories.map((c) => c.name);
    if (selected && list.indexOf(selected) === -1) list.unshift(selected);
    select.innerHTML = list.length
      ? list.map((name) => '<option value="' + escapeHtml(name) + '">' + escapeHtml(name) + '</option>').join('')
      : '<option value="">No categories yet — add a category first</option>';
    select.disabled = !list.length;
    select.value = selected && list.indexOf(selected) > -1 ? selected : (list[0] || '');
  }

  function openProductEditor(id) {
    const p = id ? getProduct(id) : null;
    const title = $('#adminEditorTitle');
    if (!title) return;
    editorColors = p && p.colors && p.colors.length
      ? p.colors.map((c) => ({
          n: c.n,
          h: c.h,
          images: (p.colorImages && p.colorImages[c.n]) || (c.n === p.colors[0].n && p.img ? p.img.slice() : [])
        }))
      : [{ n: 'Default', h: '#F0E7D8', images: p && p.img ? p.img.slice() : [] }];
    editorSizes = p && p.sizes && p.sizes.length
      ? p.sizes.map((s) => ({ name: s, price: p.sizePrices && p.sizePrices[s] ? p.sizePrices[s] : '' }))
      : [{ name: '', price: '' }];
    title.textContent = p ? 'Edit product' : 'Add product';
    $('#apId').value = p ? p.id : '';
    $('#apName').value = p ? p.name : '';
    renderProductCategoryOptions(p ? p.category : '');
    $('#apPrice').value = p ? p.price : '';
    $('#apMrp').value = p ? p.mrp : '';
    $('#apDelivery').value = p && p.delivery ? p.delivery : '';
    $('#apBadge').value = p && p.badge ? p.badge : '';
    $('#apBadgeType').value = p && p.badgeType ? p.badgeType : '';
    $('#apDesc').value = p ? p.desc : '';
    $('#apStory').value = p ? p.story : '';
    $('#apRating').value = p ? p.rating : '';
    $('#apReviews').value = p ? p.reviews : '';
    clearEditorMessages();
    renderColorBlocks();
    renderSizeBlocks();
    const editor = $('#adminEditor');
    editor.hidden = false;
    setTimeout(() => { $('#apName').focus({ preventScroll: true }); }, 160);
  }

  function closeAdminEditor() {
    const editor = $('#adminEditor');
    if (editor) editor.hidden = true;
    editorColors = [];
    editorSizes = [];
    const status = $('#apUploadStatus');
    if (status) { status.textContent = ''; status.classList.remove('is-error'); }
  }

  function syncEditorFromDom() {
    $$('[data-color-name]').forEach((input) => {
      const i = Number(input.dataset.colorName);
      if (editorColors[i]) editorColors[i].n = input.value;
    });
    $$('[data-color-hex]').forEach((input) => {
      const i = Number(input.dataset.colorHex);
      if (editorColors[i]) editorColors[i].h = input.value;
    });
    $$('[data-size-name]').forEach((input) => {
      const i = Number(input.dataset.sizeName);
      if (editorSizes[i]) editorSizes[i].name = input.value;
    });
    $$('[data-size-price]').forEach((input) => {
      const i = Number(input.dataset.sizePrice);
      if (editorSizes[i]) editorSizes[i].price = input.value === '' ? '' : Math.round(Number(input.value) || 0);
    });
  }

  function colorThumbsMarkup(images, colorIndex) {
    if (!images.length) return '<p class="admin-hint">No images for this colour yet.</p>';
    return images.map((src, i) =>
      '<figure class="admin-thumb">' +
        '<img src="' + imgSrc(src, 200) + '" alt="Colour image ' + (i + 1) + '">' +
        (i === 0 ? '<figcaption>Main</figcaption>' : '') +
        '<button type="button" data-color-thumb-remove="' + colorIndex + ':' + i + '" aria-label="Remove image ' + (i + 1) + '"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>' +
      '</figure>'
    ).join('');
  }

  function renderColorBlocks() {
    const wrap = $('#apColorsWrap');
    if (!wrap) return;
    if (!editorColors.length) {
      wrap.innerHTML = '<p class="admin-hint">No colours yet — add one colour to attach images.</p>';
      return;
    }
    wrap.innerHTML = editorColors.map((c, i) =>
      '<div class="admin-color">' +
        '<div class="admin-color__head">' +
          '<input type="color" value="' + c.h + '" data-color-hex="' + i + '" aria-label="Colour swatch">' +
          '<input type="text" value="' + escapeHtml(c.n) + '" data-color-name="' + i + '" maxlength="18" placeholder="Colour name" aria-label="Colour name">' +
          '<button type="button" class="admin-icon-btn admin-icon-btn--danger" data-color-remove="' + i + '" aria-label="Remove colour ' + escapeHtml(c.n) + '"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>' +
        '</div>' +
        '<div class="admin-color__images">' +
          '<label class="admin-upload__btn" for="apColorFile' + i + '"><i class="fa-solid fa-cloud-arrow-up" aria-hidden="true"></i> Upload images</label>' +
          '<input type="file" id="apColorFile' + i + '" data-color-file="' + i + '" accept="image/*" multiple hidden>' +
          '<div class="admin-thumbs">' + colorThumbsMarkup(c.images, i) + '</div>' +
        '</div>' +
      '</div>'
    ).join('');
  }

  function renderSizeBlocks() {
    const wrap = $('#apSizesWrap');
    if (!wrap) return;
    if (!editorSizes.length) {
      wrap.innerHTML = '<p class="admin-hint">No sizes — the product shows as one size.</p>';
      return;
    }
    wrap.innerHTML = editorSizes.map((s, i) =>
      '<div class="admin-size">' +
        '<input type="text" value="' + escapeHtml(s.name) + '" data-size-name="' + i + '" maxlength="8" placeholder="Size (M)" aria-label="Size ' + (i + 1) + '">' +
        '<input type="number" value="' + (s.price === '' ? '' : s.price) + '" data-size-price="' + i + '" min="0" step="1" placeholder="Price (base)" aria-label="Price for size ' + (i + 1) + '">' +
        '<button type="button" class="admin-icon-btn admin-icon-btn--danger" data-size-remove="' + i + '" aria-label="Remove size ' + (i + 1) + '"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>' +
      '</div>'
    ).join('');
  }

  async function uploadToCloudinary(file) {
    let lastError = null;
    for (let i = 0; i < CLOUDINARY.uploadPresets.length; i++) {
      const preset = CLOUDINARY.uploadPresets[i];
      const body = new FormData();
      body.append('file', file);
      body.append('upload_preset', preset);
      const res = await fetch('https://api.cloudinary.com/v1_1/' + CLOUDINARY.cloudName + '/image/upload', {
        method: 'POST',
        body: body
      });
      let data = null;
      try { data = await res.json(); } catch (err) { data = null; }
      if (res.ok && data && data.secure_url) {
        CLOUDINARY.uploadPreset = preset;
        return data.secure_url;
      }
      const reason = data && data.error && data.error.message ? data.error.message : 'Upload failed (' + res.status + ')';
      lastError = new Error(reason);
      /* Only a missing preset is worth retrying with the other spelling. */
      if (!/preset not found/i.test(reason)) break;
    }
    throw lastError || new Error('Upload failed');
  }

  async function handleColorUpload(index, files) {
    const status = $('#apUploadStatus');
    syncEditorFromDom();
    const color = editorColors[index];
    if (!color) return;
    const list = Array.from(files || []).filter((f) => /^image\//.test(f.type));
    if (!list.length) return;
    if (status) {
      status.classList.remove('is-error');
      status.textContent = 'Uploading ' + list.length + ' image' + (list.length > 1 ? 's' : '') + ' for ' + color.n + '…';
    }
    let uploaded = 0;
    for (let i = 0; i < list.length; i++) {
      try {
        const url = await uploadToCloudinary(list[i]);
        color.images.push(url);
        uploaded += 1;
        syncEditorFromDom();
        renderColorBlocks();
        if (status) status.textContent = 'Uploaded ' + uploaded + ' of ' + list.length + ' for ' + color.n + '…';
      } catch (err) {
        if (status) {
          status.classList.add('is-error');
          status.textContent = 'Upload failed: ' + (err.message || 'unknown error') +
            (uploaded ? ' (' + uploaded + ' uploaded)' : '') +
            ' — cloud "' + CLOUDINARY.cloudName + '", unsigned preset "' + CLOUDINARY.uploadPreset + '".';
        }
        return;
      }
    }
    if (status) status.textContent = uploaded + ' image' + (uploaded > 1 ? 's' : '') + ' added to ' + color.n + '.';
  }

  async function saveProduct(e) {
    e.preventDefault();
    const error = $('#apFormError');
    const status = $('#adminStatus');
    const fail = (msg) => { if (error) { error.hidden = false; error.textContent = msg; } };
    const name = $('#apName').value.trim();
    const category = $('#apCategory').value;
    if (!category) return fail('Add a category in the Categories tab first, then pick it here.');
    const price = Math.round(Number($('#apPrice').value));
    let mrp = Math.round(Number($('#apMrp').value));
    if (!name) return fail('Product name is required.');
    if (!price || price < 1) return fail('Enter a valid price.');
    if (!mrp || mrp < price) mrp = price;
    syncEditorFromDom();
    const colors = editorColors.map((c, i) => ({
      n: (c.n || 'Colour ' + (i + 1)).trim(),
      h: /^#[0-9a-f]{6}$/i.test(c.h) ? c.h : '#EEEEEE',
      images: c.images.filter(Boolean)
    }));
    const allImages = colors.reduce((acc, c) => acc.concat(c.images), []);
    if (!allImages.length) return fail('Add at least one product image in a colour.');
    const sizes = editorSizes.map((s) => String(s.name).trim()).filter(Boolean);
    const sizePrices = {};
    editorSizes.forEach((s) => {
      const label = String(s.name).trim();
      const value = Number(s.price);
      if (label && value > 0) sizePrices[label] = Math.round(value);
    });
    const colorImagesMap = {};
    colors.forEach((c) => { if (c.images.length) colorImagesMap[c.n] = c.images; });
    if (error) error.hidden = true;

    const editingId = $('#apId').value;
    const existing = editingId ? getProduct(editingId) : null;
    const id = editingId || 'p-' + Date.now().toString(36);
    const stamp = existing && existing.stamp ? existing.stamp : Date.now();
    const doc = {
      name: name,
      category: category,
      price: price,
      mrp: mrp,
      delivery: Math.max(0, Math.round(Number($('#apDelivery').value) || 0)),
      rating: clamp(Number($('#apRating').value) || 4.6, 0, 5),
      reviews: Math.max(0, Math.round(Number($('#apReviews').value) || 0)),
      sold: existing ? existing.sold : 0,
      badge: $('#apBadge').value.trim(),
      badgeType: $('#apBadgeType').value,
      desc: $('#apDesc').value.trim(),
      story: $('#apStory').value.trim() || $('#apDesc').value.trim(),
      img: (colors[0] && colors[0].images.length ? colors[0].images : allImages).slice(),
      colors: colors.map((c) => ({ n: c.n, h: c.h })),
      colorImages: colorImagesMap,
      sizes: sizes,
      sizePrices: sizePrices,
      createdAt: stamp
    };

    const saveBtn = $('#apSave');
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Saving…';
    }
    try {
      if (fbDb) await fbDb.collection('products').doc(id).set(doc, { merge: true });
      const normalized = normalizeProduct(id, doc);
      const index = PRODUCTS.findIndex((p) => p.id === id);
      if (index === -1) PRODUCTS.unshift(normalized);
      else PRODUCTS[index] = normalized;
      await syncProductCategories(id, category);
      closeAdminEditor();
      renderAdminList();
      refreshStorefront();
      if (status) status.textContent = (existing ? 'Updated ' : 'Added ') + name + '.';
      toast(existing ? 'Product updated — ' + escapeHtml(name) : 'Product added — ' + escapeHtml(name));
    } catch (err) {
      fail('Could not save to Firestore: ' + (err.message || 'unknown error'));
    } finally {
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.innerHTML = 'Save product';
      }
    }
  }

  async function deleteProduct(id) {
    const p = getProduct(id);
    if (!p) return;
    if (!window.confirm('Delete “' + p.name + '”? It will disappear from the storefront for everyone.')) return;
    try {
      if (fbDb) await fbDb.collection('products').doc(id).delete();
      const index = PRODUCTS.findIndex((x) => x.id === id);
      if (index > -1) PRODUCTS.splice(index, 1);
      await unlinkProductFromCategories(id);
      state.wishlist = state.wishlist.filter((w) => w !== id);
      store.set('wishlist', state.wishlist);
      state.cart = state.cart.filter((item) => item.id !== id);
      saveCart();
      renderAdminList();
      refreshStorefront();
      const status = $('#adminStatus');
      if (status) status.textContent = 'Deleted ' + p.name + '.';
      toast('Product deleted.', { warn: true });
    } catch (err) {
      toast('Delete failed: ' + (err.message || 'unknown error'), { warn: true });
    }
  }

  async function seedCatalog() {
    const status = $('#adminStatus');
    if (!fbDb) {
      if (status) status.textContent = 'Firestore is not available in this session.';
      return;
    }
    if (!window.confirm('Copy ' + STARTER_CATALOG.length + ' starter products into Firestore so you can edit them? Products with the same ID are overwritten.')) return;
    if (status) status.textContent = 'Importing starter catalog…';
    try {
      const batch = fbDb.batch();
      STARTER_CATALOG.forEach((p) => {
        batch.set(fbDb.collection('products').doc(p.id), {
          name: p.name,
          category: p.category,
          price: p.price,
          mrp: p.mrp,
          delivery: Math.max(0, Math.round(Number(p.delivery) || 0)),
          rating: p.rating,
          reviews: p.reviews,
          sold: p.sold,
          badge: p.badge || '',
          badgeType: p.badgeType || '',
          desc: p.desc,
          story: p.story,
          img: p.img,
          sizes: p.sizes || [],
          colors: p.colors || [],
          colorImages: p.colorImages || {},
          sizePrices: p.sizePrices || {},
          createdAt: p.stamp || Date.now()
        });
      });
      await batch.commit();
      if (status) status.textContent = 'Starter catalog imported. Happy editing.';
      toast('Starter catalog imported.');
      loadCatalogFromCloud();
    } catch (err) {
      if (status) status.textContent = 'Import failed: ' + (err.message || 'unknown error');
      toast('Import failed.', { warn: true });
    }
  }

  function bindAdmin() {
    const logo = $('.site-header .logo');
    if (logo) {
      logo.addEventListener('click', () => {
        logoClicks += 1;
        window.clearTimeout(logoTimer);
        logoTimer = window.setTimeout(() => { logoClicks = 0; }, 1600);
        if (logoClicks >= 12) {
          logoClicks = 0;
          openAdminGate();
        }
      });
    }

    const loginForm = $('#adminLoginForm');
    if (loginForm) loginForm.addEventListener('submit', handleAdminLogin);
    const gateClose = $('#adminGateClose');
    if (gateClose) gateClose.addEventListener('click', closeAdminGate);
    const gate = $('#adminGate');
    if (gate) gate.addEventListener('click', (e) => { if (e.target === gate) closeAdminGate(); });

    const closeBtn = $('#adminClose');
    if (closeBtn) closeBtn.addEventListener('click', closeAdminPanel);
    const newBtn = $('#adminNewProduct');
    if (newBtn) newBtn.addEventListener('click', () => openProductEditor(null));
    const seedBtn = $('#adminSeed');
    if (seedBtn) seedBtn.addEventListener('click', seedCatalog);

    const list = $('#adminList');
    if (list) {
      list.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-admin-action]');
        if (!btn) return;
        const action = btn.dataset.adminAction;
        if (action === 'new') openProductEditor(null);
        else if (action === 'edit') openProductEditor(btn.dataset.id);
        else if (action === 'delete') deleteProduct(btn.dataset.id);
      });
    }

    const productForm = $('#adminProductForm');
    if (productForm) productForm.addEventListener('submit', saveProduct);
    const editorClose = $('#adminEditorClose');
    if (editorClose) editorClose.addEventListener('click', closeAdminEditor);
    const editorCancel = $('#adminEditorCancel');
    if (editorCancel) editorCancel.addEventListener('click', closeAdminEditor);
    const editor = $('#adminEditor');
    if (editor) editor.addEventListener('click', (e) => { if (e.target === editor) closeAdminEditor(); });
    const addColor = $('#apAddColor');
    if (addColor) {
      addColor.addEventListener('click', () => {
        syncEditorFromDom();
        editorColors.push({ n: 'New colour', h: '#C9BCF7', images: [] });
        renderColorBlocks();
      });
    }
    const addSize = $('#apAddSize');
    if (addSize) {
      addSize.addEventListener('click', () => {
        syncEditorFromDom();
        editorSizes.push({ name: '', price: '' });
        renderSizeBlocks();
      });
    }

    const colorWrap = $('#apColorsWrap');
    if (colorWrap) {
      colorWrap.addEventListener('input', (e) => {
        const nameInput = e.target.closest('[data-color-name]');
        if (nameInput) {
          const i = Number(nameInput.dataset.colorName);
          if (editorColors[i]) editorColors[i].n = nameInput.value;
          return;
        }
        const hexInput = e.target.closest('[data-color-hex]');
        if (hexInput) {
          const i = Number(hexInput.dataset.colorHex);
          if (editorColors[i]) editorColors[i].h = hexInput.value;
        }
      });
      colorWrap.addEventListener('change', (e) => {
        const fileInput = e.target.closest('[data-color-file]');
        if (!fileInput) return;
        handleColorUpload(Number(fileInput.dataset.colorFile), fileInput.files);
      });
      colorWrap.addEventListener('click', (e) => {
        const removeColor = e.target.closest('[data-color-remove]');
        if (removeColor) {
          syncEditorFromDom();
          editorColors.splice(Number(removeColor.dataset.colorRemove), 1);
          renderColorBlocks();
          return;
        }
        const removeThumb = e.target.closest('[data-color-thumb-remove]');
        if (removeThumb) {
          syncEditorFromDom();
          const bits = removeThumb.dataset.colorThumbRemove.split(':');
          const ci = Number(bits[0]);
          const ii = Number(bits[1]);
          if (editorColors[ci]) {
            editorColors[ci].images.splice(ii, 1);
            renderColorBlocks();
          }
        }
      });
    }

    const sizeWrap = $('#apSizesWrap');
    if (sizeWrap) {
      sizeWrap.addEventListener('input', (e) => {
        const nameInput = e.target.closest('[data-size-name]');
        if (nameInput) {
          const i = Number(nameInput.dataset.sizeName);
          if (editorSizes[i]) editorSizes[i].name = nameInput.value;
          return;
        }
        const priceInput = e.target.closest('[data-size-price]');
        if (priceInput) {
          const i = Number(priceInput.dataset.sizePrice);
          if (editorSizes[i]) editorSizes[i].price = priceInput.value === '' ? '' : Math.round(Number(priceInput.value) || 0);
        }
      });
      sizeWrap.addEventListener('click', (e) => {
        const remove = e.target.closest('[data-size-remove]');
        if (!remove) return;
        syncEditorFromDom();
        editorSizes.splice(Number(remove.dataset.sizeRemove), 1);
        renderSizeBlocks();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const collectionEl = $('#collectionEditor');
      if (collectionEl && !collectionEl.hidden) { closeCollectionEditor(); return; }
      const categoryEl = $('#categoryEditor');
      if (categoryEl && !categoryEl.hidden) { closeCategoryEditor(); return; }
      const editorEl = $('#adminEditor');
      if (editorEl && !editorEl.hidden) { closeAdminEditor(); return; }
      const panel = $('#adminPanel');
      if (panel && !panel.hidden) { closeAdminPanel(); return; }
      const gateEl = $('#adminGate');
      if (gateEl && gateEl.classList.contains('is-open')) closeAdminGate();
    });
  }

  /* ---------------------------------------------------------------------
     17c. Loader, hero banner and category management
  --------------------------------------------------------------------- */
  const HERO_UNDERLINE = '<svg class="hl__line" viewBox="0 0 240 22" preserveAspectRatio="none" aria-hidden="true"><path d="M4 15C48 6 104 5 148 10c30 3 60 6 88 0" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>';
  let bannerDraft = null;
  let bannerImage = '';
  let categories = [];
  let editorCatImage = '';
  let editorCatPicks = [];

  function initLoader() {
    const loader = $('#buuzoLoader');
    if (!loader) return;
    document.body.classList.add('is-loading');
    const startedAt = Date.now();
    let hidden = false;
    const hide = () => {
      if (hidden) return;
      hidden = true;
      const wait = Math.max(0, 900 - (Date.now() - startedAt));
      window.setTimeout(() => {
        loader.classList.add('is-done');
        document.body.classList.remove('is-loading');
        window.setTimeout(() => { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 650);
      }, wait);
    };
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide, { once: true });
    window.setTimeout(hide, 4200);
  }

  /* ---- Hero banner ---- */
  function applyBanner(cfg) {
    if (!cfg) return;
    const eyebrow = $('#heroEyebrow');
    if (eyebrow && cfg.eyebrow) {
      eyebrow.innerHTML = '<span class="eyebrow__dot" aria-hidden="true"></span> ' + escapeHtml(cfg.eyebrow);
    }
    const title = $('#heroTitle');
    if (title) {
      title.innerHTML =
        escapeHtml(cfg.line1 || 'Shop the') + ' <span class="hl">' + escapeHtml(cfg.hl1 || 'vibe.') + HERO_UNDERLINE + '</span><br>' +
        escapeHtml(cfg.line2 || 'Love the') + ' <span class="hl hl--alt">' + escapeHtml(cfg.hl2 || 'style.') + HERO_UNDERLINE + '</span>';
    }
    if (cfg.lede) {
      const lede = $('#heroLede');
      if (lede) lede.textContent = cfg.lede;
    }
    const cta1 = $('#heroCta1');
    if (cta1 && cfg.cta1Label) {
      cta1.innerHTML = escapeHtml(cfg.cta1Label) + ' <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
      if (cfg.cta1Href) cta1.setAttribute('href', cfg.cta1Href);
    }
    const cta2 = $('#heroCta2');
    if (cta2 && cfg.cta2Label) {
      cta2.textContent = cfg.cta2Label;
      if (cfg.cta2Href) cta2.setAttribute('href', cfg.cta2Href);
    }
    const photo = $('#heroPhoto');
    if (photo && cfg.image) photo.src = cfg.image;
    const tag = $('#heroTag');
    if (tag && cfg.tag) tag.textContent = cfg.tag;
    const metaImage = document.querySelector('meta[property="og:image"]');
    if (metaImage && cfg.image) metaImage.setAttribute('content', cfg.image);
  }

  async function loadBanner() {
    if (!fbDb) return;
    try {
      const doc = await fbDb.collection('settings').doc('banner').get();
      if (doc.exists) {
        bannerDraft = doc.data();
        applyBanner(bannerDraft);
      }
    } catch (err) {
      console.warn('AURA VERCEL studio: banner could not load.', err);
    }
  }

  function fillBannerForm() {
    const d = bannerDraft || {};
    const set = (sel, value) => { const el = $(sel); if (el) el.value = value; };
    set('#bnEyebrow', d.eyebrow !== undefined ? d.eyebrow : 'New season · Drop 04');
    set('#bnTag', d.tag !== undefined ? d.tag : 'Drop 04 · Street');
    set('#bnLine1', d.line1 !== undefined ? d.line1 : 'Shop the');
    set('#bnHl1', d.hl1 !== undefined ? d.hl1 : 'vibe.');
    set('#bnLine2', d.line2 !== undefined ? d.line2 : 'Love the');
    set('#bnHl2', d.hl2 !== undefined ? d.hl2 : 'style.');
    const lede = $('#heroLede');
    set('#bnLede', d.lede !== undefined ? d.lede : (lede ? lede.textContent : ''));
    set('#bnCta1Label', d.cta1Label !== undefined ? d.cta1Label : 'Shop the new drop');
    set('#bnCta1Href', d.cta1Href !== undefined ? d.cta1Href : '#/shop?sort=new');
    set('#bnCta2Label', d.cta2Label !== undefined ? d.cta2Label : 'Explore bestsellers');
    set('#bnCta2Href', d.cta2Href !== undefined ? d.cta2Href : '#/shop?sort=popular');
    bannerImage = d.image || bannerImage || '';
    renderBannerThumb();
  }

  function renderBannerThumb() {
    const wrap = $('#bnThumbs');
    if (!wrap) return;
    wrap.innerHTML = bannerImage
      ? '<figure class="admin-thumb"><img src="' + imgSrc(bannerImage, 240) + '" alt="Hero image preview"></figure>'
      : '<p class="admin-hint">Using the current hero image.</p>';
  }

  async function saveBanner(e) {
    if (e) e.preventDefault();
    const status = $('#bannerStatus');
    if (status) status.classList.remove('is-error');
    if (!fbDb) {
      if (status) { status.classList.add('is-error'); status.textContent = 'Firestore is not available in this session.'; }
      return;
    }
    const photo = $('#heroPhoto');
    const cfg = {
      eyebrow: $('#bnEyebrow').value.trim(),
      tag: $('#bnTag').value.trim(),
      line1: $('#bnLine1').value.trim() || 'Shop the',
      hl1: $('#bnHl1').value.trim() || 'vibe.',
      line2: $('#bnLine2').value.trim() || 'Love the',
      hl2: $('#bnHl2').value.trim() || 'style.',
      lede: $('#bnLede').value.trim(),
      cta1Label: $('#bnCta1Label').value.trim() || 'Shop the new drop',
      cta1Href: $('#bnCta1Href').value.trim() || '#/shop?sort=new',
      cta2Label: $('#bnCta2Label').value.trim() || 'Explore bestsellers',
      cta2Href: $('#bnCta2Href').value.trim() || '#/shop?sort=popular',
      image: bannerImage || (bannerDraft && bannerDraft.image) || (photo ? photo.getAttribute('src') : ''),
      updatedAt: Date.now()
    };
    const btn = $('#bannerSave');
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Saving…'; }
    try {
      await fbDb.collection('settings').doc('banner').set(cfg, { merge: true });
      bannerDraft = cfg;
      bannerImage = cfg.image;
      applyBanner(cfg);
      if (status) status.textContent = 'Banner saved — live on the storefront.';
      toast('Hero banner updated.');
    } catch (err) {
      if (status) { status.classList.add('is-error'); status.textContent = 'Save failed: ' + (err.message || 'unknown error'); }
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-floppy-disk" aria-hidden="true"></i> Save banner'; }
    }
  }

  /* ---- Categories ---- */
  function renderCategoryGrid() {
    const grid = $('#catGrid');
    if (!grid) return;
    renderNavCategories();
    updateStorefrontVisibility();
    if (!categories.length) {
      grid.innerHTML = '';
      return;
    }
    grid.innerHTML = categories.map((c, i) => {
      const count = categoryProductIds(c).filter((id) => getProduct(id)).length;
      return '<a class="cat-card" href="#/shop?collection=' + encodeURIComponent(c.id) + '" style="--i:' + i + '">' +
        '<img src="' + imgSrc(c.img, 520) + '" alt="' + escapeHtml(c.name) + ' collection" width="520" height="650" loading="lazy">' +
        '<span class="cat-card__label"><strong>' + escapeHtml(c.name) + '</strong><small>' + count + (count === 1 ? ' style' : ' styles') + '</small></span>' +
        '<span class="cat-card__go" aria-hidden="true"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>' +
      '</a>';
    }).join('');
  }

  async function loadCategories() {
    if (!fbDb) return;
    try {
      const snap = await fbDb.collection('categories').get();
      const next = [];
      snap.forEach((doc) => {
        const d = doc.data() || {};
        next.push({
          id: doc.id,
          name: String(d.name || 'Category'),
          img: String(d.img || ''),
          productIds: Array.isArray(d.productIds) ? d.productIds.map(String) : [],
          order: Number(d.order) || 0
        });
      });
      next.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
      categories = next;
      renderCategoryGrid();
      renderAdminCategoryList();
      const productEditor = $('#adminEditor');
      if (productEditor && !productEditor.hidden) renderProductCategoryOptions($('#apCategory').value);
    } catch (err) {
      console.warn('AURA VERCEL studio: categories could not load.', err);
    }
  }

  function renderAdminCategoryList() {
    const list = $('#adminCategoryList');
    if (!list) return;
    const count = $('#adminCatCount');
    if (count) count.textContent = categories.length + (categories.length === 1 ? ' category' : ' categories');
    if (!categories.length) {
      list.innerHTML = '<div class="admin-empty"><i class="fa-solid fa-layer-group" aria-hidden="true"></i><h2>No categories yet</h2><p>Add a category, upload an image and pick the products that belong to it.</p><button class="btn btn--primary btn--sm" type="button" data-cat-action="new"><i class="fa-solid fa-plus" aria-hidden="true"></i> Add category</button></div>';
      return;
    }
    list.innerHTML = categories.map((c) => {
      const total = categoryProductIds(c).filter((id) => getProduct(id)).length;
      return '<article class="admin-row">' +
        '<img class="admin-row__img" src="' + imgSrc(c.img, 180) + '" alt="" width="64" height="80" loading="lazy">' +
        '<div class="admin-row__main"><h3>' + escapeHtml(c.name) + '</h3><p>' + total + (total === 1 ? ' product' : ' products') + '</p></div>' +
        '<span class="admin-row__imgs">' + escapeHtml(c.id.slice(0, 6)) + '</span>' +
        '<div class="admin-row__actions">' +
          '<button class="admin-icon-btn" type="button" data-cat-action="edit" data-id="' + escapeHtml(c.id) + '" aria-label="Edit ' + escapeHtml(c.name) + '"><i class="fa-solid fa-pen" aria-hidden="true"></i></button>' +
          '<button class="admin-icon-btn admin-icon-btn--danger" type="button" data-cat-action="delete" data-id="' + escapeHtml(c.id) + '" aria-label="Delete ' + escapeHtml(c.name) + '"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function openCategoryEditor(id) {
    const cat = id ? categories.find((c) => c.id === id) : null;
    const title = $('#categoryEditorTitle');
    if (!title) return;
    editorCatImage = cat ? cat.img : '';
    editorCatPicks = cat ? cat.productIds.slice() : [];
    title.textContent = cat ? 'Edit category' : 'Add category';
    $('#catId').value = cat ? cat.id : '';
    $('#catName').value = cat ? cat.name : '';
    $('#catProductSearch').value = '';
    const error = $('#catFormError');
    error.hidden = true;
    error.textContent = '';
    $('#catUploadStatus').textContent = '';
    $('#catUploadStatus').classList.remove('is-error');
    renderCategoryThumbs();
    renderCategoryPicker();
    $('#categoryEditor').hidden = false;
    setTimeout(() => { $('#catName').focus({ preventScroll: true }); }, 160);
  }

  function closeCategoryEditor() {
    const editor = $('#categoryEditor');
    if (editor) editor.hidden = true;
    editorCatImage = '';
    editorCatPicks = [];
    const file = $('#catImage');
    if (file) file.value = '';
  }

  function renderCategoryThumbs() {
    const wrap = $('#catThumbs');
    if (!wrap) return;
    wrap.innerHTML = editorCatImage
      ? '<figure class="admin-thumb"><img src="' + imgSrc(editorCatImage, 240) + '" alt="Category image preview"><button type="button" data-cat-thumb-remove aria-label="Remove category image"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></figure>'
      : '<p class="admin-hint">No image yet — upload one.</p>';
  }

  function renderCategoryPicker() {
    const wrap = $('#catProductPicker');
    if (!wrap) return;
    const search = $('#catProductSearch');
    const query = (search ? search.value : '').trim().toLowerCase();
    const list = PRODUCTS.filter((p) => !query || (p.name + ' ' + p.category).toLowerCase().includes(query));
    wrap.innerHTML = list.length
      ? list.map((p) =>
          '<label class="admin-pick">' +
            '<img src="' + imgSrc((p.img && p.img[0]) || '', 120) + '" alt="" loading="lazy">' +
            '<span><strong>' + escapeHtml(p.name) + '</strong><small>' + escapeHtml(p.category) + ' · ' + money(p.price) + '</small></span>' +
            '<input type="checkbox" data-cat-pick="' + escapeHtml(p.id) + '"' + (editorCatPicks.includes(p.id) ? ' checked' : '') + '>' +
          '</label>'
        ).join('')
      : '<p class="admin-pick--empty">No products match that search.</p>';
    const count = $('#catPickedCount');
    if (count) count.textContent = editorCatPicks.length + (editorCatPicks.length === 1 ? ' product selected' : ' products selected');
  }

  async function saveCategory(e) {
    e.preventDefault();
    const error = $('#catFormError');
    const fail = (msg) => { if (error) { error.hidden = false; error.textContent = msg; } };
    const name = $('#catName').value.trim();
    if (!name) return fail('Category name is required.');
    if (!editorCatImage) return fail('Add a category image.');
    if (!fbDb) return fail('Firestore is not available in this session.');
    if (error) error.hidden = true;
    const id = $('#catId').value || 'cat-' + Date.now().toString(36);
    const existing = categories.find((c) => c.id === id);
    const doc = {
      name: name,
      img: editorCatImage,
      productIds: editorCatPicks.slice(),
      order: existing ? existing.order : Date.now()
    };
    const btn = $('#catSave');
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Saving…'; }
    try {
      await fbDb.collection('categories').doc(id).set(doc, { merge: true });
      closeCategoryEditor();
      await loadCategories();
      const status = $('#categoryStatus');
      if (status) status.textContent = (existing ? 'Updated ' : 'Added ') + name + '.';
      toast(existing ? 'Category updated — ' + escapeHtml(name) : 'Category added — ' + escapeHtml(name));
    } catch (err) {
      fail('Could not save: ' + (err.message || 'unknown error'));
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = 'Save category'; }
    }
  }

  async function deleteCategory(id) {
    const cat = categories.find((c) => c.id === id);
    if (!cat) return;
    if (!window.confirm('Delete “' + cat.name + '”? Products stay in the catalog; only the category card is removed.')) return;
    try {
      if (fbDb) await fbDb.collection('categories').doc(id).delete();
      await loadCategories();
      const status = $('#categoryStatus');
      if (status) status.textContent = 'Deleted ' + cat.name + '.';
      if (!categories.length) {
        const grid = $('#catGrid');
        if (grid) window.location.reload();
      }
      toast('Category deleted.', { warn: true });
    } catch (err) {
      toast('Delete failed: ' + (err.message || 'unknown error'), { warn: true });
    }
  }

  let paymentMethods = { cod: true, online: true };

  function fillPaymentForm() {
    const cod = $('#pmCod');
    const online = $('#pmOnline');
    if (cod) cod.checked = !!paymentMethods.cod;
    if (online) online.checked = !!paymentMethods.online;
  }

  function applyPaymentMethods() {
    const onlineInput = document.querySelector('#checkoutForm [name="payment"][value="online"]');
    const codInput = document.querySelector('#checkoutForm [name="payment"][value="cod"]');
    if (onlineInput) {
      const label = onlineInput.closest('.pay');
      if (label) label.hidden = !paymentMethods.online;
      if (!paymentMethods.online) onlineInput.checked = false;
    }
    if (codInput) {
      const label = codInput.closest('.pay');
      if (label) label.hidden = !paymentMethods.cod;
      if (!paymentMethods.cod) codInput.checked = false;
    }
    const visible = [onlineInput, codInput].filter((i) => i && !(i.closest('.pay') && i.closest('.pay').hidden));
    if (visible.length && !visible.some((i) => i.checked)) visible[0].checked = true;
  }

  async function loadPaymentMethods() {
    if (!fbDb) { applyPaymentMethods(); return; }
    try {
      const doc = await fbDb.collection('settings').doc('paymentMethods').get();
      if (doc.exists) {
        const d = doc.data() || {};
        paymentMethods = {
          cod: d.cod !== false,
          online: d.online !== false
        };
        if (!paymentMethods.cod && !paymentMethods.online) {
          paymentMethods = { cod: true, online: true };
        }
      }
    } catch (err) {
      console.warn('AURA VERCEL studio: payment methods could not load.', err);
    }
    fillPaymentForm();
    applyPaymentMethods();
  }

  async function savePaymentMethods() {
    const status = $('#paymentStatus');
    const cod = $('#pmCod');
    const online = $('#pmOnline');
    const codVal = !!(cod && cod.checked);
    const onlineVal = !!(online && online.checked);
    if (!codVal && !onlineVal) {
      if (status) { status.classList.add('is-error'); status.textContent = 'Select at least one payment method.'; }
      return;
    }
    paymentMethods = { cod: codVal, online: onlineVal };
    if (!fbDb) {
      if (status) { status.classList.add('is-error'); status.textContent = 'Firestore is not available in this session.'; }
      applyPaymentMethods();
      return;
    }
    const btn = $('#paymentSave');
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Saving…'; }
    try {
      await fbDb.collection('settings').doc('paymentMethods').set({ cod: codVal, online: onlineVal, updatedAt: Date.now() }, { merge: true });
      if (status) { status.classList.remove('is-error'); status.textContent = 'Payment methods saved.'; }
      toast('Payment methods updated.');
    } catch (err) {
      if (status) { status.classList.add('is-error'); status.textContent = 'Save failed: ' + (err.message || 'unknown error'); }
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-floppy-disk" aria-hidden="true"></i> Save'; }
    }
    applyPaymentMethods();
  }

  function showAdminView(view) {
    $$('.admin-pane').forEach((pane) => { pane.hidden = pane.dataset.adminPane !== view; });
    $$('[data-admin-view]').forEach((btn) => {
      const active = btn.dataset.adminView === view;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    if (view === 'banner') fillBannerForm();
    if (view === 'categories') renderAdminCategoryList();
    if (view === 'payment') fillPaymentForm();
    if (view === 'sections') renderSectionAdmin();
    if (view === 'collections') renderAdminCollectionList();
    if (view === 'orders') { renderAdminOrderList(); loadOrders(); }
  }

  function bindStudio() {
    /* Mobile: the section nav becomes a drawer opened from the top-right hamburger. */
    const nav = $('#adminNav');
    const scrim = $('#adminScrim');
    const menuBtn = $('#adminMenuBtn');
    const closeNav = () => {
      if (nav) nav.classList.remove('is-open');
      if (scrim) scrim.hidden = true;
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    };
    const openNav = () => {
      if (nav) nav.classList.add('is-open');
      if (scrim) scrim.hidden = false;
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    };
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', () => {
        if (nav.classList.contains('is-open')) closeNav();
        else openNav();
      });
    }
    if (scrim) scrim.addEventListener('click', closeNav);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav && nav.classList.contains('is-open')) closeNav();
    });

    $$('[data-admin-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        showAdminView(btn.dataset.adminView);
        closeNav();
      });
    });

    const bannerForm = $('#bannerForm');
    if (bannerForm) bannerForm.addEventListener('submit', saveBanner);
    const bnImage = $('#bnImage');
    if (bnImage) bnImage.addEventListener('change', async (e) => {
      const file = (e.target.files || [])[0];
      if (!file) return;
      const status = $('#bnUploadStatus');
      if (status) { status.classList.remove('is-error'); status.textContent = 'Uploading hero image…'; }
      try {
        bannerImage = await uploadToCloudinary(file);
        renderBannerThumb();
        if (status) status.textContent = 'Image uploaded — press Save banner to publish.';
      } catch (err) {
        if (status) { status.classList.add('is-error'); status.textContent = 'Upload failed: ' + (err.message || 'unknown error'); }
      }
    });

    const newCat = $('#adminNewCategory');
    if (newCat) newCat.addEventListener('click', () => openCategoryEditor(null));
    const catList = $('#adminCategoryList');
    if (catList) catList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat-action]');
      if (!btn) return;
      if (btn.dataset.catAction === 'new') openCategoryEditor(null);
      else if (btn.dataset.catAction === 'edit') openCategoryEditor(btn.dataset.id);
      else if (btn.dataset.catAction === 'delete') deleteCategory(btn.dataset.id);
    });

    const catForm = $('#categoryForm');
    if (catForm) catForm.addEventListener('submit', saveCategory);
    const catClose = $('#categoryEditorClose');
    if (catClose) catClose.addEventListener('click', closeCategoryEditor);
    const catCancel = $('#categoryCancel');
    if (catCancel) catCancel.addEventListener('click', closeCategoryEditor);
    const catEditor = $('#categoryEditor');
    if (catEditor) catEditor.addEventListener('click', (e) => { if (e.target === catEditor) closeCategoryEditor(); });

    const catImage = $('#catImage');
    if (catImage) catImage.addEventListener('change', async (e) => {
      const file = (e.target.files || [])[0];
      if (!file) return;
      const status = $('#catUploadStatus');
      if (status) { status.classList.remove('is-error'); status.textContent = 'Uploading image…'; }
      try {
        editorCatImage = await uploadToCloudinary(file);
        renderCategoryThumbs();
        if (status) status.textContent = 'Image ready — save the category.';
      } catch (err) {
        if (status) { status.classList.add('is-error'); status.textContent = 'Upload failed: ' + (err.message || 'unknown error'); }
      }
    });
    const catThumbs = $('#catThumbs');
    if (catThumbs) catThumbs.addEventListener('click', (e) => {
      if (!e.target.closest('[data-cat-thumb-remove]')) return;
      editorCatImage = '';
      renderCategoryThumbs();
    });

    const catSearch = $('#catProductSearch');
    if (catSearch) catSearch.addEventListener('input', renderCategoryPicker);
    const picker = $('#catProductPicker');
    if (picker) picker.addEventListener('change', (e) => {
      const box = e.target.closest('[data-cat-pick]');
      if (!box) return;
      const id = box.dataset.catPick;
      if (box.checked) {
        if (!editorCatPicks.includes(id)) editorCatPicks.push(id);
      } else {
        editorCatPicks = editorCatPicks.filter((x) => x !== id);
      }
      const count = $('#catPickedCount');
      if (count) count.textContent = editorCatPicks.length + (editorCatPicks.length === 1 ? ' product selected' : ' products selected');
    });

    /* Home sections */
    const sectionsSave = $('#sectionsSave');
    if (sectionsSave) sectionsSave.addEventListener('click', saveHomeSections);
    const sectionsWrap = $('#adminSectionsWrap');
    if (sectionsWrap) {
      sectionsWrap.addEventListener('input', (e) => {
        const search = e.target.closest('[data-sec-search]');
        if (search) renderSectionPicker(search.dataset.secSearch);
      });
      sectionsWrap.addEventListener('change', (e) => {
        const box = e.target.closest('[data-sec-pick]');
        if (!box) return;
        const key = box.dataset.secPick;
        const id = box.value;
        const picks = (homeSections[key] || []).slice();
        if (box.checked) {
          if (!picks.includes(id)) picks.push(id);
        }
        homeSections[key] = box.checked ? picks : picks.filter((x) => x !== id);
        updateSectionCount(key);
        const counter = box.closest('.admin-pick');
        if (counter) {
          const small = counter.querySelector('small');
          if (small) {
            const at = homeSections[key].indexOf(id);
            const base = small.textContent.split(' · #')[0];
            small.textContent = base + (at > -1 ? ' · #' + (at + 1) : '');
          }
        }
      });
    }

    /* Load more */
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-load-more]');
      if (!btn) return;
      const key = btn.dataset.loadMore;
      if (!HOME_SECTION_META[key]) return;
      homeLimits[key] = (homeLimits[key] || SECTION_PAGE) + SECTION_PAGE;
      renderHomeSection(key);
    });

    /* Collections */
    const newCol = $('#adminNewCollection');
    if (newCol) newCol.addEventListener('click', () => openCollectionEditor(null));
    const colList = $('#adminCollectionList');
    if (colList) colList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-col-action]');
      if (!btn) return;
      if (btn.dataset.colAction === 'new') openCollectionEditor(null);
      else if (btn.dataset.colAction === 'edit') openCollectionEditor(btn.dataset.id);
      else if (btn.dataset.colAction === 'delete') deleteCollection(btn.dataset.id);
    });
    const colForm = $('#collectionForm');
    if (colForm) colForm.addEventListener('submit', saveCollection);
    const colClose = $('#collectionEditorClose');
    if (colClose) colClose.addEventListener('click', closeCollectionEditor);
    const colCancel = $('#collectionCancel');
    if (colCancel) colCancel.addEventListener('click', closeCollectionEditor);
    const colEditor = $('#collectionEditor');
    if (colEditor) colEditor.addEventListener('click', (e) => { if (e.target === colEditor) closeCollectionEditor(); });
    const colImage = $('#colImage');
    if (colImage) colImage.addEventListener('change', async (e) => {
      const file = (e.target.files || [])[0];
      if (!file) return;
      const status = $('#colUploadStatus');
      if (status) { status.classList.remove('is-error'); status.textContent = 'Uploading image…'; }
      try {
        editorColImage = await uploadToCloudinary(file);
        renderCollectionThumbs();
        if (status) status.textContent = 'Image ready — save the collection.';
      } catch (err) {
        if (status) { status.classList.add('is-error'); status.textContent = 'Upload failed: ' + (err.message || 'unknown error'); }
      }
    });
    const colThumbs = $('#colThumbs');
    if (colThumbs) colThumbs.addEventListener('click', (e) => {
      if (!e.target.closest('[data-col-thumb-remove]')) return;
      editorColImage = '';
      renderCollectionThumbs();
    });
    const colSearch = $('#colProductSearch');
    if (colSearch) colSearch.addEventListener('input', renderCollectionPicker);
    const colPicker = $('#colProductPicker');
    if (colPicker) colPicker.addEventListener('change', (e) => {
      const box = e.target.closest('[data-col-pick]');
      if (!box) return;
      const id = box.dataset.colPick;
      if (box.checked) {
        if (!editorColPicks.includes(id)) editorColPicks.push(id);
      } else {
        editorColPicks = editorColPicks.filter((x) => x !== id);
      }
      const count = $('#colPickedCount');
      if (count) count.textContent = editorColPicks.length + (editorColPicks.length === 1 ? ' product selected' : ' products selected');
    });

    /* Payment methods */
    const paymentSave = $('#paymentSave');
    if (paymentSave) paymentSave.addEventListener('click', savePaymentMethods);
    const paymentForm = $('#paymentForm');
    if (paymentForm) paymentForm.addEventListener('submit', (e) => { e.preventDefault(); savePaymentMethods(); });

    /* Orders */
    const refreshOrders = $('#adminRefreshOrders');
    if (refreshOrders) refreshOrders.addEventListener('click', loadOrders);
    const orderList = $('#adminOrderList');
    if (orderList) orderList.addEventListener('change', (e) => {
      const select = e.target.closest('[data-order-status]');
      if (!select) return;
      updateOrderStatus(select.dataset.orderStatus, select.value);
    });
    if (orderList) orderList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-order-receipt]');
      if (!btn) return;
      printOrderReceipt(btn.dataset.orderReceipt);
    });
  }

  /* ---------------------------------------------------------------------
     17d. Homepage sections, load-more and collections
  --------------------------------------------------------------------- */
  const HOME_SECTION_KEYS = ['obsessed', 'best', 'new', 'flash'];
  const HOME_SECTION_META = {
    obsessed: { label: 'Everyone obsessed', hint: 'Trending row under the hero. Six show first.', grid: '#trendingGrid', ids: () => TRENDING_IDS, opts: {} },
    best: { label: 'Best sellers forever', hint: 'Dark bestseller row.', grid: '#bestGrid', ids: () => BEST_IDS, opts: { onDark: true } },
    new: { label: 'New this week', hint: 'Fresh drops beside the editorial card.', grid: '#newGrid', ids: () => NEW_IDS, opts: {} },
    flash: { label: 'Flash sale · limited time', hint: 'Flash row inside the purple sale block.', grid: '#flashGrid', ids: () => FLASH_IDS, opts: { stock: true, stockLabel: 'Flash price' } }
  };
  const SECTION_PAGE = 6;
  let homeSections = { obsessed: [], best: [], new: [], flash: [], flashOffer: '' };
  const homeLimits = { obsessed: SECTION_PAGE, best: SECTION_PAGE, new: SECTION_PAGE, flash: SECTION_PAGE };
  let trendFilter = 'all';
  let collections = [];
  let editorColImage = '';
  let editorColPicks = [];

  function sectionIds(key) {
    const curated = (homeSections[key] || []).filter((id) => getProduct(id));
    return curated.length ? curated : HOME_SECTION_META[key].ids().slice();
  }

  function sectionList(key) {
    let ids = sectionIds(key);
    if (key === 'obsessed' && trendFilter !== 'all') {
      ids = ids.filter((id) => { const p = getProduct(id); return p && p.category === trendFilter; });
    }
    return ids.map(getProduct).filter(Boolean);
  }

  function renderHomeSection(key) {
    const meta = HOME_SECTION_META[key];
    if (!meta) return;
    const grid = $(meta.grid);
    if (!grid) return;
    const list = sectionList(key);
    const limit = homeLimits[key] || SECTION_PAGE;
    renderProducts(grid, list.slice(0, limit), meta.opts);
    const btn = document.querySelector('[data-load-more="' + key + '"]');
    if (btn) btn.hidden = list.length <= limit;
  }

  function renderAllHomeSections() {
    HOME_SECTION_KEYS.forEach((key) => { homeLimits[key] = SECTION_PAGE; renderHomeSection(key); });
    updateStorefrontVisibility();
  }

  function applyFlashOffer() {
    const el = $('#flashOfferText');
    if (!el) return;
    const offer = homeSections.flashOffer || '';
    el.textContent = offer;
    el.hidden = !offer;
  }

  async function loadHomeSections() {
    if (!fbDb) return;
    try {
      const doc = await fbDb.collection('settings').doc('sections').get();
      if (!doc.exists) return;
      const d = doc.data() || {};
      HOME_SECTION_KEYS.forEach((key) => {
        homeSections[key] = Array.isArray(d[key]) ? d[key].map(String) : [];
      });
      homeSections.flashOffer = typeof d.flashOffer === 'string' ? d.flashOffer : '';
      applyFlashOffer();
      renderAllHomeSections();
      renderSectionAdmin();
    } catch (err) {
      console.warn('AURA VERCEL studio: home sections could not load.', err);
    }
  }

  /* ---- Admin: home sections ---- */
  function renderSectionAdmin() {
    const wrap = $('#adminSectionsWrap');
    if (!wrap) return;
    wrap.innerHTML = HOME_SECTION_KEYS.map((key) => {
      const meta = HOME_SECTION_META[key];
      return '<section class="admin-sec-block">' +
        '<div class="admin-sec-head"><div><h2>' + escapeHtml(meta.label) + '</h2><p>' + escapeHtml(meta.hint) + '</p></div>' +
        '<span class="admin-sec-count" data-sec-count="' + key + '">0 selected</span></div>' +
        (key === 'flash'
          ? '<label class="admin-field"><span>Discount text</span><input type="text" id="flashOfferInput" maxlength="24" placeholder="60% off"></label>'
          : '') +
        '<input type="search" class="admin-search" data-sec-search="' + key + '" placeholder="Search products by name or category…" autocomplete="off">' +
        '<div class="admin-picker" data-sec-picker="' + key + '"></div>' +
      '</section>';
    }).join('');
    const offer = $('#flashOfferInput');
    if (offer) offer.value = homeSections.flashOffer || '';
    HOME_SECTION_KEYS.forEach(renderSectionPicker);
  }

  function renderSectionPicker(key) {
    const wrap = document.querySelector('[data-sec-picker="' + key + '"]');
    if (!wrap) return;
    const search = document.querySelector('[data-sec-search="' + key + '"]');
    const query = (search ? search.value : '').trim().toLowerCase();
    const picks = homeSections[key] || [];
    const list = PRODUCTS.filter((p) => !query || (p.name + ' ' + p.category).toLowerCase().includes(query));
    wrap.innerHTML = list.length
      ? list.map((p) => {
          const at = picks.indexOf(p.id);
          return '<label class="admin-pick">' +
            '<img src="' + imgSrc((p.img && p.img[0]) || '', 120) + '" alt="" loading="lazy">' +
            '<span><strong>' + escapeHtml(p.name) + '</strong><small>' + escapeHtml(p.category) + ' · ' + money(p.price) + (at > -1 ? ' · #' + (at + 1) : '') + '</small></span>' +
            '<input type="checkbox" data-sec-pick="' + key + '" value="' + escapeHtml(p.id) + '"' + (at > -1 ? ' checked' : '') + '>' +
          '</label>';
        }).join('')
      : '<p class="admin-pick--empty">No products match that search.</p>';
    updateSectionCount(key);
  }

  function updateSectionCount(key) {
    const count = document.querySelector('[data-sec-count="' + key + '"]');
    if (count) count.textContent = (homeSections[key] || []).length + ' selected';
  }

  async function saveHomeSections() {
    const status = $('#sectionsStatus');
    if (status) status.classList.remove('is-error');
    if (!fbDb) {
      if (status) { status.classList.add('is-error'); status.textContent = 'Firestore is not available in this session.'; }
      return;
    }
    const offer = $('#flashOfferInput');
    const payload = { flashOffer: (offer ? offer.value.trim() : '') || '60% off', updatedAt: Date.now() };
    HOME_SECTION_KEYS.forEach((key) => { payload[key] = (homeSections[key] || []).slice(); });
    const btn = $('#sectionsSave');
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Saving…'; }
    try {
      await fbDb.collection('settings').doc('sections').set(payload, { merge: true });
      homeSections.flashOffer = payload.flashOffer;
      applyFlashOffer();
      renderAllHomeSections();
      if (status) status.textContent = 'Home sections saved — live on the storefront.';
      toast('Home sections updated.');
    } catch (err) {
      if (status) { status.classList.add('is-error'); status.textContent = 'Save failed: ' + (err.message || 'unknown error'); }
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-floppy-disk" aria-hidden="true"></i> Save sections'; }
    }
  }

  /* ---- Collections ---- */
  async function loadCollections() {
    if (!fbDb) return;
    try {
      const snap = await fbDb.collection('collections').get();
      const next = [];
      snap.forEach((doc) => {
        const d = doc.data() || {};
        next.push({
          id: doc.id,
          name: String(d.name || 'Collection'),
          img: String(d.img || ''),
          productIds: Array.isArray(d.productIds) ? d.productIds.map(String) : [],
          order: Number(d.order) || 0
        });
      });
      next.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
      collections = next;
      renderCollectionGrid();
      renderAdminCollectionList();
      renderShop();
    } catch (err) {
      console.warn('AURA VERCEL studio: collections could not load.', err);
    }
  }

  function findCollection(id) {
    return collections.find((c) => c.id === id) || null;
  }

  function renderCollectionGrid() {
    const grid = $('#collectionGrid');
    if (!grid) return;
    updateStorefrontVisibility();
    if (!collections.length) { grid.innerHTML = ''; return; }
    grid.innerHTML = collections.map((c, i) => {
      const total = c.productIds.filter((id) => getProduct(id)).length;
      return '<a class="promo promo--col" href="#/shop?collection=' + encodeURIComponent(c.id) + '" style="--i:' + i + '">' +
        (c.img ? '<img src="' + imgSrc(c.img, 900) + '" alt="' + escapeHtml(c.name) + ' collection" width="900" height="600" loading="lazy">' : '') +
        '<div class="promo__body">' +
          '<span class="promo__tag">Collection</span>' +
          '<h3>' + escapeHtml(c.name) + '</h3>' +
          '<span class="promo__link">' + total + (total === 1 ? ' piece' : ' pieces') + ' <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>' +
        '</div>' +
      '</a>';
    }).join('');
  }

  function renderAdminCollectionList() {
    const list = $('#adminCollectionList');
    if (!list) return;
    const count = $('#adminColCount');
    if (count) count.textContent = collections.length + (collections.length === 1 ? ' collection' : ' collections');
    if (!collections.length) {
      list.innerHTML = '<div class="admin-empty"><i class="fa-solid fa-rectangle-ad" aria-hidden="true"></i><h2>No collections yet</h2><p>Add a collection, upload a cover image and pick the products it should feature.</p><button class="btn btn--primary btn--sm" type="button" data-col-action="new"><i class="fa-solid fa-plus" aria-hidden="true"></i> Add collection</button></div>';
      return;
    }
    list.innerHTML = collections.map((c) => {
      const total = c.productIds.filter((id) => getProduct(id)).length;
      return '<article class="admin-row">' +
        '<img class="admin-row__img" src="' + imgSrc(c.img, 180) + '" alt="" width="64" height="80" loading="lazy">' +
        '<div class="admin-row__main"><h3>' + escapeHtml(c.name) + '</h3><p>' + total + (total === 1 ? ' product' : ' products') + '</p></div>' +
        '<span class="admin-row__imgs">' + escapeHtml(c.id.slice(0, 6)) + '</span>' +
        '<div class="admin-row__actions">' +
          '<button class="admin-icon-btn" type="button" data-col-action="edit" data-id="' + escapeHtml(c.id) + '" aria-label="Edit ' + escapeHtml(c.name) + '"><i class="fa-solid fa-pen" aria-hidden="true"></i></button>' +
          '<button class="admin-icon-btn admin-icon-btn--danger" type="button" data-col-action="delete" data-id="' + escapeHtml(c.id) + '" aria-label="Delete ' + escapeHtml(c.name) + '"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function openCollectionEditor(id) {
    const col = id ? findCollection(id) : null;
    const title = $('#collectionEditorTitle');
    if (!title) return;
    editorColImage = col ? col.img : '';
    editorColPicks = col ? col.productIds.slice() : [];
    title.textContent = col ? 'Edit collection' : 'Add collection';
    $('#colId').value = col ? col.id : '';
    $('#colName').value = col ? col.name : '';
    $('#colProductSearch').value = '';
    const error = $('#colFormError');
    error.hidden = true;
    error.textContent = '';
    $('#colUploadStatus').textContent = '';
    $('#colUploadStatus').classList.remove('is-error');
    renderCollectionThumbs();
    renderCollectionPicker();
    $('#collectionEditor').hidden = false;
    setTimeout(() => { $('#colName').focus({ preventScroll: true }); }, 160);
  }

  function closeCollectionEditor() {
    const editor = $('#collectionEditor');
    if (editor) editor.hidden = true;
    editorColImage = '';
    editorColPicks = [];
    const file = $('#colImage');
    if (file) file.value = '';
  }

  function renderCollectionThumbs() {
    const wrap = $('#colThumbs');
    if (!wrap) return;
    wrap.innerHTML = editorColImage
      ? '<figure class="admin-thumb"><img src="' + imgSrc(editorColImage, 300) + '" alt="Collection image preview"><button type="button" data-col-thumb-remove aria-label="Remove collection image"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></figure>'
      : '<p class="admin-hint">No image yet — upload one.</p>';
  }

  function renderCollectionPicker() {
    const wrap = $('#colProductPicker');
    if (!wrap) return;
    const search = $('#colProductSearch');
    const query = (search ? search.value : '').trim().toLowerCase();
    const list = PRODUCTS.filter((p) => !query || (p.name + ' ' + p.category).toLowerCase().includes(query));
    wrap.innerHTML = list.length
      ? list.map((p) =>
          '<label class="admin-pick">' +
            '<img src="' + imgSrc((p.img && p.img[0]) || '', 120) + '" alt="" loading="lazy">' +
            '<span><strong>' + escapeHtml(p.name) + '</strong><small>' + escapeHtml(p.category) + ' · ' + money(p.price) + '</small></span>' +
            '<input type="checkbox" data-col-pick="' + escapeHtml(p.id) + '"' + (editorColPicks.includes(p.id) ? ' checked' : '') + '>' +
          '</label>'
        ).join('')
      : '<p class="admin-pick--empty">No products match that search.</p>';
    const count = $('#colPickedCount');
    if (count) count.textContent = editorColPicks.length + (editorColPicks.length === 1 ? ' product selected' : ' products selected');
  }

  async function saveCollection(e) {
    e.preventDefault();
    const error = $('#colFormError');
    const fail = (msg) => { if (error) { error.hidden = false; error.textContent = msg; } };
    const name = $('#colName').value.trim();
    if (!name) return fail('Collection name is required.');
    if (!editorColImage) return fail('Add a collection image.');
    if (!fbDb) return fail('Firestore is not available in this session.');
    if (error) error.hidden = true;
    const id = $('#colId').value || 'col-' + Date.now().toString(36);
    const existing = findCollection(id);
    const doc = {
      name: name,
      img: editorColImage,
      productIds: editorColPicks.slice(),
      order: existing ? existing.order : Date.now()
    };
    const btn = $('#colSave');
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Saving…'; }
    try {
      await fbDb.collection('collections').doc(id).set(doc, { merge: true });
      closeCollectionEditor();
      await loadCollections();
      const status = $('#collectionStatus');
      if (status) status.textContent = (existing ? 'Updated ' : 'Added ') + name + '.';
      toast(existing ? 'Collection updated — ' + escapeHtml(name) : 'Collection added — ' + escapeHtml(name));
    } catch (err) {
      fail('Could not save: ' + (err.message || 'unknown error'));
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = 'Save collection'; }
    }
  }

  async function deleteCollection(id) {
    const col = findCollection(id);
    if (!col) return;
    if (!window.confirm('Delete “' + col.name + '”? Products stay in the catalog; only this collection card is removed.')) return;
    try {
      if (fbDb) await fbDb.collection('collections').doc(id).delete();
      await loadCollections();
      const status = $('#collectionStatus');
      if (status) status.textContent = 'Deleted ' + col.name + '.';
      toast('Collection deleted.', { warn: true });
    } catch (err) {
      toast('Delete failed: ' + (err.message || 'unknown error'), { warn: true });
    }
  }

  /* ---------------------------------------------------------------------
     17e. Orders (admin)
  --------------------------------------------------------------------- */
  const ORDER_STATUSES = ['pending', 'shipped', 'completed'];
  const ORDER_STATUS_LABELS = { pending: 'Pending', shipped: 'Shipped', completed: 'Completed' };
  let orders = [];

  async function loadOrders() {
    const list = $('#adminOrderList');
    if (!fbDb) {
      if (list) list.innerHTML = '<div class="admin-empty"><i class="fa-solid fa-truck-fast" aria-hidden="true"></i><h2>Orders unavailable</h2><p>Firestore is not available in this session, so storefront orders cannot be listed.</p></div>';
      return;
    }
    try {
      const snap = await fbDb.collection('orders').get();
      const next = [];
      snap.forEach((doc) => next.push(Object.assign({ id: doc.id }, doc.data() || {})));
      next.sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
      orders = next;
      await purgeCompletedOrders();
      renderAdminOrderList();
    } catch (err) {
      console.warn('AURA VERCEL studio: orders could not load.', err);
      const status = $('#orderStatusMsg');
      if (status) { status.classList.add('is-error'); status.textContent = 'Orders could not load: ' + (err.message || 'unknown error'); }
    }
  }

  /* Deletes completed orders from Firestore 24 hours after they were completed. */
  async function purgeCompletedOrders() {
    if (!fbDb) return;
    const cutoff = Date.now() - ORDER_PURGE_HOURS * 3600 * 1000;
    const stale = [];
    try {
      const snap = await fbDb.collection('orders').where('status', '==', 'completed').get();
      snap.forEach((doc) => {
        const d = doc.data() || {};
        const at = Number(d.completedAt) || Number(d.statusUpdatedAt) || 0;
        if (at && at <= cutoff) stale.push(doc.id);
      });
    } catch (err) {
      console.warn('AURA VERCEL: completed orders could not be checked for cleanup.', err);
      return;
    }
    if (!stale.length) return;
    let removed = 0;
    for (let i = 0; i < stale.length; i++) {
      try {
        await fbDb.collection('orders').doc(stale[i]).delete();
        removed += 1;
      } catch (err) {
        console.warn('AURA VERCEL: order ' + stale[i] + ' could not be deleted.', err);
      }
    }
    if (!removed) return;
    orders = orders.filter((o) => stale.indexOf(o.id) === -1);
    stale.forEach((id) => { delete state.ordersCache[id]; });
    state.orderIds = (state.orderIds || []).filter((id) => stale.indexOf(id) === -1);
    store.set('ordersCache', state.ordersCache);
    store.set('orderIds', state.orderIds);
    const msg = $('#orderStatusMsg');
    if (msg) {
      msg.classList.remove('is-error');
      msg.textContent = removed + ' completed order' + (removed === 1 ? '' : 's') + ' removed 24h after completion.';
    }
  }

  function purgeCountdown(order) {
    const at = Number(order.completedAt) || Number(order.statusUpdatedAt) || 0;
    if (!at) return '';
    const left = at + ORDER_PURGE_HOURS * 3600 * 1000 - Date.now();
    if (left <= 0) return 'Auto-delete due';
    const h = Math.floor(left / 3600000);
    const m = Math.max(0, Math.floor((left % 3600000) / 60000));
    return 'Auto-deletes in ' + (h ? h + 'h ' : '') + m + 'm';
  }

  function renderAdminOrderList() {
    const list = $('#adminOrderList');
    if (!list) return;
    const count = $('#adminOrderCount');
    const total = orders.reduce((sum, o) => sum + (Number(o.totals && o.totals.total) || 0), 0);
    if (count) {
      count.textContent = orders.length
        ? orders.length + (orders.length === 1 ? ' order' : ' orders') + ' · ' + money(total) + ' order value'
        : 'No orders yet';
    }
    if (!orders.length) {
      list.innerHTML = '<div class="admin-empty"><i class="fa-solid fa-truck-fast" aria-hidden="true"></i><h2>No orders yet</h2><p>Orders placed on the storefront appear here automatically. You can move each order between pending, shipped and completed from this list.</p></div>';
      return;
    }
    list.innerHTML = orders.map((o) => {
      const status = ORDER_STATUSES.includes(o.status) ? o.status : 'pending';
      const items = Array.isArray(o.items) ? o.items : [];
      const totalValue = Number(o.totals && o.totals.total) || 0;
      const when = o.placedAt || (o.createdAt ? new Date(Number(o.createdAt)).toLocaleString('en-IN') : '');
      const addr = [o.address, o.landmark, o.city, o.state, o.pincode].filter(Boolean).join(', ');
      return '<article class="admin-order">' +
        '<div class="admin-order__top"><div><strong>' + escapeHtml(o.id) + '</strong><span>' + escapeHtml(when) + '</span></div>' +
          '<select class="admin-order__status" data-order-status="' + escapeHtml(o.id) + '" data-status="' + status + '" aria-label="Status for order ' + escapeHtml(o.id) + '">' +
            ORDER_STATUSES.map((s) => '<option value="' + s + '"' + (s === status ? ' selected' : '') + '>' + ORDER_STATUS_LABELS[s] + '</option>').join('') +
          '</select></div>' +
        '<div class="admin-order__who"><p><b>' + escapeHtml(o.name || 'Guest') + '</b> · ' + escapeHtml(o.phone || '—') + '</p><p>' + escapeHtml(o.email || '') + '</p></div>' +
        (addr ? '<p class="admin-order__addr">' + escapeHtml(addr) + '</p>' : '') +
        (items.length ? '<ul class="admin-order__items">' + items.map((it) => {
          const p = getProduct(it.id);
          const thumb = p ? '<img src="' + imgUrl(p, 0, 120) + '" alt="" loading="lazy" width="34" height="42">' : '<i class="fa-solid fa-box" aria-hidden="true"></i>';
          return '<li><span class="admin-order__thumb">' + thumb + '</span>' +
            '<span>' + it.qty + ' × ' + escapeHtml(it.name || 'Item') + (it.size ? ' · ' + escapeHtml(it.size) : '') + (it.color ? ' / ' + escapeHtml(it.color) : '') + '</span>' +
            '<span>' + money((Number(it.price) || 0) * (Number(it.qty) || 0)) + '</span></li>';
        }).join('') + '</ul>' : '') +
        '<div class="admin-order__foot"><span>' + escapeHtml(o.payment || 'Cash on delivery') +
          (o.location && o.location.lat !== undefined
            ? ' · <a class="admin-order__map" href="' + escapeHtml(o.location.mapUrl || mapLink(o.location.lat, o.location.lng)) + '" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> Open in Google Maps</a>'
            : '') +
        '</span><strong>' + money(totalValue) + '</strong></div>' +
        '<div class="admin-order__actions">' +
          (status === 'completed' ? '<span class="admin-order__timer"><i class="fa-regular fa-clock" aria-hidden="true"></i> ' + escapeHtml(purgeCountdown(o)) + '</span>' : '') +
          '<button type="button" class="btn btn--ghost btn--sm" data-order-receipt="' + escapeHtml(o.id) + '"><i class="fa-solid fa-receipt" aria-hidden="true"></i> Bill receipt</button></div>' +
      '</article>';
    }).join('');
  }

  /* Printable bill receipt for a single order. */
  function orderReceiptHtml(o) {
    const items = Array.isArray(o.items) ? o.items : [];
    const totals = o.totals || {};
    const inr = (n) => '\u20B9' + Math.round(Number(n) || 0).toLocaleString('en-IN');
    const lineTotal = (it) => (Number(it.price) || 0) * (Number(it.qty) || 0);
    const subtotal = Number(totals.subtotal) || items.reduce((s, it) => s + lineTotal(it), 0);
    const discount = Number(totals.promoDiscount) || 0;
    const delivery = Number(totals.delivery) || 0;
    const total = Number(totals.total) || Math.max(0, subtotal - discount + delivery);
    const pieces = items.reduce((s, it) => s + (Number(it.qty) || 0), 0);
    const addr = [o.address, o.landmark, o.city, o.state, o.pincode].filter(Boolean).join(', ');
    const when = o.placedAt || (o.createdAt ? new Date(Number(o.createdAt)).toLocaleString('en-IN') : '');

    /* The favicon mark is inlined so it always renders, even in the print window. */
    const logo = '<svg class="logo" viewBox="0 0 324 282" width="40" height="35" aria-hidden="true">' +
      '<path d="M156.5 74C156.5 49.5 143.714 24.9304 124 1.5L79.5 77C111.5 110.5 118.5 147.5 104.5 181.5C134 125 156.5 106 156.5 74Z" fill="currentColor"/>' +
      '<path d="M243.5 77C228.034 93.7334 221.488 104.099 215 125C154.5 109 154.5 47.5 199.5 0L243.5 77Z" fill="currentColor"/>' +
      '<path d="M280.5 139.5C247.5 148 203 144 177.5 109L223 188.5C243.5 217.5 287.5 226 324 215.5L280.5 139.5Z" fill="currentColor"/>' +
      '<path d="M100 139.5C77.9165 145.127 65.3198 145.022 42.5 139.5L0 215.5C48 226.5 114.5 213 100 139.5Z" fill="currentColor"/>' +
      '<path d="M125.5 282C139 237.5 168 211.5 200.5 208.5H114.5C77.5 208.5 50.5 240.5 37 282H125.5Z" fill="currentColor"/>' +
      '<path d="M285.5 282H198.5C191.731 259.695 185.378 249.11 171 232.5C211.5 191 266 215.5 285.5 282Z" fill="currentColor"/>' +
    '</svg>';

    const rows = items.map((it, i) => {
      const meta = [it.size ? 'Size ' + it.size : '', it.color || ''].filter(Boolean).join(' \u00B7 ');
      const p = getProduct(it.id);
      const thumb = p
        ? '<img class="thumb" src="' + imgUrl(p, 0, 160) + '" alt="" width="52" height="65" decoding="async">'
        : '<span class="thumb thumb--empty"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 7l9-4 9 4v10l-9 4-9-4V7z" fill="none" stroke="#B9AF9C" stroke-width="1.6" stroke-linejoin="round"/><path d="M3 7l9 4 9-4M12 11v10" fill="none" stroke="#B9AF9C" stroke-width="1.6" stroke-linejoin="round"/></svg></span>';
      return '<tr><td class="c">' + (i + 1) + '</td>' +
        '<td class="thumb-cell">' + thumb + '</td>' +
        '<td><strong>' + escapeHtml(it.name || 'Item') + '</strong>' +
        (meta ? '<div class="mut">' + escapeHtml(meta) + '</div>' : '') + '</td>' +
        '<td class="c">' + (Number(it.qty) || 0) + '</td>' +
        '<td class="r">' + inr(it.price) + '</td>' +
        '<td class="r">' + inr(lineTotal(it)) + '</td></tr>';
    }).join('');

    return '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>Bill ' + escapeHtml(o.id) + ' \u00B7 AURA VERCEL</title>' +
      '<style>' +
        ':root{--ink:#15131A;--cream:#FFF9F0;--line:#EAE3D6;--muted:#7C7568;--gold:#B98A2E}' +
        '*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
        'body{margin:0;padding:28px 18px 44px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:var(--ink);background:radial-gradient(120% 90% at 50% 0%,#FBF6EC 0%,#F1EBDF 60%,#E9E2D5 100%)}' +
        '.noprint{max-width:760px;margin:0 auto 16px;display:flex;justify-content:flex-end}' +
        '.noprint button{font:inherit;font-weight:600;font-size:13px;letter-spacing:.02em;padding:11px 24px;border-radius:999px;border:0;background:var(--ink);color:#fff;cursor:pointer;box-shadow:0 12px 26px -10px rgba(21,19,26,.7);transition:transform .18s ease}' +
        '.noprint button:hover{transform:translateY(-1px)}' +
        '.sheet{max-width:760px;margin:0 auto;background:#fff;border-radius:22px;overflow:hidden;border:1px solid #EFE9DD;box-shadow:0 30px 70px -34px rgba(21,19,26,.5)}' +
        '.top{display:flex;justify-content:space-between;align-items:flex-start;gap:22px;padding:26px 30px;background:linear-gradient(135deg,#15131A 0%,#272231 55%,#3B3343 100%);color:var(--cream)}' +
        '.brand{display:flex;align-items:center;gap:14px}' +
        '.mark{display:grid;place-items:center;flex:none;width:58px;height:58px;border-radius:17px;background:rgba(255,249,240,.08);border:1px solid rgba(255,249,240,.2)}' +
        '.logo{color:var(--cream);display:block}' +
        '.brand h1{margin:0;font-size:19px;font-weight:700;letter-spacing:.22em;text-transform:uppercase}' +
        '.brand p{margin:5px 0 0;font-size:9.5px;letter-spacing:.26em;text-transform:uppercase;color:#C9BFA9}' +
        '.doc{text-align:right}' +
        '.doc__label{display:block;font-size:9.5px;letter-spacing:.26em;text-transform:uppercase;color:#C9BFA9}' +
        '.doc__id{display:block;margin:6px 0 10px;font-size:14px;font-weight:600;letter-spacing:.06em}' +
        '.pill{display:inline-block;padding:5px 13px;border-radius:999px;font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.24);color:#FFF4E2}' +
        '.pill svg{vertical-align:-2px;margin-right:6px}' +
        '.pill--delivery{background:#1F4D3A;border-color:#327E5E;color:#CFF6E2}' +
        '.strip{display:flex;flex-wrap:wrap;gap:8px 30px;padding:15px 30px;background:var(--cream);border-bottom:1px solid var(--line);font-size:11.5px;color:#5F594E}' +
        '.strip span{display:flex;gap:6px;align-items:baseline}' +
        '.strip b{color:var(--ink);font-weight:600}' +
        '.body{padding:24px 30px 28px}' +
        'h2{display:flex;align-items:center;gap:10px;margin:0 0 11px;font-size:9.5px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:var(--muted)}' +
        'h2::after{content:"";flex:1;height:1px;background:var(--line)}' +
        '.party{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:24px}' +
        '.card{background:linear-gradient(180deg,#FFFDF9,#FFF9F0);border:1px solid var(--line);border-radius:15px;padding:14px 16px;font-size:12.5px;line-height:1.7}' +
        '.card strong{display:block;font-size:13.5px;margin-bottom:2px}' +
        '.card .tag{display:block;font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);margin-bottom:6px}' +
        'table{width:100%;border-collapse:collapse;font-size:12.5px}' +
        'thead th{font-size:9px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);text-align:left;padding:0 0 9px;border-bottom:1.5px solid var(--ink)}' +
        'tbody td{padding:12px 0;border-bottom:1px solid #F1ECE2;vertical-align:top}' +
        'tbody tr:last-child td{border-bottom:0}' +
        'td.c,th.c{text-align:center}' +
        'td.r,th.r{text-align:right;white-space:nowrap;padding-left:10px}' +
        '.mut{font-size:10.5px;color:var(--muted);margin-top:3px;letter-spacing:.04em}' +
        '.thumb-cell{width:66px;padding-right:12px}' +
        '.thumb{display:block;width:52px;height:65px;object-fit:cover;border-radius:9px;border:1px solid var(--line);background:#F6F1E7}' +
        '.thumb--empty{display:grid;place-items:center;color:#B9AF9C}' +
        '.pay{display:grid;grid-template-columns:1fr minmax(230px,295px);gap:20px;align-items:start;margin-top:20px}' +
        '.paybox{background:linear-gradient(135deg,#15131A,#2C2634);color:var(--cream);border-radius:16px;padding:16px 18px;font-size:12px;line-height:1.7}' +
        '.paybox b{display:block;font-size:9px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:#C9BFA9;margin-bottom:5px}' +
        '.paybox .amt{display:block;font-size:11px;color:#C9BFA9;margin-top:4px}' +
        '.totals{font-size:12.5px;border:1px solid var(--line);border-radius:16px;padding:6px 16px 10px;background:#FFFDF9}' +
        '.totals div{display:flex;justify-content:space-between;gap:18px;padding:7px 0}' +
        '.totals .grand{border-top:1.5px solid var(--ink);margin-top:4px;padding-top:10px;font-size:15.5px;font-weight:700}' +
        '.note{margin-top:24px;padding-top:16px;border-top:1px dashed #D9D1C2;font-size:10.5px;color:var(--muted);line-height:1.8}' +
        '.note .thanks{font-size:12.5px;color:var(--ink);font-weight:600;margin:0 0 6px}' +
        '.note .thanks span{color:var(--gold)}' +
        '.foot{display:flex;flex-wrap:wrap;gap:6px 22px;margin-top:9px;font-size:10.5px;color:#5F594E}' +
        '@media (max-width:620px){' +
          '.party{grid-template-columns:1fr}.pay{grid-template-columns:1fr}.top{flex-direction:column;gap:16px}.doc{text-align:left}.sheet{border-radius:16px}' +
          '.body{padding:20px 18px 22px}.top{padding:22px 18px}.strip{padding:14px 18px}' +
          '.thumb{width:44px;height:55px}.thumb-cell{width:56px;padding-right:8px}' +
          'td:nth-child(5),th:nth-child(5){display:none}' +
          'td.r,th.r{padding-left:6px}' +
        '}' +
        '@media print{' +
          'body{background:#fff;padding:0;font-size:14px;color:#000}' +
          '.noprint{display:none}' +
          '.sheet{box-shadow:none;border:0;border-radius:0;max-width:none}' +
          '.top{padding:20px 24px;border-radius:0}' +
          '.mark{width:66px;height:66px}' +
          '.logo{width:46px;height:40px}' +
          '.brand h1{font-size:25px}' +
          '.brand p{font-size:11px}' +
          '.doc__label{font-size:11px}' +
          '.doc__id{font-size:18px}' +
          '.pill{font-size:11px;padding:6px 15px}' +
          '.strip{font-size:13.5px;padding:13px 24px}' +
          '.body{padding:20px 24px 22px}' +
          'h2{font-size:11.5px}' +
          '.card{font-size:14.5px;line-height:1.7}' +
          '.card strong{font-size:16px}' +
          '.card .tag{font-size:10px}' +
          'table{font-size:14.5px}' +
          'thead th{font-size:10.5px}' +
          'tbody td{padding:11px 0}' +
          '.mut{font-size:12px}' +
          '.thumb{width:58px;height:72px}' +
          '.thumb-cell{width:72px}' +
          '.paybox{font-size:14px}' +
          '.paybox b{font-size:10.5px}' +
          '.paybox .amt{font-size:12.5px}' +
          '.totals{font-size:14.5px}' +
          '.totals .grand{font-size:18px}' +
          '.note{font-size:12px;line-height:1.75}' +
          '.note .thanks{font-size:16px}' +
          '.foot{font-size:12px}' +
          'tr{break-inside:avoid;page-break-inside:avoid}' +
        '}' +
      '</style></head><body>' +
      '<div class="noprint"><button onclick="window.print()">Print receipt</button></div>' +
      '<main class="sheet">' +
        '<header class="top">' +
          '<div class="brand"><span class="mark">' + logo + '</span>' +
            '<div><h1>AURA VERCEL</h1><p>Streetwear \u00B7 India</p></div></div>' +
          '<div class="doc"><span class="doc__label">Bill receipt</span>' +
            '<span class="doc__id">' + escapeHtml(o.id) + '</span>' +
            '<span class="pill pill--delivery">' +
              '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">' +
                '<path d="M3 7h11v9H3V7zm11 3h4l3 3v3h-7v-6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' +
                '<circle cx="7" cy="18" r="1.8" fill="currentColor"/><circle cx="17.5" cy="18" r="1.8" fill="currentColor"/>' +
              '</svg>' +
              'Delivery</span></div>' +
        '</header>' +
        '<div class="strip">' +
          '<span>Placed <b>' + escapeHtml(when || '\u2014') + '</b></span>' +
          '<span>Items <b>' + pieces + ' pc' + (pieces === 1 ? '' : 's') + '</b></span>' +
          '<span>Payment <b>' + escapeHtml(o.payment || 'Cash on delivery') + '</b></span>' +
          (o.eta ? '<span>Delivery <b>' + escapeHtml(o.eta) + '</b></span>' : '') +
        '</div>' +
        '<div class="body">' +
          '<h2>Billed to</h2>' +
          '<div class="party">' +
            '<div class="card"><span class="tag">Customer</span><strong>' + escapeHtml(o.name || 'Guest') + '</strong>' +
              (o.phone ? escapeHtml(o.phone) + '<br>' : '') +
              (o.email ? escapeHtml(o.email) : '') + '</div>' +
            '<div class="card"><span class="tag">Delivery address</span>' + escapeHtml(addr || '\u2014') + '</div>' +
          '</div>' +
          '<h2>Order items</h2>' +
          '<table><thead><tr><th class="c">#</th><th></th><th>Item</th><th class="c">Qty</th><th class="r">Price</th><th class="r">Amount</th></tr></thead>' +
          '<tbody>' + (rows || '<tr><td colspan="6" class="mut">No items recorded for this order.</td></tr>') + '</tbody></table>' +
          '<div class="pay">' +
            '<div class="paybox"><b>Payment</b>' + escapeHtml(o.payment || 'Cash on delivery') +
              '<span class="amt">' + inr(total) + ' total</span>' +
              (o.eta ? '<span class="amt">Expected by ' + escapeHtml(o.eta) + '</span>' : '') +
            '</div>' +
            '<div class="totals">' +
              '<div><span>Subtotal</span><span>' + inr(subtotal) + '</span></div>' +
              (discount ? '<div><span>Discount (' + escapeHtml(PROMO_CODE) + ')</span><span>\u2212 ' + inr(discount) + '</span></div>' : '') +
              '<div><span>Delivery</span><span>' + (delivery ? inr(delivery) : 'Free') + '</span></div>' +
              '<div class="grand"><span>Grand total</span><span>' + inr(total) + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="note">' +
            '<p class="thanks">Thank you for shopping with <span>AURA VERCEL</span>.</p>' +
            'This is a computer-generated receipt and does not require a signature. For any query about this order, quote order number ' + escapeHtml(o.id) + '.' +
            '<div class="foot"><span>+91 90587 67686</span><span>hello@auravercel.in</span><span>auravercel.in</span></div>' +
          '</div>' +
        '</div>' +
      '</main></body></html>';
  }

  function printOrderReceipt(id) {
    const order = orders.find((o) => o.id === id);
    if (!order) { toast('Order not found \u2014 refresh the list.', { warn: true }); return; }
    const win = window.open('', '_blank');
    if (!win) { toast('Allow pop-ups for this site to print the bill.', { warn: true }); return; }
    win.document.open();
    win.document.write(orderReceiptHtml(order));
    win.document.close();
    win.focus();
    /* Wait for product images so they appear on the printed bill. */
    const startedAt = Date.now();
    const requestPrint = () => {
      const images = Array.from(win.document.images || []);
      const pending = images.filter((img) => !img.complete);
      if (pending.length && Date.now() - startedAt < 4000) {
        window.setTimeout(requestPrint, 200);
        return;
      }
      try { win.print(); } catch (err) { /* user can use the Print button */ }
    };
    window.setTimeout(requestPrint, 350);
  }

  async function updateOrderStatus(id, status) {
    if (ORDER_STATUSES.indexOf(status) === -1) return;
    const msg = $('#orderStatusMsg');
    if (msg) { msg.classList.remove('is-error'); msg.textContent = 'Saving status…'; }
    const order = orders.find((o) => o.id === id);
    try {
      const now = Date.now();
      /* Completing an order starts the 24h auto-delete clock; moving it back clears it. */
      const patch = { status: status, statusUpdatedAt: now, completedAt: status === 'completed' ? now : null };
      if (fbDb) await fbDb.collection('orders').doc(id).set(patch, { merge: true });
      if (order) { order.status = status; order.completedAt = patch.completedAt; order.statusUpdatedAt = now; }
      renderAdminOrderList();
      if (msg) msg.textContent = 'Order ' + id + ' marked ' + ORDER_STATUS_LABELS[status].toLowerCase() + '.';
      toast('Order ' + id + ' · ' + ORDER_STATUS_LABELS[status]);
    } catch (err) {
      if (msg) { msg.classList.add('is-error'); msg.textContent = 'Could not update status: ' + (err.message || 'unknown error'); }
      renderAdminOrderList();
    }
  }

  /* ---------------------------------------------------------------------
     18. Boot
  --------------------------------------------------------------------- */
  let deferredInstallPrompt = null;

  function isAppInstalled() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  async function installApp() {
    const btn = $('#installApp');
    if (isAppInstalled()) {
      toast('AURA VERCEL is already installed on this device.');
      return;
    }
    if (deferredInstallPrompt) {
      const prompt = deferredInstallPrompt;
      deferredInstallPrompt = null;
      try {
        prompt.prompt();
        const choice = await prompt.userChoice;
        if (choice && choice.outcome === 'accepted') toast('Installing AURA VERCEL on your home screen…');
        else toast('Install cancelled.', { warn: true });
      } catch (err) {
        toast('Could not open the install prompt. Use your browser menu → “Add to Home screen”.', { warn: true });
      }
      return;
    }
    toast('Open your browser menu and tap “Add to Home screen” / “Install app”.', { warn: false });
  }

  function initInstallApp() {
    const btn = $('#installApp');
    if (!btn) return;
    btn.addEventListener('click', installApp);
    if (isAppInstalled()) {
      btn.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> App installed';
      btn.disabled = true;
    }
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      btn.disabled = false;
    });
    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      btn.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> App installed';
      btn.disabled = true;
      toast('AURA VERCEL app installed on your home screen.');
    });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }

  function init() {
    initLoader();
    const year = $('#footerYear');
    if (year) year.textContent = new Date().getFullYear();

    initHomeGrids();
    renderCategoryGrid();
    renderCollectionGrid();
    renderNavCategories();
    updateStorefrontVisibility();
    renderCart();
    renderWishlist();
    updateBadges();
    syncPromoUI();
    initCountdown();
    initTabs();
    initStickyHeader();
    initReveals();
    initBackend();
    bindAdmin();
    setupSearch('#searchInput', '#searchSuggest');
    setupSearch('#searchInputMobile', '#searchSuggestMobile');
    bindEvents();
    initInstallApp();
    registerServiceWorker();
    route();
    resumePendingPayment();

    if (state.lastOrder) renderOrder(state.lastOrder);
    renderCheckoutSummary();
    syncWishlistButtons();
    bindStudio();
    loadBanner();
    loadCategories();
    loadPaymentMethods();
    loadHomeSections();
    loadCollections();
    loadOrders();
    loadCatalogFromCloud();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
