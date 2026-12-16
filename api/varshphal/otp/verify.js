import {
  hashOtp,
  readJsonBody,
  safeEqualHex,
  sealPayload,
  unsealPayload
} from '../../_lib/varshphalVercel.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const body = await readJsonBody(req);
  const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : '';
  const challengeToken = typeof body.challengeToken === 'string' ? body.challengeToken.trim() : '';
  const otp = typeof body.otp === 'string' ? body.otp.replace(/\D/g, '') : '';

  if (!orderId || !challengeToken || !/^\d{6}$/.test(otp)) {
    res.status(400).json({ error: 'Please enter the 6-digit verification OTP.' });
    return;
  }

  const session = unsealPayload(challengeToken);
  if (!session || session.kind !== 'otp_challenge' || session.orderId !== orderId) {
    res.status(403).json({ error: 'Verification session expired. Please request a new OTP.' });
    return;
  }

  if (!session.otpExpiresAt || Date.now() > session.otpExpiresAt) {
    res.status(400).json({ error: 'OTP has expired. Please tap Resend OTP to get a new code.' });
    return;
  }

  const candidateHash = hashOtp(otp, session.otpSalt);
  if (!safeEqualHex(candidateHash, session.otpHash)) {
    res.status(400).json({ error: 'Incorrect OTP. Please check the 6-digit code and try again.' });
    return;
  }

  const orderToken = sealPayload({
    kind: 'otp_verified_order',
    orderId,
    otpVerified: true,
    verifiedAt: new Date().toISOString(),
    expiresAt: Date.now() + 2 * 60 * 60 * 1000,
    consentAt: session.consentAt,
    sourcePage: session.sourcePage,
    customer: session.customer
  });

  res.status(200).json({
    verified: true,
    orderId,
    orderToken,
    productName: 'Varshphal Report 2027',
    amountInr: 499,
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
}
