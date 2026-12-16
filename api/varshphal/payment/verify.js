import crypto from 'node:crypto';
import {
  getRazorpayCredentials,
  notifyLeadWebhook,
  readJsonBody,
  REPORT_AMOUNT_PAISE,
  safeEqualHex,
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
  const razorpayOrderId = typeof body.razorpay_order_id === 'string' ? body.razorpay_order_id.trim() : '';
  const razorpayPaymentId = typeof body.razorpay_payment_id === 'string' ? body.razorpay_payment_id.trim() : '';
  const razorpaySignature = typeof body.razorpay_signature === 'string' ? body.razorpay_signature.trim() : '';

  if (!orderId || !orderToken || !razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    res.status(400).json({ error: 'Missing required Razorpay payment verification parameters.' });
    return;
  }

  const session = unsealPayload(orderToken);
  if (
    !session ||
    (session.kind !== 'payment_pending_order' && session.kind !== 'otp_verified_order') ||
    session.orderId !== orderId ||
    session.otpVerified !== true
  ) {
    res.status(403).json({ error: 'Unauthorized order verification session.' });
    return;
  }

  if (session.razorpayOrderId && session.razorpayOrderId !== razorpayOrderId) {
    res.status(400).json({ error: 'Razorpay order ID mismatch.' });
    return;
  }

  try {
    const { keyId, keySecret } = getRazorpayCredentials();
    const expectedSig = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest('hex');

    if (!safeEqualHex(expectedSig, razorpaySignature)) {
      res.status(400).json({ error: 'Payment signature verification failed.' });
      return;
    }

    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const rzpPayResp = await fetch(
      `https://api.razorpay.com/v1/payments/${encodeURIComponent(razorpayPaymentId)}`,
      {
        method: 'GET',
        headers: { Authorization: `Basic ${authHeader}` },
        signal: AbortSignal.timeout(8000)
      }
    );

    if (!rzpPayResp.ok) {
      res.status(502).json({ error: 'Unable to confirm payment record with Razorpay.' });
      return;
    }

    const paymentRecord = await rzpPayResp.json();
    if (
      paymentRecord.order_id !== razorpayOrderId ||
      paymentRecord.amount !== REPORT_AMOUNT_PAISE ||
      paymentRecord.currency !== 'INR' ||
      (paymentRecord.status !== 'captured' && paymentRecord.status !== 'authorized')
    ) {
      res.status(400).json({ error: 'Payment was not captured or amount did not match ₹499.' });
      return;
    }

    const paidAt = new Date().toISOString();
    const receiptToken = sealPayload({
      kind: 'paid_receipt',
      orderId,
      productName: 'Varshphal Report 2027',
      amountInr: 499,
      currency: 'INR',
      status: 'paid',
      razorpayPaymentId,
      paidAt,
      customer: {
        fullName: session.customer.fullName,
        email: session.customer.email,
        phoneE164: session.customer.phoneE164,
        birthDate: session.customer.birthDate,
        birthTime: session.customer.birthTime,
        birthPlace: session.customer.birthPlace,
        message: session.customer.message
      }
    });

    await notifyLeadWebhook({
      orderId,
      fullName: session.customer.fullName,
      email: session.customer.email,
      phoneE164: session.customer.phoneE164,
      birthDate: session.customer.birthDate,
      birthTime: session.customer.birthTime,
      birthPlace: session.customer.birthPlace,
      message: session.customer.message,
      status: 'paid',
      razorpayPaymentId,
      paidAt,
      consentAt: session.consentAt,
      sourcePage: session.sourcePage
    });

    res.status(200).json({
      verified: true,
      orderId,
      receiptToken
    });
  } catch (err) {
    if (err instanceof ServiceConfigError) {
      res.status(503).json({ error: err.message, code: err.code });
      return;
    }
    res.status(502).json({
      error: err instanceof Error ? err.message : 'Payment verification failed.'
    });
  }
}
