import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Compass,
  Home,
  Laptop,
  LayoutGrid,
  MapPin,
  MessageCircle,
  Paintbrush,
  Phone,
  Wrench
} from 'lucide-react';
import vastuMainDoorImg from '../../assets/images/vastu_main_door_1790322028938.jpg';
import { AppLink } from '../AppLink';
import { ScrollParallax } from '../ScrollReveal';

interface MainDoorVastuHeroSectionProps {
  whatsappNumber: string;
  onOpenBooking: () => void;
}

interface VastuServiceTier {
  id: string;
  label: string;
  price: string;
  taxSuffix: string;
  duration: string;
}

const VASTU_SERVICE_TIERS: VastuServiceTier[] = [
  {
    id: 'main-door-vastu',
    label: 'Main Door Vastu Consultation',
    price: '₹2,500',
    taxSuffix: '+ GST',
    duration: 'Full Consultation · Single Fee, No Fixed Time Limit'
  },
  {
    id: 'door-kundli-sync',
    label: 'Main Door + Kundli Sync (₹5,999)',
    price: '₹5,999',
    taxSuffix: '+ GST',
    duration: 'Full Entrance & Kundli Audit · Single Fee'
  },
  {
    id: 'full-home-vastu',
    label: 'Complete Home Astro-Vastu (₹11,000)',
    price: '₹11,000',
    taxSuffix: '+ GST',
    duration: 'Complete Home Astro-Vastu · Single Fee'
  }
];

const HERO_FEATURE_TILES = [
  { icon: LayoutGrid, line1: '32-Pada', line2: 'Check' },
  { icon: Compass, line1: 'Door', line2: 'Direction' },
  { icon: Paintbrush, line1: 'Colour', line2: 'Guidance' },
  { icon: Wrench, line1: 'Practical', line2: 'Remedies' }
];

const CompassWatermarkSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 320 320"
    className={`fill-none stroke-[#C79A52] ${className}`}
    strokeWidth="1"
  >
    <circle cx="160" cy="160" r="144" strokeDasharray="3 4" />
    <circle cx="160" cy="160" r="112" />
    <circle cx="160" cy="160" r="64" strokeDasharray="2 4" />
    <polygon points="160,12 174,146 160,160 146,146" />
    <polygon points="160,308 174,174 160,160 146,174" />
    <polygon points="12,160 146,146 160,160 146,174" />
    <polygon points="308,160 174,146 160,160 174,174" />
    <line x1="56" y1="56" x2="264" y2="264" />
    <line x1="264" y1="56" x2="56" y2="264" />
  </svg>
);

