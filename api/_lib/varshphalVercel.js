import crypto from 'node:crypto';

export const REPORT_AMOUNT_PAISE = 49900;
const OTP_TTL_MS = 5 * 60 * 1000;
const OTP_RESEND_COOLDOWN_MS = 30 * 1000;

export class ServiceConfigError extends Error {
  constructor(message, code) {
    super(message);
    this.code = code;
  }
}

function getSigningSecret() {
  const secret =
    process.env.VARSHPHAL_SESSION_SECRET?.trim() ||
    process.env.RAZORPAY_KEY_SECRET?.trim() ||
    process.env.TWILIO_AUTH_TOKEN?.trim() ||
    process.env.MSG91_AUTH_KEY?.trim() ||
    process.env.FAST2SMS_API_KEY?.trim() ||
    process.env.SMS_OTP_WEBHOOK_SECRET?.trim() ||
    '';

  if (!secret) {
    throw new ServiceConfigError(
      'Server verification secret is not configured. Set VARSHPHAL_SESSION_SECRET (or RAZORPAY_KEY_SECRET) in Vercel Environment Variables.',
      'SESSION_SECRET_NOT_CONFIGURED'
    );
  }
  return crypto.createHash('sha256').update(secret).digest();
}

export function assertSigningSecretConfigured() {
  getSigningSecret();
}

