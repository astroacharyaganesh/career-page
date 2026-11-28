import React, { useState } from 'react';
import { Check, CheckCircle2, Calendar, MessageCircle, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import hanishPortrait from '../../assets/images/regenerated_image_1787726256429.png';
import { COPIED_ABOUT_PAGE_DATA } from '../../data/aboutPageData';

interface CopiedAboutHeroSectionProps {
  whatsappNumber: string;
  onOpenBooking: () => void;
}

export const CopiedAboutHeroSection: React.FC<CopiedAboutHeroSectionProps> = ({
  whatsappNumber,
  onOpenBooking
}) => {
  const hero = COPIED_ABOUT_PAGE_DATA.hero;
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(hero.form.services[0]);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);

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
    `Namaste Acharya Ganesh, I would like to book a 1-on-1 ${service} consultation.`
  )}`;

  return (
    <section
      id="about-hero"
      className="relative bg-gradient-to-b from-[#451707] via-[#2B0E04] to-[#1A0803] text-white overflow-hidden border-b border-[#CFA053]/30"
    >
      {/* Sacred Concentric Rings Background */}
      <div className="absolute -top-24 -left-24 w-[460px] h-[460px] pointer-events-none opacity-[0.12] select-none">
        <svg viewBox="0 0 400 400" className="w-full h-full stroke-amber-200 fill-none" strokeWidth="1.2">
          <rect x="24" y="24" width="352" height="352" />
          <polygon points="200,24 376,200 200,376 24,200" />
          <circle cx="200" cy="200" r="145" strokeDasharray="4,4" />
        </svg>
      </div>

      {/* Top Two-Column Hero: Founder Info + Consultation Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F3C873]/40 bg-[#5C240E]/75 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5CF86]">
                <Sparkles className="w-3 h-3" />
                <span>{hero.eyebrow}</span>
              </div>

              <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#FFF9EE] leading-[1.13] tracking-tight">
                {hero.h1}
              </h1>
            </div>

            {/* AREAS OF EXPERTISE: 5 Compact Horizontal Cards */}
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F3C873]">
                {hero.expertiseHeading}:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {hero.expertiseList.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#CFA053]/35 bg-[#381408]/85 px-2.5 py-3 text-center flex flex-col items-center justify-center gap-1 shadow-xs"
                  >
                    <span
                      aria-hidden="true"
                      className="text-base font-bold text-[#F7D78E] leading-none"
                    >
                      {item.glyph}
                    </span>
                    <p className="text-xs font-bold text-amber-50 leading-tight mt-1">{item.title}</p>
                    <p className="text-[10px] text-amber-200/80 leading-tight">{item.subtitle}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Dashed Outlined Promise Boxes */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-amber-50/95 pt-1">
              {hero.promiseBullets.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 rounded-xl border border-dashed border-[#CFA053]/40 bg-black/20 px-4 py-3"
                >
                  <span className="text-[#F5CF86] font-bold shrink-0" aria-hidden="true">
                    ✦
                  </span>
                  <span className="leading-snug font-medium">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Book Your Consultation Form Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#FDFCF8] text-[#23120A] border-2 border-[#D4A04A]/80 shadow-2xl shadow-black/45 p-5 sm:p-6 space-y-4">
              <div className="space-y-1 pb-2 border-b border-[#EADBC8]">
                <h2 className="font-serif-display text-2xl font-bold text-[#2B1207] leading-tight">
                  {hero.form.title}
                </h2>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {hero.form.subtitle}
                </p>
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
                    <strong>{service}</strong> has been logged. Our Indirapuram desk will reach out
                    on <strong>{phone}</strong> shortly to confirm your slot.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={onOpenBooking}
                      className="inline-flex items-center gap-2 rounded-xl border-2 border-[#B8771E] bg-[#FFF4DC] px-4 py-2 text-xs font-bold text-[#5A2D0C] hover:bg-[#FDE8B8] transition cursor-pointer whitespace-nowrap"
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
                      className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition cursor-pointer"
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
                        htmlFor="about-full-name"
                        className="block text-[11px] font-bold text-[#3D1D0D] mb-1"
                      >
                        Full name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="about-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter name"
                        className="w-full rounded-xl border border-[#DCCAB4] bg-[#F7EFE4] px-3 py-2 text-xs sm:text-sm text-[#23120A] placeholder:text-stone-400 focus:border-[#B5651D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B5651D]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="about-email"
                        className="block text-[11px] font-bold text-[#3D1D0D] mb-1"
                      >
                        Email address
                      </label>
                      <input
                        id="about-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter mail"
                        className="w-full rounded-xl border border-[#DCCAB4] bg-[#F7EFE4] px-3 py-2 text-xs sm:text-sm text-[#23120A] placeholder:text-stone-400 focus:border-[#B5651D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B5651D]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="about-phone"
                        className="block text-[11px] font-bold text-[#3D1D0D] mb-1"
                      >
                        Phone number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="about-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter Phone"
                        className="w-full rounded-xl border border-[#DCCAB4] bg-[#F7EFE4] px-3 py-2 text-xs sm:text-sm text-[#23120A] placeholder:text-stone-400 focus:border-[#B5651D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B5651D]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="about-service"
                        className="block text-[11px] font-bold text-[#3D1D0D] mb-1"
                      >
                        Service
                      </label>
                      <select
                        id="about-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl border border-[#DCCAB4] bg-[#F7EFE4] px-3 py-2 text-xs sm:text-sm font-medium text-[#23120A] focus:border-[#B5651D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B5651D]/20"
                      >
                        {hero.form.services.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="about-message"
                      className="block text-[11px] font-bold text-[#3D1D0D] mb-1"
                    >
                      Message
                    </label>
                    <textarea
                      id="about-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className="w-full rounded-xl border border-[#DCCAB4] bg-[#F7EFE4] px-3 py-2 text-xs sm:text-sm text-[#23120A] placeholder:text-stone-400 focus:border-[#B5651D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B5651D]/20 resize-none"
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
                    className="w-full rounded-xl border-2 border-[#7A350C] bg-gradient-to-r from-[#8E3C12] via-[#B55B1E] to-[#8E3C12] px-5 py-2.5 text-sm font-bold text-amber-50 shadow-md hover:brightness-110 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <span>Submit</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={onOpenBooking}
                      className="text-[11px] font-bold text-[#7A350C] underline decoration-[#C8964B] underline-offset-4 hover:text-[#4D1D08] cursor-pointer"
                    >
                      Schedule exact slot →
                    </button>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:text-emerald-800"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Ask on WhatsApp</span>
                    </a>
                  </div>

                  <p className="flex items-center gap-1.5 text-[11px] text-stone-500 pt-1 border-t border-[#F1E6D8]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#8B4513] shrink-0" />
                    <span>100% private &amp; confidential birth details.</span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Profile Summary Strip (Dark Cosmic Navy-Violet Band) */}
      <div className="bg-[#0B0617] border-t border-indigo-900/50 py-10 sm:py-12 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-indigo-400/25 bg-gradient-to-r from-[#130C26] via-[#181031] to-[#120B22] p-6 sm:p-8 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Portrait Avatar & Identity */}
              <div className="lg:col-span-4 flex items-center gap-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[#CFA053] bg-gradient-to-b from-[#451707] to-[#1F0B04] overflow-hidden shrink-0 shadow-lg flex items-end justify-center pt-1.5">
                  <img
                    src={hanishPortrait}
                    alt="Hanish Bagga — Acharya Ganesh"
                    className="w-full h-full object-contain object-bottom"
                  />
                </div>
                <div>
                  <p className="font-serif-display text-lg sm:text-xl font-bold text-white leading-tight">
                    Hanish Bagga
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-[#F5CF86]">
                    (Acharya Ganesh)
                  </p>
                  <p className="text-xs text-indigo-200/85 mt-0.5">
                    {hero.profileCard.roleLine}
                  </p>
                </div>
              </div>

              {/* Middle Stats & Consultation Rows */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 border-y lg:border-y-0 lg:border-x border-indigo-400/20 py-4 lg:py-0 lg:px-6">
                <div>
                  <p className="font-serif-display text-xl sm:text-2xl font-bold text-[#F5CF86] tabular-nums">
                    {hero.profileCard.stats[0].value}
                  </p>
                  <p className="text-xs text-indigo-100/80">{hero.profileCard.stats[0].label}</p>
                </div>
                <div>
                  <p className="font-serif-display text-xl sm:text-2xl font-bold text-[#F5CF86] tabular-nums">
                    {hero.profileCard.stats[1].value}
                  </p>
                  <p className="text-xs text-indigo-100/80">{hero.profileCard.stats[1].label}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-indigo-300/75">
                    Consultation Services
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
                    Know Your Next Move
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-indigo-300/75">
                    Consultation Options
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
                    In-Person &amp; Online
                  </p>
                </div>
              </div>

              {/* Right Experience Badge & Checkmarks */}
              <div className="lg:col-span-3 space-y-2.5">
                <div>
                  <p className="font-serif-display text-2xl sm:text-3xl font-bold text-[#F5CF86] leading-none">
                    17+
                  </p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-indigo-200 mt-1">
                    YEARS EXPERIENCE
                  </p>
                </div>
                <ul className="space-y-1.5">
                  {hero.profileCard.checkmarks.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-indigo-100/90 leading-snug"
                    >
                      <Check className="w-3.5 h-3.5 text-[#4ADE80] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
