const SITE_ORIGIN = 'https://auravercel.in';
const FIRESTORE_BASE = 'https://firestore.googleapis.com/v1/projects/aura-vercel/databases/(default)/documents';
const HERO_IMAGE = 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80';

function escapeHtml(str) {
  return String(str || '').replace(/[<>&'"]/g, (ch) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&#39;',
    '"': '&quot;'
  }[ch]));
}

function escapeXml(str) {
  return String(str || '').replace(/[<>&'"]/g, (ch) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;'
  }[ch]));
}

function toIsoDate(value, fallback) {
  if (!value) return fallback;
  const num = Number(value);
  const d = Number.isFinite(num) && num > 0 ? new Date(num) : new Date(value);
  return Number.isNaN(d.getTime()) ? fallback : d.toISOString().slice(0, 10);
}

function resolveImg(raw, width) {
  if (!raw || typeof raw !== 'string') return '';
  const v = raw.trim();
  if (!v) return '';
  if (/^https?:\/\//i.test(v)) return v;
  return 'https://images.unsplash.com/photo-' + v + '?auto=format&fit=crop&w=' + (width || 900) + '&q=80';
}

function decodeValue(val) {
  if (!val || typeof val !== 'object') return null;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('timestampValue' in val) return val.timestampValue;
  if ('arrayValue' in val) {
    return Array.isArray(val.arrayValue.values) ? val.arrayValue.values.map(decodeValue) : [];
  }
  if ('mapValue' in val) {
    const fields = val.mapValue.fields || {};
    const out = {};
    Object.keys(fields).forEach((k) => { out[k] = decodeValue(fields[k]); });
    return out;
  }
  return null;
}

function decodeDoc(doc) {
  if (!doc || !doc.name) return null;
  const out = { id: doc.name.split('/').pop(), _updateTime: doc.updateTime || '' };
  const fields = doc.fields || {};
  Object.keys(fields).forEach((k) => { out[k] = decodeValue(fields[k]); });
  return out;
}

async function fetchDoc(docPath) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 3500);
  try {
    const res = await fetch(`${FIRESTORE_BASE}/${docPath}`, {
      signal: ctrl.signal,
      headers: { Accept: 'application/json' }
    });
    if (res.status === 404) return { status: 404, doc: null };
    if (!res.ok) return { status: res.status, doc: null };
    const raw = await res.json();
    return { status: 200, doc: decodeDoc(raw) };
  } catch {
    return { status: 503, doc: null };
  } finally {
    clearTimeout(timer);
  }
}

async function fetchCollection(name) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 3500);
  try {
    const res = await fetch(`${FIRESTORE_BASE}/${name}?pageSize=500`, {
      signal: ctrl.signal,
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.documents) ? data.documents.map(decodeDoc).filter(Boolean) : [];
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

function productImages(p, width) {
  const list = Array.isArray(p.img) ? p.img : (p.img ? [p.img] : []);
  const imgs = list.map((src) => resolveImg(String(src || ''), width)).filter(Boolean);
  if (!imgs.length && p.colorImages && typeof p.colorImages === 'object') {
    Object.keys(p.colorImages).forEach((k) => {
      const arr = Array.isArray(p.colorImages[k]) ? p.colorImages[k] : [];
      arr.forEach((src) => {
        const u = resolveImg(String(src || ''), width);
        if (u && !imgs.includes(u)) imgs.push(u);
      });
    });
  }
  return imgs;
}

module.exports = {
  SITE_ORIGIN,
  HERO_IMAGE,
  escapeHtml,
  escapeXml,
  toIsoDate,
  resolveImg,
  fetchDoc,
  fetchCollection,
  productImages
};
