import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck
} from 'lucide-react';
import { useAppRouter } from '../RouterContext';
import { AppLink } from '../AppLink';
import { generateVarshphalReport } from '../../data/varshphalEngine';
import { generateVarshphalPdfBlob } from '../../data/varshphalPdfGenerator';

interface VerifiedOrderDetails {
  orderId: string;
  productName: string;
  amountInr: number;
  currency: string;
  status: string;
  razorpayPaymentId: string | null;
  paidAt: string | null;
  customer: {
    fullName: string;
    email: string;
    phoneE164: string;
    birthDate: string;
    birthTime: string;
    birthPlace: string;
    message: string;
  };
}

export const ThankYouPage: React.FC = () => {
  const { navigate } = useAppRouter();
  const [order, setOrder] = useState<VerifiedOrderDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('orderId')?.trim() || '';
    const token = params.get('token')?.trim() || '';

    if (!orderId || !token) {
      setIsLoading(false);
      setErrorMsg('No confirmed order details found. Please complete booking & payment first.');
      return;
    }

    let cancelled = false;
    fetch(`/api/varshphal/orders/${encodeURIComponent(orderId)}?token=${encodeURIComponent(token)}`)
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as VerifiedOrderDetails & { error?: string };
        if (!res.ok) {
          throw new Error(data.error || 'Unable to verify order confirmation.');
        }
        if (!cancelled) {
          setOrder(data);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : 'Unable to verify order confirmation.');
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleDownloadPdf = async () => {
    if (!order || isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    try {
      const reportData = generateVarshphalReport({
        fullName: order.customer.fullName,
        email: order.customer.email,
        phone: order.customer.phoneE164,
        birthDate: order.customer.birthDate,
        birthTime: order.customer.birthTime,
        birthPlace: order.customer.birthPlace,
        language: 'en'
      });
      const blob = await generateVarshphalPdfBlob(reportData);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const slug = order.customer.fullName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      a.download = `${slug || 'varshphal'}-varshphal-2027.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  return (
    <main className="flex-1 bg-gradient-to-b from-[#FBF4E4] via-[#FAF3E6] to-[#F3E6CE] text-[#2A1409] py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="rounded-2xl border border-[#D8B272] bg-[#FFFDF8] p-10 text-center space-y-3 shadow-md">
            <Loader2 className="w-8 h-8 animate-spin text-[#7A141D] mx-auto" />
            <p className="text-sm font-semibold text-[#5B4532]">
              Confirming your Varshphal Report 2027 order...
            </p>
          </div>
        ) : errorMsg || !order ? (
          <div className="rounded-2xl border border-[#D8B272] bg-[#FFFDF8] p-8 text-center space-y-4 shadow-md">
            <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#3D0C0F]">
              Order Confirmation Unavailable
            </h1>
            <p className="text-sm text-[#5B4532] max-w-md mx-auto">
              {errorMsg || 'We could not find a verified paid order for this link.'}
            </p>
            <AppLink
              href="/services/main-door-vastu/"
              className="inline-flex items-center gap-2 rounded-full border border-[#580D13] bg-gradient-to-r from-[#5C0E14] via-[#7A141D] to-[#5C0E14] px-6 py-2.5 text-sm font-bold text-white shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Go to Booking Form</span>
            </AppLink>
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-[#D4A24C] bg-[#FFFDF8] overflow-hidden shadow-[0_20px_48px_-16px_rgba(88,13,19,0.28)]">
            {/* Royal Maroon Header */}
            <div className="bg-gradient-to-r from-[#4E0B10] via-[#75131B] to-[#4E0B10] px-6 py-8 sm:px-8 text-center text-white border-b border-[#D4A24C]/70 space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#2B0609]/80 border-2 border-[#FAD26A] flex items-center justify-center mx-auto text-[#FAD26A] shadow-lg">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FAD26A]">
                Payment Verified &amp; Order Confirmed
              </p>
              <h1 className="font-serif-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                Thank You, {order.customer.fullName}!
              </h1>
              <p className="text-xs sm:text-sm text-[#F7EAD2] max-w-lg mx-auto">
                Your order for <strong>{order.productName}</strong> has been confirmed. Below are
                your complete order details and report delivery information.
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Order Summary Grid */}
              <div className="rounded-xl border border-[#DFC08B] bg-[#FAF0DC]/80 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DFC08B]">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A5E43] block">
                      Order Reference
                    </span>
                    <span className="font-serif-display text-lg font-bold text-[#3D0C0F] tabular-nums">
                      {order.orderId}
                    </span>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A5E43] block">
                      Amount Paid
                    </span>
                    <span className="font-serif-display text-xl font-bold text-[#1E6B2C] tabular-nums">
                      ₹{order.amountInr} ({order.currency})
                    </span>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-[#7A141D] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-[11px] text-[#7A5E43]">Delivery Email</dt>
                      <dd className="font-semibold text-[#2A1409]">{order.customer.email}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#7A141D] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-[11px] text-[#7A5E43]">Verified Mobile</dt>
                      <dd className="font-semibold text-[#2A1409] tabular-nums">
                        {order.customer.phoneE164}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-4 h-4 text-[#7A141D] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-[11px] text-[#7A5E43]">Date &amp; Time of Birth</dt>
                      <dd className="font-semibold text-[#2A1409] tabular-nums">
                        {order.customer.birthDate} · {order.customer.birthTime}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#7A141D] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-[11px] text-[#7A5E43]">Place of Birth</dt>
                      <dd className="font-semibold text-[#2A1409]">{order.customer.birthPlace}</dd>
                    </div>
                  </div>
                  {order.razorpayPaymentId && (
                    <div className="flex items-start gap-2.5 sm:col-span-2">
                      <ShieldCheck className="w-4 h-4 text-[#1E6B2C] mt-0.5 shrink-0" />
                      <div>
                        <dt className="text-[11px] text-[#7A5E43]">Payment Transaction ID</dt>
                        <dd className="font-semibold text-[#2A1409] tabular-nums">
                          {order.razorpayPaymentId}
                        </dd>
                      </div>
                    </div>
                  )}
                </dl>
              </div>

              {/* Report Delivery Information */}
              <div className="rounded-xl border border-[#E3D3BF] bg-[#FFF8EB] p-5 space-y-3">
                <h2 className="font-serif-display text-lg font-bold text-[#3D0C0F] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#7A141D]" />
                  <span>Report Delivery Information</span>
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-[#4A3525] leading-relaxed">
                  <li>
                    • Your personalised <strong>Varshphal Report 2027</strong> (35-page Vedic D1/D9
                    Kundli, annual predictions, timing map &amp; monthly transits) is ready for
                    immediate download below.
                  </li>
                  <li>
                    • A confirmation copy and follow-up support details are also queued for your
                    registered email (<strong>{order.customer.email}</strong>) and WhatsApp number (
                    <strong>{order.customer.phoneE164}</strong>).
                  </li>
                </ul>
              </div>

              {/* Primary Download + Navigation Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isDownloadingPdf}
                  className="w-full sm:w-auto px-6 py-3 rounded-full border border-[#580D13] bg-gradient-to-r from-[#5C0E14] via-[#7A141D] to-[#5C0E14] hover:brightness-110 disabled:opacity-75 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md transition cursor-pointer whitespace-nowrap"
                >
                  {isDownloadingPdf ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Preparing PDF...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 text-[#FAD26A]" />
                      <span>Download Varshphal Report 2027 PDF</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/services/main-door-vastu/')}
                  className="w-full sm:w-auto px-5 py-3 rounded-full border border-[#D8B272] bg-white hover:bg-[#FAF0DC] text-[#3D0C0F] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Return to Main Door Vastu Page</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
