import {
  getRazorpayCredentials,
  readJsonBody,
  REPORT_AMOUNT_PAISE,
  sealPayload,
  ServiceConfigError,
  unsealPayload
} from '../../_lib/varshphalVercel.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const body = await readJsonBody(req);
  const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : '';
  const orderToken = typeof body.orderToken === 'string' ? body.orderToken.trim() : '';

  if (!orderId || !orderToken) {
    res.status(400).json({ error: 'Missing verified order session.' });
    return;
  }

  const session = unsealPayload(orderToken);
  if (
    !session ||
    session.kind !== 'otp_verified_order' ||
    session.orderId !== orderId ||
    session.otpVerified !== true ||
    !session.expiresAt ||
    Date.now() > session.expiresAt
  ) {
    res.status(403).json({ error: 'Unauthorized or expired order payment session.' });
    return;
  }

  try {
    const { keyId, keySecret } = getRazorpayCredentials();
    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

    const rzpResp = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authHeader}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount: REPORT_AMOUNT_PAISE,
        currency: 'INR',
        receipt: orderId,
        notes: {
          product: 'Varshphal Report 2027',
          orderId,
          customerEmail: session.customer.email,
          customerPhone: session.customer.phoneE164
        }
      }),
      signal: AbortSignal.timeout(9000)
    });

    if (!rzpResp.ok) {
      const errText = await rzpResp.text().catch(() => '');
      res.status(502).json({
        error: `Razorpay order creation failed (${rzpResp.status}). ${errText.slice(0, 160)}`
      });
      return;
    }

    const rzpOrder = await rzpResp.json();
    const paymentToken = sealPayload({
      ...session,
      kind: 'payment_pending_order',
      razorpayOrderId: rzpOrder.id
    });

    res.status(200).json({
      keyId,
      razorpayOrderId: rzpOrder.id,
      paymentToken,
      amount: REPORT_AMOUNT_PAISE,
      currency: 'INR',
      orderId,
      customer: {
        name: session.customer.fullName,
        email: session.customer.email,
        contact: session.customer.phoneE164
      }
    });
  } catch (err) {
    if (err instanceof ServiceConfigError) {
      res.status(503).json({ error: err.message, code: err.code });
      return;
    }
    res.status(502).json({
      error: err instanceof Error ? err.message : 'Unable to initiate payment order.'
    });
  }
}
