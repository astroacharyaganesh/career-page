import crypto from 'node:crypto';
import {
  createOtpTimestamps,
  hashOtp,
  readJsonBody,
  sanitizeWebOtpDomain,
  sealPayload,
  sendRealOtpSms,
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
  const challengeToken = typeof body.challengeToken === 'string' ? body.challengeToken.trim() : '';

  if (!orderId || !challengeToken) {
    res.status(400).json({ error: 'Missing order session for OTP resend.' });
    return;
  }

  const session = unsealPayload(challengeToken);
  if (!session || session.kind !== 'otp_challenge' || session.orderId !== orderId) {
    res.status(403).json({ error: 'Invalid or expired verification session.' });
    return;
  }

  const { nowMs, otpExpiresAt, resendAvailableAt } = createOtpTimestamps();
  if (session.resendAvailableAt && nowMs < session.resendAvailableAt) {
    const waitSec = Math.ceil((session.resendAvailableAt - nowMs) / 1000);
    res.status(429).json({
      error: `Please wait ${waitSec} seconds before resending OTP.`,
      retryAfterSeconds: waitSec
    });
    return;
  }

  const otp = String(crypto.randomInt(100000, 1000000));
  const otpSalt = crypto.randomBytes(16).toString('hex');
  const otpHash = hashOtp(otp, otpSalt);

  try {
    const webOtpDomain = sanitizeWebOtpDomain(req);
    await sendRealOtpSms({
      phoneE164: session.customer.phoneE164,
      phoneNational: session.customer.phoneNational,
      otp,
      webOtpDomain
    });

    const newChallengeToken = sealPayload({
      ...session,
      otpHash,
      otpSalt,
      otpExpiresAt,
      resendAvailableAt
    });

    res.status(200).json({
      orderId,
      challengeToken: newChallengeToken,
      expiresAt: otpExpiresAt,
      resendAvailableAt
    });
  } catch (err) {
    if (err instanceof ServiceConfigError) {
      res.status(503).json({ error: err.message, code: err.code });
      return;
    }
    res.status(502).json({
      error: err instanceof Error ? err.message : 'Unable to resend verification SMS.'
    });
  }
}
