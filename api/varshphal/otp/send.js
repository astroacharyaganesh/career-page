import crypto from 'node:crypto';
import {
  assertSigningSecretConfigured,
  createOtpTimestamps,
  generateOrderId,
  hashOtp,
  notifyLeadWebhook,
  readJsonBody,
  sanitizeWebOtpDomain,
  sealPayload,
  sendRealOtpSms,
  ServiceConfigError,
  unsealPayload,
  validateCustomerPayload
} from '../../_lib/varshphalVercel.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const body = await readJsonBody(req);
  const validation = validateCustomerPayload(body);
  if (!validation.ok) {
    res.status(400).json({ error: validation.error });
    return;
  }

  const input = validation.data;
  const { nowMs, nowIso, otpExpiresAt, resendAvailableAt } = createOtpTimestamps();

  let orderId = generateOrderId();
  if (typeof body.existingOrderId === 'string' && typeof body.challengeToken === 'string') {
    const prev = unsealPayload(body.challengeToken);
    if (prev && prev.kind === 'otp_challenge' && prev.orderId === body.existingOrderId) {
      if (prev.resendAvailableAt && nowMs < prev.resendAvailableAt && prev.customer?.phoneE164 === input.phoneE164) {
        const waitSec = Math.ceil((prev.resendAvailableAt - nowMs) / 1000);
        res.status(429).json({
          error: `Please wait ${waitSec} seconds before requesting another OTP.`,
          retryAfterSeconds: waitSec
        });
        return;
      }
      orderId = prev.orderId;
    }
  }

  // Save consented customer lead immediately before payment / SMS verification
  await notifyLeadWebhook({
    orderId,
    fullName: input.fullName,
    email: input.email,
    phoneE164: input.phoneE164,
    birthDate: input.birthDate,
    birthTime: input.birthTime,
    birthPlace: input.birthPlace,
    message: input.message,
    status: 'lead_saved',
    consentAt: nowIso,
    sourcePage: input.sourcePage
  });

  const otp = String(crypto.randomInt(100000, 1000000));
  const otpSalt = crypto.randomBytes(16).toString('hex');
  const otpHash = hashOtp(otp, otpSalt);

  try {
    assertSigningSecretConfigured();
    const webOtpDomain = sanitizeWebOtpDomain(req);
    await sendRealOtpSms({
      phoneE164: input.phoneE164,
      phoneNational: input.phoneNational,
      otp,
      webOtpDomain
    });

    const challengeToken = sealPayload({
      kind: 'otp_challenge',
      orderId,
      otpHash,
      otpSalt,
      otpExpiresAt,
      resendAvailableAt,
      consentAt: nowIso,
      sourcePage: input.sourcePage,
      customer: {
        fullName: input.fullName,
        email: input.email,
        phoneNational: input.phoneNational,
        phoneE164: input.phoneE164,
        birthDate: input.birthDate,
        birthTime: input.birthTime,
        birthPlace: input.birthPlace,
        message: input.message
      }
    });

    res.status(200).json({
      orderId,
      challengeToken,
      phoneE164: input.phoneE164,
      expiresAt: otpExpiresAt,
      resendAvailableAt
    });
  } catch (err) {
    if (err instanceof ServiceConfigError) {
      res.status(503).json({ error: err.message, code: err.code, orderId, leadSaved: true });
      return;
    }
    res.status(502).json({
      error: err instanceof Error ? err.message : 'Unable to send verification SMS.',
      orderId,
      leadSaved: true
    });
  }
}
