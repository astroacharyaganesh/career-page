import React, { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RefreshCw,
  ShieldCheck,
  User
} from 'lucide-react';
import { useAppRouter } from '../RouterContext';

interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, cb: (resp: { error?: { description?: string } }) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

interface CredentialWithOtp extends Credential {
  code?: string;
}

export interface VarshphalOrderFormProps {
  sourcePage?: string;
  variant?: 'card' | 'modal';
  inputFocusRef?: React.RefObject<HTMLInputElement | null>;
  onOrderConfirmed?: (orderId: string, receiptToken: string) => void;
}

type FormStep = 'details' | 'otp' | 'payment';

let razorpayScriptPromise: Promise<void> | null = null;

function loadRazorpayCheckoutScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.reject(new Error('Browser required'));
  if (window.Razorpay) return Promise.resolve();
  if (razorpayScriptPromise) return razorpayScriptPromise;

  razorpayScriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('Failed to load Razorpay Checkout')));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      razorpayScriptPromise = null;
      reject(new Error('Unable to load payment gateway script. Please check your internet connection.'));
    };
    document.body.appendChild(script);
  });

  return razorpayScriptPromise;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const VarshphalOrderForm: React.FC<VarshphalOrderFormProps> = ({
  sourcePage = '/services/main-door-vastu/',
  variant = 'card',
  inputFocusRef,
  onOrderConfirmed
}) => {
  const { navigate } = useAppRouter();
  const idPrefix = useId();

  const [step, setStep] = useState<FormStep>('details');

  // Step 1 fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNational, setPhoneNational] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [message, setMessage] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(true);

  // Server session tokens
  const [orderId, setOrderId] = useState('');
  const [challengeToken, setChallengeToken] = useState('');
  const [orderToken, setOrderToken] = useState('');

  // Step 2 OTP state
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [resendSeconds, setResendSeconds] = useState(30);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [isInitiatingPayment, setIsInitiatingPayment] = useState(false);
  const [statusNotice, setStatusNotice] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const internalNameRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const activeNameRef = inputFocusRef || internalNameRef;

  const todayIso = getTodayIsoDate();

  // Resend 30-second countdown timer
  useEffect(() => {
    if (step !== 'otp' || resendSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setResendSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [step, resendSeconds]);

  // WebOTP API listener when on Step 2 (auto-reads SMS formatted with @domain #otp)
  useEffect(() => {
    if (step !== 'otp' || typeof window === 'undefined') return;
    if (!('OTPCredential' in window) || !navigator.credentials?.get) return;

    const ac = new AbortController();

    navigator.credentials
      .get({
        // @ts-expect-error WebOTP API option supported on Chromium mobile browsers
        otp: { transport: ['sms'] },
        signal: ac.signal
      })
      .then((cred) => {
        const otpCred = cred as CredentialWithOtp | null;
        const code = (otpCred?.code || '').replace(/\D/g, '').slice(0, 6);
        if (code.length === 6) {
          const split = code.split('');
          setOtpDigits(split);
          void verifyOtpCode(code);
        }
      })
      .catch(() => {
        // Ignore abort or unsupported WebOTP silent rejection
      });

    return () => ac.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, orderId, challengeToken]);

  const validateDetails = (): string | null => {
    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phoneNational.replace(/\D/g, '');
    const cleanPlace = birthPlace.trim();

    if (cleanName.length < 2 || cleanName.length > 100) {
      return 'Please enter your full name (minimum 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      return 'Please enter a valid email address.';
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      return 'Please enter a valid 10-digit Indian mobile number after +91.';
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate) || birthDate > todayIso || birthDate < '1900-01-01') {
      return 'Please select a valid date of birth.';
    }
    if (!/^\d{2}:\d{2}$/.test(birthTime)) {
      return 'Please select your time of birth.';
    }
    if (cleanPlace.length < 2) {
      return 'Please enter your place of birth (city / state).';
    }
    if (!consentAccepted) {
      return 'Please tick the consent box to save your details and receive OTP updates.';
    }
    return null;
  };

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setStatusNotice('');

    const validationError = validateDetails();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setIsSendingOtp(true);
    try {
      const resp = await fetch('/api/varshphal/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          existingOrderId: orderId || undefined,
          challengeToken: challengeToken || undefined,
          fullName: fullName.trim(),
          email: email.trim(),
          phoneNational: phoneNational.replace(/\D/g, ''),
          birthDate,
          birthTime,
          birthPlace: birthPlace.trim(),
          message: message.trim(),
          consentAccepted,
          sourcePage
        })
      });

      const data = (await resp.json().catch(() => ({}))) as {
        orderId?: string;
        challengeToken?: string;
        resendAvailableAt?: number;
        error?: string;
      };

      if (!resp.ok || !data.orderId || !data.challengeToken) {
        if (data.orderId) setOrderId(data.orderId);
        setErrorMsg(data.error || 'Unable to send OTP to your mobile number. Please try again.');
        return;
      }

      setOrderId(data.orderId);
      setChallengeToken(data.challengeToken);
      setOtpDigits(['', '', '', '', '', '']);
      setResendSeconds(30);
      setStatusNotice(`6-digit OTP sent via SMS to +91 ${phoneNational.replace(/\D/g, '')}.`);
      setStep('otp');

      window.setTimeout(() => {
        otpRefs.current[0]?.focus();
      }, 60);
    } catch {
      setErrorMsg('Network error while connecting to verification service. Please try again.');
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendSeconds > 0 || isSendingOtp) return;
    setErrorMsg('');
    setStatusNotice('');
    setIsSendingOtp(true);

    try {
      const resp = await fetch('/api/varshphal/otp/resend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, challengeToken })
      });
      const data = (await resp.json().catch(() => ({}))) as {
        challengeToken?: string;
        retryAfterSeconds?: number;
        error?: string;
      };

      if (!resp.ok || !data.challengeToken) {
        if (typeof data.retryAfterSeconds === 'number' && data.retryAfterSeconds > 0) {
          setResendSeconds(data.retryAfterSeconds);
        }
        setErrorMsg(data.error || 'Unable to resend OTP right now.');
        return;
      }

      setChallengeToken(data.challengeToken);
      setOtpDigits(['', '', '', '', '', '']);
      setResendSeconds(30);
      setStatusNotice(`A new 6-digit OTP has been sent to +91 ${phoneNational.replace(/\D/g, '')}.`);
      otpRefs.current[0]?.focus();
    } catch {
      setErrorMsg('Network error while resending OTP.');
    } finally {
      setIsSendingOtp(false);
    }
  };

  const verifyOtpCode = async (otpValue: string) => {
    const cleanOtp = otpValue.replace(/\D/g, '');
    if (cleanOtp.length !== 6) {
      setErrorMsg('Please enter all 6 digits of your SMS OTP.');
      return;
    }

    setErrorMsg('');
    setIsVerifyingOtp(true);
    try {
      const resp = await fetch('/api/varshphal/otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          challengeToken,
          otp: cleanOtp
        })
      });

      const data = (await resp.json().catch(() => ({}))) as {
        verified?: boolean;
        orderId?: string;
        orderToken?: string;
        error?: string;
      };

      if (!resp.ok || !data.verified || !data.orderToken) {
        setErrorMsg(data.error || 'OTP verification failed. Please check the code and retry.');
        return;
      }

      setOrderToken(data.orderToken);
      setStatusNotice('');
      setStep('payment');
    } catch {
      setErrorMsg('Network error while verifying OTP. Please try again.');
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void verifyOtpCode(otpDigits.join(''));
  };

  const handleOtpChange = (index: number, rawValue: string) => {
    const digitsOnly = rawValue.replace(/\D/g, '');
    if (!digitsOnly) {
      setOtpDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    // Handles iOS / Android one-time-code SMS autofill or multi-digit paste inside box
    if (digitsOnly.length > 1) {
      const incoming = digitsOnly.slice(0, 6).split('');
      setOtpDigits((prev) => {
        const next = [...prev];
        for (let i = 0; i < 6; i += 1) {
          next[i] = incoming[i] || '';
        }
        return next;
      });
      const targetFocus = Math.min(incoming.length, 5);
      otpRefs.current[targetFocus]?.focus();
      return;
    }

    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = digitsOnly;
      return next;
    });
    if (index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      otpRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      e.preventDefault();
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const chars = pasted.split('');
    setOtpDigits([
      chars[0] || '',
      chars[1] || '',
      chars[2] || '',
      chars[3] || '',
      chars[4] || '',
      chars[5] || ''
    ]);
    const focusIdx = Math.min(chars.length, 5);
    otpRefs.current[focusIdx]?.focus();
  };

  const handleChangeMobileNumber = () => {
    setErrorMsg('');
    setStatusNotice('');
    setOtpDigits(['', '', '', '', '', '']);
    setStep('details');
    window.setTimeout(() => {
      phoneInputRef.current?.focus();
    }, 60);
  };

  const handlePayNow = async () => {
    if (isInitiatingPayment) return;
    setErrorMsg('');
    setIsInitiatingPayment(true);

    try {
      const createResp = await fetch('/api/varshphal/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, orderToken })
      });

      const orderData = (await createResp.json().catch(() => ({}))) as {
        keyId?: string;
        razorpayOrderId?: string;
        paymentToken?: string;
        amount?: number;
        currency?: string;
        customer?: { name?: string; email?: string; contact?: string };
        error?: string;
      };

      if (!createResp.ok || !orderData.keyId || !orderData.razorpayOrderId) {
        setErrorMsg(orderData.error || 'Unable to start payment checkout. Please try again.');
        setIsInitiatingPayment(false);
        return;
      }

      await loadRazorpayCheckoutScript();
      if (!window.Razorpay) {
        setErrorMsg('Payment gateway failed to initialize. Please refresh and try again.');
        setIsInitiatingPayment(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount || 49900,
        currency: orderData.currency || 'INR',
        name: 'Acharya Ganesh',
        description: 'Varshphal Report 2027',
        order_id: orderData.razorpayOrderId,
        prefill: {
          name: orderData.customer?.name || fullName.trim(),
          email: orderData.customer?.email || email.trim(),
          contact: orderData.customer?.contact || `+91${phoneNational.replace(/\D/g, '')}`
        },
        theme: {
          color: '#7A141D'
        },
        modal: {
          ondismiss: () => {
            setIsInitiatingPayment(false);
            setErrorMsg('Payment was cancelled before completion. You can retry whenever ready.');
          }
        },
        handler: async (paymentResp: RazorpaySuccessResponse) => {
          try {
            const verifyResp = await fetch('/api/varshphal/payment/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                orderId,
                orderToken: orderData.paymentToken || orderToken,
                razorpay_order_id: paymentResp.razorpay_order_id,
                razorpay_payment_id: paymentResp.razorpay_payment_id,
                razorpay_signature: paymentResp.razorpay_signature
              })
            });

            const verifyData = (await verifyResp.json().catch(() => ({}))) as {
              verified?: boolean;
              orderId?: string;
              receiptToken?: string;
              error?: string;
            };

            if (!verifyResp.ok || !verifyData.verified || !verifyData.receiptToken) {
              setErrorMsg(
                verifyData.error ||
                  'Payment signature verification failed. Contact support with your payment ID if amount was debited.'
              );
              setIsInitiatingPayment(false);
              return;
            }

            setIsInitiatingPayment(false);
            if (onOrderConfirmed) {
              onOrderConfirmed(verifyData.orderId || orderId, verifyData.receiptToken);
            }
            navigate(
              `/thank-you/?orderId=${encodeURIComponent(verifyData.orderId || orderId)}&token=${encodeURIComponent(
                verifyData.receiptToken
              )}`
            );
          } catch {
            setErrorMsg('Network error verifying payment. Please contact Acharya Ganesh support.');
            setIsInitiatingPayment(false);
          }
        }
      });

      rzp.on('payment.failed', (failResp) => {
        setIsInitiatingPayment(false);
        setErrorMsg(
          failResp?.error?.description || 'Payment failed or was declined. Please try another method.'
        );
      });

      rzp.open();
    } catch (err) {
      setIsInitiatingPayment(false);
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to start payment checkout right now.'
      );
    }
  };

  const formattedBirthDate = birthDate
    ? new Date(`${birthDate}T00:00:00`).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    : '';

  const stepNumber = step === 'details' ? 1 : step === 'otp' ? 2 : 3;

  return (
    <div
      id={variant === 'card' ? 'varshphal-booking-form' : undefined}
      className="relative rounded-2xl border border-[#D8B272] bg-[#FFFDF8] p-5 sm:p-6 shadow-[0_18px_40px_-16px_rgba(88,42,14,0.22)] text-[#2A1409]"
    >
      {/* Top Center Lotus Crest */}
      {variant === 'card' && (
        <div
          aria-hidden="true"
          className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FBF4E4] px-2 text-[#D08A2E]"
        >
          <svg viewBox="0 0 36 20" className="w-7 h-4 fill-current">
            <path d="M18 1C20 6 22 10 22 14C19.5 14 18 14 18 14C18 14 16.5 14 14 14C14 10 16 6 18 1Z" />
            <path d="M11 6C14 8 15.5 11.5 15.5 15C13 15 10.5 13.5 9.5 11C8.8 9.2 9.5 7 11 6Z" opacity="0.85" />
            <path d="M25 6C22 8 20.5 11.5 20.5 15C23 15 25.5 13.5 26.5 11C27.2 9.2 26.5 7 25 6Z" opacity="0.85" />
          </svg>
        </div>
      )}

      {/* Header & Compact Progress Indicator */}
      <div className="space-y-2.5 mb-4">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-serif-display text-lg sm:text-xl font-bold text-[#3D0C0F] leading-snug">
            Get Your Personalised Varshphal Report 2027
          </h2>
          <span className="text-xs sm:text-sm font-bold text-[#7A141D] tabular-nums shrink-0 pt-0.5">
            ₹499
          </span>
        </div>

        {/* Clean 3-Step Hairline Bar */}
        <div className="grid grid-cols-3 gap-2 text-[11px] font-semibold">
          {[
            { num: 1, label: '1. Details' },
            { num: 2, label: '2. OTP Verify' },
            { num: 3, label: '3. Payment' }
          ].map((item) => {
            const active = stepNumber === item.num;
            const completed = stepNumber > item.num;
            return (
              <div key={item.num} className="space-y-1">
                <div
                  className={`h-1 rounded-full transition-colors ${
                    completed
                      ? 'bg-[#2E7D32]'
                      : active
                      ? 'bg-gradient-to-r from-[#5C0E14] to-[#B66B20]'
                      : 'bg-[#E7D8C3]'
                  }`}
                />
                <span
                  className={`block text-center whitespace-nowrap ${
                    completed
                      ? 'text-[#2E7D32]'
                      : active
                      ? 'text-[#5C0E14] font-bold'
                      : 'text-[#8B7663]'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* STEP 1: CUSTOMER DETAILS */}
      {step === 'details' && (
        <form onSubmit={handleRequestOtp} className="space-y-3" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${idPrefix}-full-name`}
                className="block text-[11px] font-bold text-[#3D0C0F] mb-1"
              >
                Full Name <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <User className="w-3.5 h-3.5 text-[#8E6F52] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={activeNameRef}
                  id={`${idPrefix}-full-name`}
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full rounded-lg border border-[#E3D3BF] bg-[#F4ECE2] pl-8 pr-3 py-2 text-xs sm:text-sm text-[#2A1409] placeholder:text-[#9A8A7B] focus:border-[#7A141D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7A141D]/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-email`}
                className="block text-[11px] font-bold text-[#3D0C0F] mb-1"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Mail className="w-3.5 h-3.5 text-[#8E6F52] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id={`${idPrefix}-email`}
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-[#E3D3BF] bg-[#F4ECE2] pl-8 pr-3 py-2 text-xs sm:text-sm text-[#2A1409] placeholder:text-[#9A8A7B] focus:border-[#7A141D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7A141D]/15"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${idPrefix}-phone`}
                className="block text-[11px] font-bold text-[#3D0C0F] mb-1"
              >
                Phone Number (+91) <span className="text-red-600">*</span>
              </label>
              <div className="flex items-stretch rounded-lg border border-[#E3D3BF] bg-[#F4ECE2] focus-within:border-[#7A141D] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#7A141D]/15 overflow-hidden">
                <span className="inline-flex items-center gap-1 px-2.5 bg-[#EADBC7] border-r border-[#DEC9AE] text-xs font-bold text-[#3D0C0F] shrink-0 select-none">
                  <Phone className="w-3 h-3 text-[#7A141D]" aria-hidden="true" />
                  <span>+91</span>
                </span>
                <input
                  ref={phoneInputRef}
                  id={`${idPrefix}-phone`}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  required
                  value={phoneNational}
                  onChange={(e) => setPhoneNational(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="9876543210"
                  className="w-full bg-transparent px-3 py-2 text-xs sm:text-sm text-[#2A1409] placeholder:text-[#9A8A7B] focus:outline-none tabular-nums"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-birth-place`}
                className="block text-[11px] font-bold text-[#3D0C0F] mb-1"
              >
                Place of Birth <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <MapPin className="w-3.5 h-3.5 text-[#8E6F52] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id={`${idPrefix}-birth-place`}
                  type="text"
                  required
                  value={birthPlace}
                  onChange={(e) => setBirthPlace(e.target.value)}
                  placeholder="City, State"
                  className="w-full rounded-lg border border-[#E3D3BF] bg-[#F4ECE2] pl-8 pr-3 py-2 text-xs sm:text-sm text-[#2A1409] placeholder:text-[#9A8A7B] focus:border-[#7A141D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7A141D]/15"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${idPrefix}-dob`}
                className="block text-[11px] font-bold text-[#3D0C0F] mb-1"
              >
                Date of Birth <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Calendar className="w-3.5 h-3.5 text-[#8E6F52] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id={`${idPrefix}-dob`}
                  type="date"
                  required
                  min="1900-01-01"
                  max={todayIso}
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full rounded-lg border border-[#E3D3BF] bg-[#F4ECE2] pl-8 pr-2.5 py-2 text-xs sm:text-sm text-[#2A1409] focus:border-[#7A141D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7A141D]/15 tabular-nums"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-tob`}
                className="block text-[11px] font-bold text-[#3D0C0F] mb-1"
              >
                Time of Birth <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Clock className="w-3.5 h-3.5 text-[#8E6F52] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id={`${idPrefix}-tob`}
                  type="time"
                  required
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  className="w-full rounded-lg border border-[#E3D3BF] bg-[#F4ECE2] pl-8 pr-2.5 py-2 text-xs sm:text-sm text-[#2A1409] focus:border-[#7A141D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7A141D]/15 tabular-nums"
                />
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-message`}
              className="block text-[11px] font-bold text-[#3D0C0F] mb-1"
            >
              Message <span className="text-[#8E6F52] font-normal">(Optional)</span>
            </label>
            <div className="relative">
              <MessageSquare className="w-3.5 h-3.5 text-[#8E6F52] absolute left-3 top-2.5 pointer-events-none" />
              <textarea
                id={`${idPrefix}-message`}
                rows={2}
                maxLength={500}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Any specific question or note for Acharya Ganesh..."
                className="w-full rounded-lg border border-[#E3D3BF] bg-[#F4ECE2] pl-8 pr-3 py-2 text-xs sm:text-sm text-[#2A1409] placeholder:text-[#9A8A7B] focus:border-[#7A141D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7A141D]/15 resize-none"
              />
            </div>
          </div>

          <label className="flex items-start gap-2 text-[11px] text-[#5B4532] leading-snug cursor-pointer select-none">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 h-3.5 w-3.5 rounded border-[#CFA053] text-[#7A141D] focus:ring-[#7A141D]"
            />
            <span>
              I agree to securely save my details for Varshphal Report 2027 preparation and receive
              SMS verification &amp; order assistance updates.
            </span>
          </label>

          {errorMsg && (
            <p
              role="alert"
              className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
            >
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={isSendingOtp}
            className="w-full min-h-[44px] rounded-full border border-[#580D13] bg-gradient-to-r from-[#5C0E14] via-[#7A141D] to-[#5C0E14] hover:brightness-110 active:scale-[0.99] disabled:opacity-75 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            {isSendingOtp ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Sending OTP...</span>
              </>
            ) : (
              <>
                <span>Get OTP</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}

      {/* STEP 2: OTP VERIFICATION */}
      {step === 'otp' && (
        <form onSubmit={handleOtpSubmit} className="space-y-4" noValidate>
          <div className="rounded-xl border border-[#DFC08B] bg-[#FAF0DC]/80 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div>
              <span className="text-[#5B4532] block">Enter the 6-digit SMS OTP sent to</span>
              <strong className="text-sm text-[#3D0C0F] tabular-nums">
                +91 {phoneNational.replace(/\D/g, '')}
              </strong>
            </div>
            <button
              type="button"
              onClick={handleChangeMobileNumber}
              className="text-xs font-bold text-[#7A141D] underline underline-offset-2 hover:text-[#520C12] cursor-pointer"
            >
              Change Mobile Number
            </button>
          </div>

          {statusNotice && (
            <p className="text-xs font-medium text-[#2E5D2B] bg-[#EDF8ED] border border-[#BBDDB8] rounded-lg px-3 py-2">
              {statusNotice}
            </p>
          )}

          {/* 6 OTP Input Boxes with WebOTP + one-time-code autocomplete + Paste */}
          <div>
            <label
              htmlFor={`${idPrefix}-otp-0`}
              className="block text-[11px] font-bold text-[#3D0C0F] mb-2"
            >
              6-Digit Verification OTP
            </label>
            <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
              {otpDigits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    otpRefs.current[idx] = el;
                  }}
                  id={`${idPrefix}-otp-${idx}`}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                  maxLength={idx === 0 ? 6 : 1}
                  aria-label={`OTP digit ${idx + 1}`}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  onPaste={handleOtpPaste}
                  className="w-full min-h-[46px] sm:min-h-[50px] text-center text-lg sm:text-xl font-bold tabular-nums rounded-xl border border-[#D8B476] bg-[#F4ECE2] text-[#3D0C0F] focus:border-[#7A141D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7A141D]/20"
                />
              ))}
            </div>
            <p className="text-[11px] text-[#6B5440] mt-2">
              Waiting for SMS auto-fill on supported devices, or type / paste your 6-digit code.
            </p>
          </div>

          <div className="flex items-center justify-between text-xs pt-0.5">
            {resendSeconds > 0 ? (
              <span className="text-[#6B5440] tabular-nums">
                Resend OTP in <strong className="text-[#3D0C0F]">{resendSeconds}s</strong>
              </span>
            ) : (
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={isSendingOtp}
                className="inline-flex items-center gap-1.5 font-bold text-[#7A141D] hover:underline cursor-pointer disabled:opacity-60"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSendingOtp ? 'animate-spin' : ''}`} />
                <span>Resend OTP</span>
              </button>
            )}
            <span className="text-[11px] text-[#7D6652]">Order #{orderId}</span>
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
            >
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={isVerifyingOtp || otpDigits.join('').length !== 6}
            className="w-full min-h-[44px] rounded-full border border-[#580D13] bg-gradient-to-r from-[#5C0E14] via-[#7A141D] to-[#5C0E14] hover:brightness-110 active:scale-[0.99] disabled:opacity-70 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            {isVerifyingOtp ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verifying OTP...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-[#FCE29E]" />
                <span>Verify OTP</span>
              </>
            )}
          </button>
        </form>
      )}

      {/* STEP 3: PAYMENT */}
      {step === 'payment' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#DFC08B] bg-[#FAF0DC]/85 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#DFC08B]">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A141D]">
                  Verified Order Summary
                </p>
                <h3 className="font-serif-display text-base sm:text-lg font-bold text-[#3D0C0F]">
                  Varshphal Report 2027
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1E6B2C]">
                <CheckCircle2 className="w-4 h-4" />
                <span>OTP Verified</span>
              </span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
              <div>
                <dt className="text-[#7A5E43]">Full Name</dt>
                <dd className="font-semibold text-[#2A1409]">{fullName.trim()}</dd>
              </div>
              <div>
                <dt className="text-[#7A5E43]">Mobile Number</dt>
                <dd className="font-semibold text-[#2A1409] tabular-nums">
                  +91 {phoneNational.replace(/\D/g, '')}
                </dd>
              </div>
              <div>
                <dt className="text-[#7A5E43]">Email Address</dt>
                <dd className="font-semibold text-[#2A1409] truncate">{email.trim()}</dd>
              </div>
              <div>
                <dt className="text-[#7A5E43]">Birth Details</dt>
                <dd className="font-semibold text-[#2A1409] tabular-nums">
                  {formattedBirthDate} · {birthTime}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[#7A5E43]">Place of Birth</dt>
                <dd className="font-semibold text-[#2A1409]">{birthPlace.trim()}</dd>
              </div>
              {message.trim() && (
                <div className="sm:col-span-2">
                  <dt className="text-[#7A5E43]">Message</dt>
                  <dd className="font-medium text-[#4A3525]">{message.trim()}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="rounded-xl border border-[#D8B272] bg-[#FFF8EB] px-4 py-3 flex items-center justify-between">
            <span className="text-xs sm:text-sm font-bold text-[#3D0C0F]">Total Payable:</span>
            <span className="font-serif-display text-2xl font-bold text-[#7A141D] tabular-nums">
              ₹499
            </span>
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
            >
              {errorMsg}
            </p>
          )}

          <button
            type="button"
            disabled={isInitiatingPayment}
            onClick={handlePayNow}
            className="w-full min-h-[46px] rounded-full border border-[#580D13] bg-gradient-to-r from-[#5C0E14] via-[#7A141D] to-[#5C0E14] hover:brightness-110 active:scale-[0.99] disabled:opacity-75 px-5 py-3 text-sm font-bold text-white shadow-md transition inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            {isInitiatingPayment ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Opening Secure Payment...</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4 text-[#FCE29E]" />
                <span>Pay ₹499 &amp; Get Your Report</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <p className="text-center text-[11px] text-[#7D6652]">
            Secured via Razorpay · Order Reference {orderId}
          </p>
        </div>
      )}
    </div>
  );
};
