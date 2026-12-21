import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type { Express, Request, Response } from 'express';

const REPORT_AMOUNT_PAISE = 49900; // ₹499 INR fixed on server
const OTP_TTL_MS = 5 * 60 * 1000;
const OTP_RESEND_COOLDOWN_MS = 30 * 1000;
const OTP_MAX_ATTEMPTS = 5;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_SENDS_PER_PHONE = 6;
const RATE_MAX_SENDS_PER_IP = 15;

interface RateEntry {
  count: number;
  resetAt: number;
}

const phoneRateMap = new Map<string, RateEntry>();
const ipRateMap = new Map<string, RateEntry>();

function checkRateLimit(map: Map<string, RateEntry>, key: string, maxCount: number): boolean {
  const now = Date.now();
  const existing = map.get(key);
  if (!existing || now > existing.resetAt) {
    map.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (existing.count >= maxCount) {
    return false;
  }
  existing.count += 1;
  return true;
}

function getDb(): DatabaseSync {
  const dataDir = path.resolve(process.cwd(), 'data');
  fs.mkdirSync(dataDir, { recursive: true });
  const dbPath = path.join(dataDir, 'varshphal_orders.db');
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS varshphal_orders (
      order_id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone_national TEXT NOT NULL,
      phone_e164 TEXT NOT NULL,
      birth_date TEXT NOT NULL,
      birth_time TEXT NOT NULL,
      birth_place TEXT NOT NULL,
      message TEXT NOT NULL DEFAULT '',
      consent_accepted INTEGER NOT NULL DEFAULT 1,
      consent_at TEXT NOT NULL,
      source_page TEXT NOT NULL DEFAULT '/services/main-door-vastu/',
      status TEXT NOT NULL DEFAULT 'lead_saved',
      otp_verified INTEGER NOT NULL DEFAULT 0,
      otp_verified_at TEXT,
      otp_hash TEXT,
      otp_salt TEXT,
      otp_expires_at INTEGER,
      otp_attempts INTEGER NOT NULL DEFAULT 0,
      resend_available_at INTEGER,
      challenge_token_hash TEXT,
      order_token_hash TEXT,
      receipt_token_hash TEXT,
      amount_paise INTEGER NOT NULL DEFAULT 49900,
      currency TEXT NOT NULL DEFAULT 'INR',
      razorpay_order_id TEXT,
      razorpay_payment_id TEXT,
      razorpay_signature TEXT,
      paid_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_varshphal_orders_phone ON varshphal_orders (phone_e164);
    CREATE INDEX IF NOT EXISTS idx_varshphal_orders_status ON varshphal_orders (status);
  `);
  return db;
}

const db = getDb();

interface OrderRow {
  order_id: string;
  full_name: string;
  email: string;
  phone_national: string;
  phone_e164: string;
  birth_date: string;
  birth_time: string;
  birth_place: string;
  message: string;
  consent_accepted: number;
  consent_at: string;
  source_page: string;
  status: string;
  otp_verified: number;
  otp_verified_at: string | null;
  otp_hash: string | null;
  otp_salt: string | null;
  otp_expires_at: number | null;
  otp_attempts: number;
  resend_available_at: number | null;
  challenge_token_hash: string | null;
  order_token_hash: string | null;
  receipt_token_hash: string | null;
  amount_paise: number;
  currency: string;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  razorpay_signature: string | null;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
}

function findOrderById(orderId: string): OrderRow | undefined {
  return db.prepare('SELECT * FROM varshphal_orders WHERE order_id = ?').get(orderId) as unknown as
    | OrderRow
    | undefined;
}

function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function safeEqualHex(a: string, b: string): boolean {
  if (!a || !b || a.length !== b.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(a, 'hex'), Buffer.from(b, 'hex'));
  } catch {
    return false;
  }
}

function safeEqualUtf8(a: string, b: string): boolean {
  if (!a || !b) return false;
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function hashOtp(otp: string, salt: string): string {
  return crypto.scryptSync(otp, salt, 32).toString('hex');
}

function generateOrderId(): string {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `VP27-${ts}-${rand}`;
}

function sanitizeWebOtpDomain(req: Request): string {
  const appUrl = process.env.APP_URL?.trim();
  if (appUrl) {
    try {
      const parsed = new URL(appUrl);
      if (/^[a-zA-Z0-9.-]+$/.test(parsed.hostname)) {
        return parsed.hostname;
      }
    } catch {
      // fall back to request host check below
    }
  }
  const rawHost = (req.get('x-forwarded-host') || req.get('host') || '').split(',')[0].trim();
  const hostname = rawHost.split(':')[0];
  if (/^[a-zA-Z0-9.-]+$/.test(hostname) && hostname !== '0.0.0.0') {
    return hostname;
  }
  return '';
}

interface ValidatedCustomerInput {
  fullName: string;
  email: string;
  phoneNational: string;
  phoneE164: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  message: string;
  consentAccepted: boolean;
  sourcePage: string;
}

type ValidationResult =
  | { ok: true; data: ValidatedCustomerInput; error?: undefined }
  | { ok: false; error: string; data?: undefined };

function validateCustomerPayload(body: unknown): ValidationResult {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid request payload.' };
  }
  const b = body as Record<string, unknown>;

  const fullName = typeof b.fullName === 'string' ? b.fullName.trim() : '';
  const email = typeof b.email === 'string' ? b.email.trim().toLowerCase() : '';
  const rawPhone = typeof b.phoneNational === 'string' ? b.phoneNational : typeof b.phone === 'string' ? b.phone : '';
  const digits = rawPhone.replace(/\D/g, '');
  const phoneNational = digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits;
  const birthDate = typeof b.birthDate === 'string' ? b.birthDate.trim() : '';
  const birthTime = typeof b.birthTime === 'string' ? b.birthTime.trim() : '';
  const birthPlace = typeof b.birthPlace === 'string' ? b.birthPlace.trim() : '';
  const message = typeof b.message === 'string' ? b.message.trim().slice(0, 500) : '';
  const consentAccepted = b.consentAccepted === true;
  const sourcePage =
    typeof b.sourcePage === 'string' && b.sourcePage.startsWith('/') && b.sourcePage.length <= 120
      ? b.sourcePage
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
  if (Number.isNaN(parsedDate.getTime()) || parsedDate.getTime() > Date.now() + 86400000 || parsedDate.getUTCFullYear() < 1900) {
    return { ok: false, error: 'Please select a valid date of birth.' };
  }
  if (!/^\d{2}:\d{2}(:\d{2})?$/.test(birthTime)) {
    return { ok: false, error: 'Please select a valid time of birth.' };
  }
  if (birthPlace.length < 2 || birthPlace.length > 140) {
    return { ok: false, error: 'Please enter your place of birth.' };
  }
  if (!consentAccepted) {
    return { ok: false, error: 'Please provide your consent so we can save your order details and send verification updates.' };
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

class ServiceConfigError extends Error {
  code: string;
  constructor(message: string, code: string) {
    super(message);
    this.code = code;
  }
}

async function notifyLeadWebhook(order: {
  orderId: string;
  fullName: string;
  email: string;
  phoneE164: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  message: string;
  status: string;
  consentAt: string;
  sourcePage: string;
}) {
  const webhookUrl = process.env.LEADS_WEBHOOK_URL?.trim();
  if (!webhookUrl) return;
  try {
    const parsed = new URL(webhookUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return;
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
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
    // Lead is already stored safely in SQLite; external CRM webhook is best-effort
  }
}

async function sendRealOtpSms(params: {
  phoneE164: string;
  phoneNational: string;
  otp: string;
  webOtpDomain: string;
}): Promise<{ provider: string }> {
  const { phoneE164, phoneNational, otp, webOtpDomain } = params;
  const preferred = (process.env.OTP_PROVIDER || '').trim().toLowerCase();

  // Format WebOTP-compatible SMS body: @<domain> #<otp> on final line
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
    const sid = process.env.TWILIO_ACCOUNT_SID!.trim();
    const token = process.env.TWILIO_AUTH_TOKEN!.trim();
    const from = process.env.TWILIO_FROM_NUMBER!.trim();
    const authHeader = Buffer.from(`${sid}:${token}`).toString('base64');
    const form = new URLSearchParams({
      To: phoneE164,
      From: from,
      Body: smsBody
    });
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
    const authKey = process.env.MSG91_AUTH_KEY!.trim();
    const templateId = process.env.MSG91_TEMPLATE_ID!.trim();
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
      headers: {
        authkey: authKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        OTP: otp,
        DOMAIN: webOtpDomain || 'acharyaganesh.com'
      }),
      signal: AbortSignal.timeout(8000)
    });
    const rawBody = await resp.text().catch(() => '');
    if (!resp.ok) {
      throw new Error(`MSG91 SMS delivery failed (${resp.status}): ${rawBody.slice(0, 180)}`);
    }
    try {
      const parsed = JSON.parse(rawBody) as { type?: string; message?: string };
      if (parsed?.type === 'error') {
        throw new Error(`MSG91 SMS rejected: ${String(parsed.message || 'Check auth key / DLT template ID').slice(0, 180)}`);
      }
    } catch (e) {
      if (e instanceof Error && e.message.startsWith('MSG91 SMS rejected:')) throw e;
    }
    return { provider: 'msg91' };
  }

  if (useFast2Sms) {
    const apiKey = process.env.FAST2SMS_API_KEY!.trim();
    const route = (process.env.FAST2SMS_ROUTE || 'otp').trim();
    const payload =
      route === 'otp'
        ? { route: 'otp', variables_values: otp, numbers: phoneNational }
        : { route: 'q', message: smsBody, language: 'english', numbers: phoneNational };
    const resp = await fetch('https://www.fast2sms.com/dev/bulkV2', {
      method: 'POST',
      headers: {
        authorization: apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000)
    });
    const rawBody = await resp.text().catch(() => '');
    if (!resp.ok) {
      throw new Error(`Fast2SMS delivery failed (${resp.status}): ${rawBody.slice(0, 180)}`);
    }
    try {
      const parsed = JSON.parse(rawBody) as { return?: boolean; message?: string | string[] };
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
    const webhookUrl = process.env.SMS_OTP_WEBHOOK_URL!.trim();
    const parsed = new URL(webhookUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      throw new ServiceConfigError('SMS_OTP_WEBHOOK_URL must use http or https.', 'SMS_PROVIDER_INVALID');
    }
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (process.env.SMS_OTP_WEBHOOK_SECRET?.trim()) {
      headers['x-webhook-secret'] = process.env.SMS_OTP_WEBHOOK_SECRET.trim();
    }
    const resp = await fetch(parsed.toString(), {
      method: 'POST',
      headers,
      body: JSON.stringify({
        phoneE164,
        phoneNational,
        otp,
        message: smsBody,
        webOtpDomain
      }),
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

function getRazorpayCredentials(): { keyId: string; keySecret: string } {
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

export function registerVarshphalOrderRoutes(app: Express): void {
  // Step 1 -> Save consented customer details in SQLite & send real 6-digit SMS OTP
  app.post('/api/varshphal/otp/send', async (req: Request, res: Response) => {
    const validation = validateCustomerPayload(req.body);
    if (!validation.ok || !validation.data) {
      res.status(400).json({ error: validation.error || 'Invalid form fields.' });
      return;
    }

    const input = validation.data;
    const clientIp = (req.ip || req.socket.remoteAddress || 'unknown').slice(0, 64);

    if (!checkRateLimit(phoneRateMap, input.phoneE164, RATE_MAX_SENDS_PER_PHONE)) {
      res.status(429).json({
        error: 'Too many OTP requests for this mobile number. Please wait 15 minutes and try again.'
      });
      return;
    }
    if (!checkRateLimit(ipRateMap, clientIp, RATE_MAX_SENDS_PER_IP)) {
      res.status(429).json({
        error: 'Too many verification attempts from this network. Please try again later.'
      });
      return;
    }

    const bodyRecord = (req.body || {}) as Record<string, unknown>;
    const existingOrderId =
      typeof bodyRecord.existingOrderId === 'string' ? bodyRecord.existingOrderId.trim() : '';
    const existingChallengeToken =
      typeof bodyRecord.challengeToken === 'string' ? bodyRecord.challengeToken.trim() : '';

    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const otp = String(crypto.randomInt(100000, 1000000));
    const otpSalt = crypto.randomBytes(16).toString('hex');
    const otpHash = hashOtp(otp, otpSalt);
    const otpExpiresAt = nowMs + OTP_TTL_MS;
    const resendAvailableAt = nowMs + OTP_RESEND_COOLDOWN_MS;
    const challengeToken = crypto.randomBytes(32).toString('hex');
    const challengeTokenHash = sha256Hex(challengeToken);

    let orderId = '';
    const existingRow =
      existingOrderId && /^[A-Z0-9-]{8,40}$/.test(existingOrderId)
        ? findOrderById(existingOrderId)
        : undefined;
    const canReuseExisting = Boolean(
      existingRow &&
        existingRow.status !== 'paid' &&
        existingChallengeToken &&
        existingRow.challenge_token_hash &&
        safeEqualHex(sha256Hex(existingChallengeToken), existingRow.challenge_token_hash)
    );

    if (canReuseExisting && existingRow) {
      if (existingRow.resend_available_at && nowMs < existingRow.resend_available_at && existingRow.phone_e164 === input.phoneE164) {
        const waitSec = Math.ceil((existingRow.resend_available_at - nowMs) / 1000);
        res.status(429).json({
          error: `Please wait ${waitSec} seconds before requesting another OTP.`,
          retryAfterSeconds: waitSec
        });
        return;
      }

      orderId = existingRow.order_id;
      db.prepare(`
        UPDATE varshphal_orders
        SET full_name = ?, email = ?, phone_national = ?, phone_e164 = ?,
            birth_date = ?, birth_time = ?, birth_place = ?, message = ?,
            consent_accepted = ?, consent_at = ?, source_page = ?,
            status = 'lead_saved', otp_verified = 0, otp_verified_at = NULL,
            otp_hash = ?, otp_salt = ?, otp_expires_at = ?, otp_attempts = 0,
            resend_available_at = ?, challenge_token_hash = ?, order_token_hash = NULL,
            updated_at = ?
        WHERE order_id = ?
      `).run(
        input.fullName,
        input.email,
        input.phoneNational,
        input.phoneE164,
        input.birthDate,
        input.birthTime,
        input.birthPlace,
        input.message,
        1,
        nowIso,
        input.sourcePage,
        otpHash,
        otpSalt,
        otpExpiresAt,
        resendAvailableAt,
        challengeTokenHash,
        nowIso,
        orderId
      );
    } else {
      orderId = generateOrderId();
      db.prepare(`
        INSERT INTO varshphal_orders (
          order_id, full_name, email, phone_national, phone_e164,
          birth_date, birth_time, birth_place, message,
          consent_accepted, consent_at, source_page, status,
          otp_verified, otp_hash, otp_salt, otp_expires_at, otp_attempts,
          resend_available_at, challenge_token_hash, amount_paise, currency,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'lead_saved', 0, ?, ?, ?, 0, ?, ?, ?, 'INR', ?, ?)
      `).run(
        orderId,
        input.fullName,
        input.email,
        input.phoneNational,
        input.phoneE164,
        input.birthDate,
        input.birthTime,
        input.birthPlace,
        input.message,
        1,
        nowIso,
        input.sourcePage,
        otpHash,
        otpSalt,
        otpExpiresAt,
        resendAvailableAt,
        challengeTokenHash,
        REPORT_AMOUNT_PAISE,
        nowIso,
        nowIso
      );
    }

    // Best-effort CRM sync immediately before SMS & payment so incomplete orders are saved for consented follow-up
    void notifyLeadWebhook({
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

    try {
      const webOtpDomain = sanitizeWebOtpDomain(req);
      await sendRealOtpSms({
        phoneE164: input.phoneE164,
        phoneNational: input.phoneNational,
        otp,
        webOtpDomain
      });

      db.prepare(`UPDATE varshphal_orders SET status = 'otp_pending', updated_at = ? WHERE order_id = ?`).run(
        new Date().toISOString(),
        orderId
      );

      res.status(200).json({
        orderId,
        challengeToken,
        phoneE164: input.phoneE164,
        expiresAt: otpExpiresAt,
        resendAvailableAt
      });
    } catch (err) {
      if (err instanceof ServiceConfigError) {
        res.status(503).json({
          error: err.message,
          code: err.code,
          orderId,
          leadSaved: true
        });
        return;
      }
      const msg = err instanceof Error ? err.message : 'Unable to send verification SMS.';
      res.status(502).json({
        error: msg,
        orderId,
        leadSaved: true
      });
    }
  });

  // Step 2 Resend -> Enforce 30s server cooldown & send fresh 6-digit SMS OTP
  app.post('/api/varshphal/otp/resend', async (req: Request, res: Response) => {
    const b = (req.body || {}) as Record<string, unknown>;
    const orderId = typeof b.orderId === 'string' ? b.orderId.trim() : '';
    const challengeToken = typeof b.challengeToken === 'string' ? b.challengeToken.trim() : '';

    if (!orderId || !challengeToken) {
      res.status(400).json({ error: 'Missing order session for OTP resend.' });
      return;
    }

    const row = findOrderById(orderId);
    if (!row || !row.challenge_token_hash || !safeEqualHex(sha256Hex(challengeToken), row.challenge_token_hash)) {
      res.status(403).json({ error: 'Invalid or expired verification session.' });
      return;
    }
    if (row.status === 'paid') {
      res.status(400).json({ error: 'This order has already been paid.' });
      return;
    }

    const nowMs = Date.now();
    if (row.resend_available_at && nowMs < row.resend_available_at) {
      const waitSec = Math.ceil((row.resend_available_at - nowMs) / 1000);
      res.status(429).json({
        error: `Please wait ${waitSec} seconds before resending OTP.`,
        retryAfterSeconds: waitSec
      });
      return;
    }

    const clientIp = (req.ip || req.socket.remoteAddress || 'unknown').slice(0, 64);
    if (!checkRateLimit(phoneRateMap, row.phone_e164, RATE_MAX_SENDS_PER_PHONE) || !checkRateLimit(ipRateMap, clientIp, RATE_MAX_SENDS_PER_IP)) {
      res.status(429).json({ error: 'Too many OTP resend attempts. Please try again later.' });
      return;
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    const otpSalt = crypto.randomBytes(16).toString('hex');
    const otpHash = hashOtp(otp, otpSalt);
    const otpExpiresAt = nowMs + OTP_TTL_MS;
    const resendAvailableAt = nowMs + OTP_RESEND_COOLDOWN_MS;
    const newChallengeToken = crypto.randomBytes(32).toString('hex');

    db.prepare(`
      UPDATE varshphal_orders
      SET otp_hash = ?, otp_salt = ?, otp_expires_at = ?, otp_attempts = 0,
          resend_available_at = ?, challenge_token_hash = ?, status = 'otp_pending', updated_at = ?
      WHERE order_id = ?
    `).run(otpHash, otpSalt, otpExpiresAt, resendAvailableAt, sha256Hex(newChallengeToken), new Date(nowMs).toISOString(), orderId);

    try {
      const webOtpDomain = sanitizeWebOtpDomain(req);
      await sendRealOtpSms({
        phoneE164: row.phone_e164,
        phoneNational: row.phone_national,
        otp,
        webOtpDomain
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
      res.status(502).json({ error: err instanceof Error ? err.message : 'Unable to resend verification SMS.' });
    }
  });

  // Step 2 Verify -> Verify 6-digit OTP against salted server hash
  app.post('/api/varshphal/otp/verify', (req: Request, res: Response) => {
    const b = (req.body || {}) as Record<string, unknown>;
    const orderId = typeof b.orderId === 'string' ? b.orderId.trim() : '';
    const challengeToken = typeof b.challengeToken === 'string' ? b.challengeToken.trim() : '';
    const otp = typeof b.otp === 'string' ? b.otp.replace(/\D/g, '') : '';

    if (!orderId || !challengeToken || !/^\d{6}$/.test(otp)) {
      res.status(400).json({ error: 'Please enter the 6-digit verification OTP.' });
      return;
    }

    const row = findOrderById(orderId);
    if (!row || !row.challenge_token_hash || !safeEqualHex(sha256Hex(challengeToken), row.challenge_token_hash)) {
      res.status(403).json({ error: 'Verification session expired. Please request a new OTP.' });
      return;
    }

    if (!row.otp_hash || !row.otp_salt || !row.otp_expires_at || Date.now() > row.otp_expires_at) {
      res.status(400).json({ error: 'OTP has expired. Please tap Resend OTP to get a new code.' });
      return;
    }

    if (row.otp_attempts >= OTP_MAX_ATTEMPTS) {
      res.status(429).json({ error: 'Too many incorrect OTP attempts. Please request a new OTP.' });
      return;
    }

    const candidateHash = hashOtp(otp, row.otp_salt);
    if (!safeEqualHex(candidateHash, row.otp_hash)) {
      const nextAttempts = row.otp_attempts + 1;
      db.prepare('UPDATE varshphal_orders SET otp_attempts = ?, updated_at = ? WHERE order_id = ?').run(
        nextAttempts,
        new Date().toISOString(),
        orderId
      );
      const remaining = Math.max(0, OTP_MAX_ATTEMPTS - nextAttempts);
      res.status(400).json({
        error: remaining > 0 ? `Incorrect OTP. ${remaining} attempt${remaining === 1 ? '' : 's'} left.` : 'Incorrect OTP. Maximum attempts reached; please resend a new OTP.'
      });
      return;
    }

    const orderToken = crypto.randomBytes(32).toString('hex');
    const nowIso = new Date().toISOString();
    db.prepare(`
      UPDATE varshphal_orders
      SET otp_verified = 1, otp_verified_at = ?, status = 'otp_verified',
          otp_hash = NULL, otp_salt = NULL, challenge_token_hash = NULL,
          order_token_hash = ?, updated_at = ?
      WHERE order_id = ?
    `).run(nowIso, sha256Hex(orderToken), nowIso, orderId);

    res.status(200).json({
      verified: true,
      orderId,
      orderToken,
      productName: 'Varshphal Report 2027',
      amountInr: 499,
      customer: {
        fullName: row.full_name,
        email: row.email,
        phoneE164: row.phone_e164,
        birthDate: row.birth_date,
        birthTime: row.birth_time,
        birthPlace: row.birth_place,
        message: row.message
      }
    });
  });

  // Step 3 Create Real Razorpay Order (requires OTP-verified orderToken)
  app.post('/api/varshphal/payment/create-order', async (req: Request, res: Response) => {
    const b = (req.body || {}) as Record<string, unknown>;
    const orderId = typeof b.orderId === 'string' ? b.orderId.trim() : '';
    const orderToken = typeof b.orderToken === 'string' ? b.orderToken.trim() : '';

    if (!orderId || !orderToken) {
      res.status(400).json({ error: 'Missing verified order session.' });
      return;
    }

    const row = findOrderById(orderId);
    if (!row || !row.order_token_hash || !safeEqualHex(sha256Hex(orderToken), row.order_token_hash)) {
      res.status(403).json({ error: 'Unauthorized order payment session.' });
      return;
    }
    if (row.otp_verified !== 1) {
      res.status(403).json({ error: 'Mobile OTP verification must be completed before payment.' });
      return;
    }
    if (row.status === 'paid') {
      res.status(400).json({ error: 'This order is already paid.' });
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
            customerEmail: row.email,
            customerPhone: row.phone_e164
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

      const rzpOrder = (await rzpResp.json()) as { id: string; amount: number; currency: string };
      db.prepare(`
        UPDATE varshphal_orders
        SET razorpay_order_id = ?, status = 'payment_initiated', updated_at = ?
        WHERE order_id = ?
      `).run(rzpOrder.id, new Date().toISOString(), orderId);

      res.status(200).json({
        keyId,
        razorpayOrderId: rzpOrder.id,
        amount: REPORT_AMOUNT_PAISE,
        currency: 'INR',
        orderId,
        customer: {
          name: row.full_name,
          email: row.email,
          contact: row.phone_e164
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
  });

  // Step 3 Verify Real Razorpay Payment Signature + Server Capture Status -> issue Thank You receiptToken
  app.post('/api/varshphal/payment/verify', async (req: Request, res: Response) => {
    const b = (req.body || {}) as Record<string, unknown>;
    const orderId = typeof b.orderId === 'string' ? b.orderId.trim() : '';
    const orderToken = typeof b.orderToken === 'string' ? b.orderToken.trim() : '';
    const razorpayOrderId = typeof b.razorpay_order_id === 'string' ? b.razorpay_order_id.trim() : '';
    const razorpayPaymentId = typeof b.razorpay_payment_id === 'string' ? b.razorpay_payment_id.trim() : '';
    const razorpaySignature = typeof b.razorpay_signature === 'string' ? b.razorpay_signature.trim() : '';

    if (!orderId || !orderToken || !razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      res.status(400).json({ error: 'Missing required Razorpay payment verification parameters.' });
      return;
    }

    const row = findOrderById(orderId);
    if (!row || !row.order_token_hash || !safeEqualHex(sha256Hex(orderToken), row.order_token_hash)) {
      res.status(403).json({ error: 'Unauthorized order verification session.' });
      return;
    }
    if (row.otp_verified !== 1) {
      res.status(403).json({ error: 'OTP verification required before payment confirmation.' });
      return;
    }
    if (!row.razorpay_order_id || row.razorpay_order_id !== razorpayOrderId) {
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

      // Cross-verify payment status & amount directly with Razorpay API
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

      const paymentRecord = (await rzpPayResp.json()) as {
        id: string;
        order_id?: string;
        amount: number;
        currency: string;
        status: string;
      };

      if (
        paymentRecord.order_id !== razorpayOrderId ||
        paymentRecord.amount !== REPORT_AMOUNT_PAISE ||
        paymentRecord.currency !== 'INR' ||
        (paymentRecord.status !== 'captured' && paymentRecord.status !== 'authorized')
      ) {
        res.status(400).json({ error: 'Payment was not captured or amount did not match ₹499.' });
        return;
      }

      const receiptToken = crypto.randomBytes(32).toString('hex');
      const nowIso = new Date().toISOString();

      db.prepare(`
        UPDATE varshphal_orders
        SET status = 'paid', razorpay_payment_id = ?, razorpay_signature = ?,
            paid_at = ?, receipt_token_hash = ?, order_token_hash = NULL, updated_at = ?
        WHERE order_id = ?
      `).run(razorpayPaymentId, razorpaySignature, nowIso, sha256Hex(receiptToken), nowIso, orderId);

      void notifyLeadWebhook({
        orderId,
        fullName: row.full_name,
        email: row.email,
        phoneE164: row.phone_e164,
        birthDate: row.birth_date,
        birthTime: row.birth_time,
        birthPlace: row.birth_place,
        message: row.message,
        status: 'paid',
        consentAt: row.consent_at,
        sourcePage: row.source_page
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
  });

  // Optional Razorpay server webhook for payment.captured idempotency
  app.post('/api/varshphal/payment/webhook', (req: Request & { rawBody?: Buffer }, res: Response) => {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim();
    if (!webhookSecret) {
      res.status(503).json({ error: 'RAZORPAY_WEBHOOK_SECRET not configured.' });
      return;
    }

    const signature = req.get('x-razorpay-signature') || '';
    const rawBody = req.rawBody ? req.rawBody.toString('utf8') : JSON.stringify(req.body || {});
    const expected = crypto.createHmac('sha256', webhookSecret).update(rawBody).digest('hex');

    if (!safeEqualHex(expected, signature)) {
      res.status(400).json({ error: 'Invalid webhook signature.' });
      return;
    }

    const event = (req.body || {}) as {
      event?: string;
      payload?: { payment?: { entity?: { id?: string; order_id?: string; amount?: number; currency?: string } } };
    };

    if (event.event === 'payment.captured') {
      const entity = event.payload?.payment?.entity;
      if (entity?.order_id && entity?.id && entity.amount === REPORT_AMOUNT_PAISE && entity.currency === 'INR') {
        const nowIso = new Date().toISOString();
        db.prepare(`
          UPDATE varshphal_orders
          SET status = 'paid', razorpay_payment_id = COALESCE(razorpay_payment_id, ?),
              paid_at = COALESCE(paid_at, ?), updated_at = ?
          WHERE razorpay_order_id = ? AND status != 'paid'
        `).run(entity.id, nowIso, nowIso, entity.order_id);
      }
    }

    res.status(200).json({ received: true });
  });

  // Step 4 Fetch verified paid order confirmation for Thank You page (token-gated)
  app.get('/api/varshphal/orders/:orderId', (req: Request, res: Response) => {
    const orderId = (req.params.orderId || '').trim();
    const bearer = (req.get('authorization') || '').replace(/^Bearer\s+/i, '').trim();
    const token = bearer || (typeof req.query.token === 'string' ? req.query.token.trim() : '');

    if (!orderId || !token) {
      res.status(401).json({ error: 'Order confirmation token is required.' });
      return;
    }

    const row = findOrderById(orderId);
    if (!row || !row.receipt_token_hash || !safeEqualHex(sha256Hex(token), row.receipt_token_hash)) {
      res.status(403).json({ error: 'Unable to verify order receipt access.' });
      return;
    }
    if (row.status !== 'paid') {
      res.status(402).json({ error: 'Payment for this order is not completed yet.' });
      return;
    }

    res.status(200).json({
      orderId: row.order_id,
      productName: 'Varshphal Report 2027',
      amountInr: Math.round(row.amount_paise / 100),
      currency: row.currency,
      status: row.status,
      razorpayPaymentId: row.razorpay_payment_id,
      paidAt: row.paid_at,
      customer: {
        fullName: row.full_name,
        email: row.email,
        phoneE164: row.phone_e164,
        birthDate: row.birth_date,
        birthTime: row.birth_time,
        birthPlace: row.birth_place,
        message: row.message
      }
    });
  });

  // Protected follow-up endpoint for incomplete leads (requires ADMIN_FOLLOWUP_TOKEN)
  app.get('/api/varshphal/leads/incomplete', (req: Request, res: Response) => {
    const adminToken = process.env.ADMIN_FOLLOWUP_TOKEN?.trim() || '';
    if (!adminToken) {
      res.status(503).json({ error: 'ADMIN_FOLLOWUP_TOKEN is not configured.' });
      return;
    }
    const provided = (req.get('authorization') || '').replace(/^Bearer\s+/i, '').trim();
    if (!safeEqualUtf8(provided, adminToken)) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const rows = db
      .prepare(`
        SELECT order_id, full_name, email, phone_e164, birth_date, birth_time, birth_place,
               message, consent_at, status, otp_verified, created_at, updated_at
        FROM varshphal_orders
        WHERE status != 'paid' AND consent_accepted = 1
        ORDER BY updated_at DESC
        LIMIT 200
      `)
      .all();

    res.status(200).json({ leads: rows });
  });
}
