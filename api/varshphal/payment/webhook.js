import crypto from 'node:crypto';
import { REPORT_AMOUNT_PAISE, safeEqualHex } from '../../_lib/varshphalVercel.js';

export const config = {
  api: {
    bodyParser: false
  }
};

async function readRawBody(req) {
  if (typeof req.body === 'string') return req.body;
  if (Buffer.isBuffer(req.body)) return req.body.toString('utf8');
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim();
  if (!webhookSecret) {
    res.status(503).json({ error: 'RAZORPAY_WEBHOOK_SECRET not configured.' });
    return;
  }

  const rawBody = await readRawBody(req);
  const signature = String(req.headers['x-razorpay-signature'] || '');
  const expected = crypto.createHmac('sha256', webhookSecret).update(rawBody).digest('hex');

  if (!safeEqualHex(expected, signature)) {
    res.status(400).json({ error: 'Invalid webhook signature.' });
    return;
  }

  let event = {};
  try {
    event = JSON.parse(rawBody || '{}');
  } catch {
    res.status(400).json({ error: 'Invalid JSON payload.' });
    return;
  }

  const entity = event?.payload?.payment?.entity;
  const validPayment =
    event?.event === 'payment.captured' &&
    entity?.amount === REPORT_AMOUNT_PAISE &&
    entity?.currency === 'INR';

  res.status(200).json({ received: true, verified: Boolean(validPayment) });
}