export function sealPayload(payload) {
  const key = getSigningSecret();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const json = JSON.stringify(payload);
  const encrypted = Buffer.concat([cipher.update(json, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString('base64url')}.${tag.toString('base64url')}.${encrypted.toString('base64url')}`;
}

export function unsealPayload(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const key = getSigningSecret();
    const iv = Buffer.from(parts[0], 'base64url');
    const tag = Buffer.from(parts[1], 'base64url');
    const encrypted = Buffer.from(parts[2], 'base64url');
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]).toString('utf8');
    return JSON.parse(decrypted);
  } catch {
    return null;
  }
}

export function hashOtp(otp, salt) {
  return crypto.scryptSync(otp, salt, 32).toString('hex');
}

export function safeEqualHex(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(a, 'hex'), Buffer.from(b, 'hex'));
  } catch {
    return false;
  }
}

export function generateOrderId() {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `VP27-${ts}-${rand}`;
}

export function sanitizeWebOtpDomain(req) {
  const appUrl = process.env.APP_URL?.trim();
  if (appUrl) {
    try {
      const parsed = new URL(appUrl);
      if (/^[a-zA-Z0-9.-]+$/.test(parsed.hostname)) {
        return parsed.hostname;
      }
    } catch {
      // fall back
    }
  }
  const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
  const hostname = rawHost.split(':')[0];
  if (/^[a-zA-Z0-9.-]+$/.test(hostname) && hostname !== '0.0.0.0') {
    return hostname;
  }
  return '';
}

export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function validateCustomerPayload(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid request payload.' };
  }

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const rawPhone =
    typeof body.phoneNational === 'string'
      ? body.phoneNational
      : typeof body.phone === 'string'
      ? body.phone
      : '';
  const digits = rawPhone.replace(/\D/g, '');
  const phoneNational = digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits;
  const birthDate = typeof body.birthDate === 'string' ? body.birthDate.trim() : '';
  const birthTime = typeof body.birthTime === 'string' ? body.birthTime.trim() : '';
  const birthPlace = typeof body.birthPlace === 'string' ? body.birthPlace.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 500) : '';
  const consentAccepted = body.consentAccepted === true;
  const sourcePage =
    typeof body.sourcePage === 'string' && body.sourcePage.startsWith('/') && body.sourcePage.length <= 120
      ? body.sourcePage
      : '/services/main-door-vastu/';

  if (fullName.length < 2 || fullName.length > 100) {
    return { ok: false, error: 'Please enter your full name (2 to 100 characters).' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 160) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (!/^[6-9]\d{9}$/.test(phoneNational)) {
    return { ok: false, error: 'Please enter a valid 10-digit Indian mobile number (+91).' };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) {
    return { ok: false, error: 'Please select a valid date of birth.' };
  }
  const parsedDate = new Date(`${birthDate}T00:00:00Z`);
  if (
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.getTime() > Date.now() + 86400000 ||
    parsedDate.getUTCFullYear() < 1900
  ) {
    return { ok: false, error: 'Please select a valid date of birth.' };
  }
  if (!/^\d{2}:\d{2}(:\d{2})?$/.test(birthTime)) {
    return { ok: false, error: 'Please select a valid time of birth.' };
  }
  if (birthPlace.length < 2 || birthPlace.length > 140) {
    return { ok: false, error: 'Please enter your place of birth.' };
  }
  if (!consentAccepted) {
    return {
      ok: false,
      error: 'Please provide your consent so we can save your order details and send verification updates.'
    };
  }

  return {
    ok: true,
    data: {
      fullName,
      email,
      phoneNational,
      phoneE164: `+91${phoneNational}`,
      birthDate,
      birthTime: birthTime.slice(0, 5),
      birthPlace,
      message,
      consentAccepted: true,
      sourcePage
    }
  };
}

export async function notifyLeadWebhook(order) {
  const webhookUrl = process.env.LEADS_WEBHOOK_URL?.trim();
  if (!webhookUrl) return;
  try {
    const parsed = new URL(webhookUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return;
    const headers = { 'Content-Type': 'application/json' };
    if (process.env.LEADS_WEBHOOK_SECRET) {
      headers['x-webhook-secret'] = process.env.LEADS_WEBHOOK_SECRET;
    }
    await fetch(parsed.toString(), {
      method: 'POST',
      headers,
      body: JSON.stringify(order),
      signal: AbortSignal.timeout(4000)
    });
  } catch {
    // Best-effort CRM forwarding
  }
}

export async function sendRealOtpSms({ phoneE164, phoneNational, otp, webOtpDomain }) {
  const preferred = (process.env.OTP_PROVIDER || '').trim().toLowerCase();
  const smsBody = webOtpDomain
    ? `Your Acharya Ganesh Varshphal Report 2027 verification OTP is ${otp}. Valid for 5 minutes.\n\n@${webOtpDomain} #${otp}`
    : `Your Acharya Ganesh Varshphal Report 2027 verification OTP is ${otp}. Valid for 5 minutes.`;

  const hasTwilio = Boolean(
    process.env.TWILIO_ACCOUNT_SID?.trim() &&
      process.env.TWILIO_AUTH_TOKEN?.trim() &&
      process.env.TWILIO_FROM_NUMBER?.trim()
  );
  const hasMsg91 = Boolean(process.env.MSG91_AUTH_KEY?.trim() && process.env.MSG91_TEMPLATE_ID?.trim());
  const hasFast2Sms = Boolean(process.env.FAST2SMS_API_KEY?.trim());
  const hasWebhook = Boolean(process.env.SMS_OTP_WEBHOOK_URL?.trim());

  const useTwilio = preferred === 'twilio' || (!preferred && hasTwilio);
  const useMsg91 = preferred === 'msg91' || (!preferred && !useTwilio && hasMsg91);
  const useFast2Sms = preferred === 'fast2sms' || (!preferred && !useTwilio && !useMsg91 && hasFast2Sms);
  const useWebhook = preferred === 'webhook' || (!preferred && !useTwilio && !useMsg91 && !useFast2Sms && hasWebhook);

  if (useTwilio) {
    const sid = process.env.TWILIO_ACCOUNT_SID.trim();
    const token = process.env.TWILIO_AUTH_TOKEN.trim();
    const from = process.env.TWILIO_FROM_NUMBER.trim();
    const authHeader = Buffer.from(`${sid}:${token}`).toString('base64');
    const form = new URLSearchParams({ To: phoneE164, From: from, Body: smsBody });
    const resp = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(sid)}/Messages.json`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authHeader}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: form.toString(),
      signal: AbortSignal.timeout(8000)
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw new Error(`Twilio SMS delivery failed (${resp.status}): ${errText.slice(0, 180)}`);
    }
    return { provider: 'twilio' };
  }

  if (useMsg91) {
    const authKey = process.env.MSG91_AUTH_KEY.trim();
    const templateId = process.env.MSG91_TEMPLATE_ID.trim();
    const url = new URL('https://control.msg91.com/api/v5/otp');
    url.searchParams.set('template_id', templateId);
    url.searchParams.set('mobile', `91${phoneNational}`);
    url.searchParams.set('otp', otp);
    url.searchParams.set('otp_expiry', '5');
    if (process.env.MSG91_SENDER_ID?.trim()) {
      url.searchParams.set('sender', process.env.MSG91_SENDER_ID.trim());
    }
    const resp = await fetch(url.toString(), {
      method: 'POST',
      headers: { authkey: authKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ OTP: otp, DOMAIN: webOtpDomain || 'acharyaganesh.com' }),
      signal: AbortSignal.timeout(8000)
    });
    const rawBody = await resp.text().catch(() => '');
    if (!resp.ok) {
      throw new Error(`MSG91 SMS delivery failed (${resp.status}): ${rawBody.slice(0, 180)}`);
    }
    try {
      const parsed = JSON.parse(rawBody);
      if (parsed?.type === 'error') {
        throw new Error(`MSG91 SMS rejected: ${String(parsed.message || 'Check auth key / DLT template ID').slice(0, 180)}`);
      }
    } catch (e) {
      if (e instanceof Error && e.message.startsWith('MSG91 SMS rejected:')) throw e;
    }
    return { provider: 'msg91' };
  }

  if (useFast2Sms) {
    const apiKey = process.env.FAST2SMS_API_KEY.trim();
    const route = (process.env.FAST2SMS_ROUTE || 'otp').trim();
    const payload =
      route === 'otp'
        ? { route: 'otp', variables_values: otp, numbers: phoneNational }
        : { route: 'q', message: smsBody, language: 'english', numbers: phoneNational };
    const resp = await fetch('https://www.fast2sms.com/dev/bulkV2', {
      method: 'POST',
      headers: { authorization: apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000)
    });
    const rawBody = await resp.text().catch(() => '');
    if (!resp.ok) {
      throw new Error(`Fast2SMS delivery failed (${resp.status}): ${rawBody.slice(0, 180)}`);
    }
    try {
      const parsed = JSON.parse(rawBody);
      if (parsed?.return === false) {
        const msg = Array.isArray(parsed.message) ? parsed.message.join(' ') : String(parsed.message || 'Check Fast2SMS API key / route');
        throw new Error(`Fast2SMS rejected: ${msg.slice(0, 180)}`);
      }
    } catch (e) {
      if (e instanceof Error && e.message.startsWith('Fast2SMS rejected:')) throw e;
    }
    return { provider: 'fast2sms' };
  }

  if (useWebhook) {
    const webhookUrl = process.env.SMS_OTP_WEBHOOK_URL.trim();
    const parsed = new URL(webhookUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      throw new ServiceConfigError('SMS_OTP_WEBHOOK_URL must use http or https.', 'SMS_PROVIDER_INVALID');
    }
    const headers = { 'Content-Type': 'application/json' };
    if (process.env.SMS_OTP_WEBHOOK_SECRET?.trim()) {
      headers['x-webhook-secret'] = process.env.SMS_OTP_WEBHOOK_SECRET.trim();
    }
    const resp = await fetch(parsed.toString(), {
      method: 'POST',
      headers,
      body: JSON.stringify({ phoneE164, phoneNational, otp, message: smsBody, webOtpDomain }),
      signal: AbortSignal.timeout(8000)
    });
    if (!resp.ok) {
      throw new Error(`SMS webhook failed (${resp.status})`);
    }
    return { provider: 'webhook' };
  }

  throw new ServiceConfigError(
    'Real SMS OTP service is not configured on the server yet. Please configure Twilio, MSG91, Fast2SMS, or SMS_OTP_WEBHOOK_URL in server environment variables.',
    'SMS_PROVIDER_NOT_CONFIGURED'
  );
}

export function getRazorpayCredentials() {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim() || '';
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim() || '';
  if (!keyId || !keySecret) {
    throw new ServiceConfigError(
      'Real Razorpay payment service is not configured on the server yet. Please set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in server environment variables.',
      'PAYMENT_PROVIDER_NOT_CONFIGURED'
    );
  }
  return { keyId, keySecret };
}

export function createOtpTimestamps() {
  const nowMs = Date.now();
  return {
    nowMs,
    nowIso: new Date(nowMs).toISOString(),
    otpExpiresAt: nowMs + OTP_TTL_MS,
    resendAvailableAt: nowMs + OTP_RESEND_COOLDOWN_MS
  };
}
