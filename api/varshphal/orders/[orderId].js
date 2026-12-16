import { unsealPayload } from '../../_lib/varshphalVercel.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const orderId = String(req.query.orderId || '').trim();
  const authHeader = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
  const token = authHeader || String(req.query.token || '').trim();

  if (!orderId || !token) {
    res.status(401).json({ error: 'Order confirmation token is required.' });
    return;
  }

  const receipt = unsealPayload(token);
  if (!receipt || receipt.kind !== 'paid_receipt' || receipt.orderId !== orderId || receipt.status !== 'paid') {
    res.status(403).json({ error: 'Unable to verify order receipt access.' });
    return;
  }

  res.status(200).json({
    orderId: receipt.orderId,
    productName: receipt.productName,
    amountInr: receipt.amountInr,
    currency: receipt.currency,
    status: receipt.status,
    razorpayPaymentId: receipt.razorpayPaymentId,
    paidAt: receipt.paidAt,
    customer: receipt.customer
  });
}