export const MainDoorVastuHeroSection: React.FC<MainDoorVastuHeroSectionProps> = ({
  whatsappNumber,
  onOpenBooking
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedTierId, setSelectedTierId] = useState<string>(VASTU_SERVICE_TIERS[0].id);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const activeTier =
    VASTU_SERVICE_TIERS.find((tier) => tier.id === selectedTierId) || VASTU_SERVICE_TIERS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!trimmedPhone || trimmedPhone.replace(/\D/g, '').length < 8) {
      setErrorMsg('Please enter a valid phone or WhatsApp number.');
      return;
    }

    setErrorMsg('');
    setSubmittedName(trimmedName);
  };

  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Namaste Acharya Ganesh, I would like to book ${activeTier.label} (${activeTier.price} ${activeTier.taxSuffix}).`
  )}`;

  return (
    <section
      id="main-door-vastu-hero"
      className="relative overflow-hidden bg-gradient-to-br from-[#FBF4E4] via-[#F7EBDA] to-[#EFE0C7] text-[#3B0D10] border-b border-[#D8B476]"
    >
      {/* Subtle Parchment Compass Rose Watermarks with Scroll Rotation */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <ScrollParallax rotateRange={22} yRange={24} className="absolute -left-24 top-8 w-[340px] h-[340px] opacity-[0.18]">
          <CompassWatermarkSvg className="w-full h-full" />
        </ScrollParallax>
        <ScrollParallax rotateRange={-18} yRange={-18} className="absolute left-[38%] -top-12 w-[280px] h-[280px] opacity-[0.14]">
          <CompassWatermarkSvg className="w-full h-full" />
        </ScrollParallax>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:pt-8 sm:pb-10">
        {/* Top Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#6B5440] mb-5">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <AppLink href="/" className="hover:text-[#5B0E14] transition-colors">
                Home
              </AppLink>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-[#A58255]" />
            </li>
            <li>
              <AppLink href="/#services-offered" className="hover:text-[#5B0E14] transition-colors">
                Services
              </AppLink>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-[#A58255]" />
            </li>
            <li aria-current="page" className="font-bold text-[#621016]">
              Main Door Vastu Consultation
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Royal Headline + Ornate Price Plaque + Modes + CTAs + 4 Feature Tiles */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5">
            {/* Dark Maroon Service Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CFA053] bg-gradient-to-r from-[#530D12] via-[#6B1218] to-[#530D12] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FBE19C] shadow-xs">
              <Home className="w-3.5 h-3.5 text-[#F6C866]" aria-hidden="true" />
              <span>Vastu Service · Main Entrance</span>
            </div>

            {/* Dual-Tone Display Headline with Ornate Consultation Banner */}
            <div className="space-y-1.5">
              <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[52px] font-bold text-[#3D0C0F] leading-[1.05] tracking-tight">
                Main Door Vastu
              </h1>
              <div className="inline-flex flex-col items-center">
                <div className="relative inline-flex items-center justify-center rounded-full border-2 border-[#D4A24C] bg-gradient-to-r from-[#580D13] via-[#7A141D] to-[#580D13] px-8 py-2 shadow-[0_10px_24px_-10px_rgba(92,15,20,0.55)]">
                  <span className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#FCE29E] leading-none tracking-tight">
                    Consultation
                  </span>
                </div>
              </div>
            </div>

            {/* Lead Subtitle */}
            <p className="text-sm sm:text-base font-medium text-[#3C2B1E] leading-relaxed max-w-lg">
              Get a personalised review of your main entrance including door direction, placement, colours and practical remedies for better energy flow.
            </p>

            {/* Ornamental Gold Hairline Divider */}
            <div aria-hidden="true" className="flex items-center justify-center lg:justify-start gap-3 w-full max-w-md py-0.5">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#CFA053] to-[#CFA053]" />
              <span className="text-[10px] text-[#8E5722]">◆</span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#CFA053] to-[#CFA053]" />
            </div>

            {/* Royal Maroon & Gold Price Plaque */}
            <div className="w-full max-w-md flex items-center justify-center gap-2">
              <span aria-hidden="true" className="hidden sm:block h-px w-8 bg-gradient-to-r from-transparent to-[#CFA053]" />
              <div className="flex-1 rounded-2xl border-2 border-[#D4A24C] bg-gradient-to-r from-[#560D13] via-[#75131B] to-[#560D13] px-6 py-3.5 text-center shadow-[0_14px_30px_-12px_rgba(88,13,19,0.5)]">
                <div className="flex items-baseline justify-center gap-2 tabular-nums">
                  <span className="font-serif-display text-3xl sm:text-4xl font-bold text-[#FAD26A] leading-none">
                    {activeTier.price}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-[#FFF6DE]">
                    {activeTier.taxSuffix}
                  </span>
                </div>
                <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#F7EAD2]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FAD26A] shrink-0" aria-hidden="true" />
                  <span>{activeTier.duration}</span>
                </p>
              </div>
              <span aria-hidden="true" className="hidden sm:block h-px w-8 bg-gradient-to-l from-transparent to-[#CFA053]" />
            </div>

            {/* Session Modes Strip: Online | Phone | In-Person */}
            <div className="w-full max-w-md rounded-xl border border-[#DFBE87] bg-[#F7E5C9]/90 px-4 py-2.5 grid grid-cols-3 divide-x divide-[#D3AF74] text-xs font-bold text-[#3B0D10]">
              <div className="flex items-center justify-center gap-1.5 pr-2">
                <Laptop className="w-3.5 h-3.5 text-[#6D141A] shrink-0" aria-hidden="true" />
                <span>Online</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 px-2">
                <Phone className="w-3.5 h-3.5 text-[#6D141A] shrink-0" aria-hidden="true" />
                <span>Phone</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 pl-2">
                <MapPin className="w-3.5 h-3.5 text-[#6D141A] shrink-0" aria-hidden="true" />
                <span>In-Person</span>
              </div>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#5B0E14] bg-gradient-to-r from-[#6A1017] via-[#84161F] to-[#6A1017] hover:brightness-110 px-5 py-3 text-xs sm:text-sm font-bold text-[#FFFDF7] shadow-md transition-all cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-4 h-4 text-[#FCE29E]" aria-hidden="true" />
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#1B7A3B] bg-[#FFFFFF] hover:bg-[#EDF9F0] px-5 py-3 text-xs sm:text-sm font-bold text-[#14652F] shadow-xs transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#1B7A3B]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* 4 Key Audit Pillars Grid */}
            <div className="w-full max-w-lg grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {HERO_FEATURE_TILES.map((tile) => {
                const TileIcon = tile.icon;
                return (
                  <div
                    key={tile.line1}
                    className="rounded-xl border border-[#DFBF8B] bg-[#FAF0DC]/95 px-2.5 py-3.5 text-center flex flex-col items-center justify-center gap-1.5 shadow-xs"
                  >
                    <TileIcon className="w-5 h-5 text-[#B45318]" aria-hidden="true" />
                    <p className="text-xs font-bold text-[#3B0D10] leading-tight">
                      {tile.line1}
                      <span className="block">{tile.line2}</span>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Book Your Consultation Form Card + Visual Vastu Entrance Showcase */}
          <div className="lg:col-span-6 space-y-5">
            {/* Book Your Consultation Card */}
            <div className="relative rounded-2xl border border-[#D8B272] bg-[#FFFDF8] p-5 sm:p-6 shadow-[0_18px_40px_-16px_rgba(88,42,14,0.22)]">
              {/* Top Center Lotus Crest */}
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

              <div className="flex items-baseline justify-between gap-3 mb-4">
                <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#3D0C0F]">
                  Book Your Consultation
                </h2>
                <span className="text-xs font-bold text-[#7A141D] tabular-nums shrink-0">
                  {activeTier.price} {activeTier.taxSuffix}
                </span>
              </div>

              {submittedName ? (
                <div className="rounded-xl bg-[#F4FBF5] border border-emerald-300 p-5 space-y-3 text-center">
                  <div className="w-11 h-11 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center mx-auto text-emerald-700">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif-display text-xl font-bold text-emerald-950">
                    Consultation Request Received
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
                    Thank you, <strong>{submittedName}</strong>. Your inquiry for{' '}
                    <strong>{activeTier.label}</strong> ({activeTier.price} {activeTier.taxSuffix}) is logged. Our team will reach out on{' '}
                    <strong>{phone}</strong> shortly.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={onOpenBooking}
                      className="inline-flex items-center gap-2 rounded-full border border-[#B8771E] bg-[#FFF4DC] px-4 py-2 text-xs font-bold text-[#5A2D0C] hover:bg-[#FDE8B8] transition cursor-pointer whitespace-nowrap"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Choose Exact Time Slot</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedName(null);
                        setFullName('');
                        setEmail('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="vastu-full-name"
                        className="block text-[11px] font-bold text-[#3D0C0F] mb-1"
                      >
                        Full name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="vastu-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter name"
                        className="w-full rounded-lg border border-[#E3D3BF] bg-[#F4ECE2] px-3.5 py-2 text-xs sm:text-sm text-[#2A1409] placeholder:text-[#9A8A7B] focus:border-[#7A141D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7A141D]/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="vastu-email"
                        className="block text-[11px] font-bold text-[#3D0C0F] mb-1"
                      >
                        Email address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="vastu-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter mail"
                        className="w-full rounded-lg border border-[#E3D3BF] bg-[#F4ECE2] px-3.5 py-2 text-xs sm:text-sm text-[#2A1409] placeholder:text-[#9A8A7B] focus:border-[#7A141D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7A141D]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="vastu-phone"
                        className="block text-[11px] font-bold text-[#3D0C0F] mb-1"
                      >
                        Phone number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="vastu-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter phone"
                        className="w-full rounded-lg border border-[#E3D3BF] bg-[#F4ECE2] px-3.5 py-2 text-xs sm:text-sm text-[#2A1409] placeholder:text-[#9A8A7B] focus:border-[#7A141D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7A141D]/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="vastu-service"
                        className="block text-[11px] font-bold text-[#3D0C0F] mb-1"
                      >
                        Service <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="vastu-service"
                        value={selectedTierId}
                        onChange={(e) => setSelectedTierId(e.target.value)}
                        className="w-full rounded-lg border border-[#E3D3BF] bg-[#F4ECE2] px-3 py-2 text-xs sm:text-sm font-medium text-[#2A1409] focus:border-[#7A141D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7A141D]/15"
                      >
                        {VASTU_SERVICE_TIERS.map((tier) => (
                          <option key={tier.id} value={tier.id}>
                            {tier.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="vastu-message"
                      className="block text-[11px] font-bold text-[#3D0C0F] mb-1"
                    >
                      Message
                    </label>
                    <textarea
                      id="vastu-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className="w-full rounded-lg border border-[#E3D3BF] bg-[#F4ECE2] px-3.5 py-2 text-xs sm:text-sm text-[#2A1409] placeholder:text-[#9A8A7B] focus:border-[#7A141D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7A141D]/15 resize-none"
                    />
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
                    className="w-full rounded-full border border-[#580D13] bg-gradient-to-r from-[#5C0E14] via-[#7A141D] to-[#5C0E14] hover:brightness-110 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition cursor-pointer"
                  >
                    Submit
                  </button>
                </form>
              )}
            </div>

            {/* Ornate Main Door Vastu Entrance Visual with Scroll Parallax & 32-Pada Overlay */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#D4A24C] bg-[#3B160B] shadow-[0_18px_40px_-14px_rgba(74,17,23,0.35)]">
              <ScrollParallax scaleRange={0.055} yRange={-8} className="w-full h-[210px] sm:h-[235px]">
                <img
                  src={vastuMainDoorImg}
                  alt="Traditional carved wooden Main Door entrance with sacred marigold toran and brass kalash for Vastu alignment"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </ScrollParallax>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240905]/70 via-transparent to-[#240905]/15"
              />

              {/* Subtle Golden Compass & 32-Pada Architectural Overlay on Right Corner */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 flex items-end gap-2.5"
              >
                <div className="rounded-xl border border-[#FAD26A]/75 bg-[#2A0908]/80 backdrop-blur-xs p-2 text-[#FAD26A] shadow-lg">
                  <svg viewBox="0 0 80 80" className="w-16 h-16 stroke-current fill-none" strokeWidth="1.1">
                    <rect x="6" y="6" width="68" height="68" strokeOpacity="0.9" />
                    <line x1="23" y1="6" x2="23" y2="74" strokeOpacity="0.5" />
                    <line x1="40" y1="6" x2="40" y2="74" strokeOpacity="0.5" />
                    <line x1="57" y1="6" x2="57" y2="74" strokeOpacity="0.5" />
                    <line x1="6" y1="23" x2="74" y2="23" strokeOpacity="0.5" />
                    <line x1="6" y1="40" x2="74" y2="40" strokeOpacity="0.5" />
                    <line x1="6" y1="57" x2="74" y2="57" strokeOpacity="0.5" />
                    <polygon points="40,28 52,38 52,52 28,52 28,38" fill="#FAD26A" fillOpacity="0.22" />
                    <text x="10" y="16" fontSize="7" fill="#FFF6DE" stroke="none" fontWeight="bold">32</text>
                    <text x="64" y="16" fontSize="7" fill="#FFF6DE" stroke="none" fontWeight="bold">1</text>
                    <text x="10" y="70" fontSize="7" fill="#FFF6DE" stroke="none" fontWeight="bold">24</text>
                    <text x="64" y="70" fontSize="7" fill="#FFF6DE" stroke="none" fontWeight="bold">8</text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Smooth-Scroll Invitation Cue */}
        <div className="pt-6 sm:pt-7 flex justify-center">
          <button
            type="button"
            onClick={() => {
              const target = document.getElementById('check-door-direction');
              target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="group inline-flex items-center gap-2 rounded-full border border-[#DFBF8B] bg-[#FFFBF2]/90 hover:bg-[#FFFDF8] px-4 py-1.5 text-xs font-bold text-[#621016] shadow-xs transition-all hover:border-[#C58C35] cursor-pointer"
          >
            <span>Explore Your Entrance Direction</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#A65C12] vastu-scroll-nudge" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
