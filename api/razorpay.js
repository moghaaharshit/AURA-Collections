const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function loadCredentials() {
  let keyId = process.env.RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY || '';
  let keySecret = process.env.RAZORPAY_KEY_SECRET || process.env.RAZORPAY_SECRET || '';
  if (keyId && keySecret) return { keyId, keySecret };

  const candidates = [
    path.join(process.cwd(), 'APIKey.csv'),
    path.join(process.cwd(), 'apikey.csv'),
    path.join(__dirname, '..', 'APIKey.csv'),
    path.join(__dirname, '..', 'apikey.csv')
  ];
  for (const file of candidates) {
    try {
      const text = fs.readFileSync(file, 'utf8').trim();
      if (!text) continue;
      const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      if (!lines.length) continue;
      let cols = lines[0].split(',').map((c) => c.trim());
      if (!cols[0] || !cols[1]) continue;
      if (/key|secret|id/i.test(cols[0]) && lines[1]) {
        cols = lines[1].split(',').map((c) => c.trim());
      }
      if (cols[0] && cols[1]) return { keyId: cols[0], keySecret: cols[1] };
    } catch (err) {
      /* try the next candidate */
    }
  }
  return { keyId: '', keySecret: '' };
}

function send(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch (err) { return {}; }
  }
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; });
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch (err) { resolve({}); }
    });
    req.on('error', () => resolve({}));
  });
}

function digits(value, max) {
  const d = String(value || '').replace(/\D/g, '');
  return max ? d.slice(-max) : d;
}

async function razorpay(keyId, keySecret, urlPath, options) {
  const auth = Buffer.from(keyId + ':' + keySecret).toString('base64');
  const res = await fetch('https://api.razorpay.com/v1' + urlPath, {
    ...options,
    headers: { ...(options.headers || {}), Authorization: 'Basic ' + auth }
  });
  const text = await res.text();
  let data = {};
  try { data = text ? JSON.parse(text) : {}; } catch (err) { data = {}; }
  return { ok: res.ok, status: res.status, data };
}

module.exports = async function handler(req, res) {
  const { keyId, keySecret } = loadCredentials();
  if (!keyId || !keySecret) {
    send(res, 500, { message: 'Online payment is not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.' });
    return;
  }

  const parsed = new URL(req.url || '/', 'http://localhost');
  const action = String((req.query && req.query.action) || parsed.searchParams.get('action') || '').trim();

  try {
    if (action === 'create' && req.method === 'POST') {
      const body = await readBody(req);
      const order = body.order || {};
      const amount = Math.round(Number(order.amount) * 100) / 100;
      const name = String(order.name || '').trim().slice(0, 80);
      const email = String(order.email || '').trim();
      const phone = digits(order.phone, 10);
      if (!(amount >= 1)) { send(res, 400, { message: 'Invalid order amount.' }); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { send(res, 400, { message: 'Invalid email for payment.' }); return; }
      if (phone.length !== 10) { send(res, 400, { message: 'Invalid phone number for payment.' }); return; }

      const safeId = String(order.id || 'AUR').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40) || 'AUR';
      const receipt = (safeId + '-' + Date.now().toString(36)).slice(0, 40);

      const result = await razorpay(keyId, keySecret, '/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: Math.round(amount * 100),
          currency: 'INR',
          receipt: receipt,
          notes: { auravercel_order: safeId }
        })
      });
      if (!result.ok || !result.data.id) {
        send(res, result.status || 502, { message: result.data.error && result.data.error.description ? result.data.error.description : 'Razorpay could not create the order.' });
        return;
      }
      send(res, 200, {
        order_id: result.data.id,
        key_id: keyId,
        amount: amount
      });
      return;
    }

    if (action === 'verify' && req.method === 'POST') {
      const body = await readBody(req);
      const orderId = String(body.razorpay_order_id || '').trim();
      const paymentId = String(body.razorpay_payment_id || '').trim();
      const signature = String(body.razorpay_signature || '').trim();
      if (!orderId || !paymentId || !signature) {
        send(res, 400, { message: 'Missing payment details.' });
        return;
      }
      const expected = crypto.createHmac('sha256', keySecret).update(orderId + '|' + paymentId).digest('hex');
      if (expected !== signature) {
        send(res, 400, { message: 'Payment signature could not be verified.' });
        return;
      }
      // Optional: confirm the payment status with Razorpay.
      const payRes = await razorpay(keyId, keySecret, '/payments/' + encodeURIComponent(paymentId), { method: 'GET' });
      if (payRes.ok && payRes.data && payRes.data.status && payRes.data.status !== 'captured' && payRes.data.status !== 'authorized') {
        send(res, 400, { message: 'Payment was not completed.' });
        return;
      }
      send(res, 200, { verified: true, payment_id: paymentId, order_id: orderId });
      return;
    }

    send(res, 400, { message: 'Unknown action.' });
  } catch (err) {
    send(res, 502, { message: 'Payment service is unavailable. Please try again.' });
  }
};
