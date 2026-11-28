import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  Layers,
  Minus,
  Plus,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import {
  BLOG_FAQS,
  COMMON_VASTU_MISTAKES,
  ENTRANCE_DIAGNOSTICS,
  HIGH_CONVERSION_DESTINATIONS,
  IDEAL_DIRECTIONS,
  IMPORTANT_DOOR_ELEMENTS,
  MAIN_DOOR_BLOG_META,
  MAIN_DOOR_TOC,
  PRACTICAL_CHECKLIST_ITEMS,
  RELATED_BLOGS,
  SIDEBAR_SERVICE_OPTIONS
} from '../../data/blogData';
import { AppLink } from '../AppLink';

interface BlogPostPageProps {
  onOpenBooking: () => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ onOpenBooking }) => {
  const [tocOpen, setTocOpen] = useState(false);
  const [selectedDirectionId, setSelectedDirectionId] = useState<
    (typeof ENTRANCE_DIAGNOSTICS)[number]['id']
  >('north-ne');
  const [checkedChecklist, setCheckedChecklist] = useState<number[]>([]);
  const [copiedLink, setCopiedLink] = useState(false);

  // Sidebar Get In Touch form state
  const [leadForm, setLeadForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: 'Astro Vastu',
    message: ''
  });
  const [leadError, setLeadError] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const activeDiagnostic =
    ENTRANCE_DIAGNOSTICS.find((item) => item.id === selectedDirectionId) ??
    ENTRANCE_DIAGNOSTICS[0];

  const handleToggleChecklist = (idx: number) => {
    setCheckedChecklist((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const handleCopyShareLink = () => {
    if (typeof window !== 'undefined' && navigator?.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2400);
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.fullName.trim() || !leadForm.phone.trim()) {
      setLeadError('Please enter your full name and phone number.');
      return;
    }
    if (leadForm.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadForm.email.trim())) {
      setLeadError('Please enter a valid email address.');
      return;
    }
    setLeadError('');
    setLeadSubmitted(true);
  };

  const shareUrlEncoded = encodeURIComponent('https://acharyaganesh.com/blogs/main-door-vastu/');
  const shareTitleEncoded = encodeURIComponent(MAIN_DOOR_BLOG_META.title);

  return (
    <main className="flex-1 bg-[#fdfcf8] text-[#2c2520]">
      {/* Warm Editorial Blog Hero Band (matching Acharya Ganesh blog layout) */}
      <section className="bg-[#f3e6cf] border-b border-[#e5d2b3]">
        <div className="mx-auto max-w-[1280px] px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Editorial Title & Byline */}
            <div className="lg:col-span-7">
              <div className="mb-3 flex items-center gap-3">
                <span className="inline-block rounded border border-[#c9954c]/50 bg-[#fffaf0] px-2.5 py-0.5 text-[11px] font-bold tracking-[0.14em] text-[#8d4910] uppercase">
                  {MAIN_DOOR_BLOG_META.category}
                </span>
                <span className="text-xs font-medium text-[#7b5d3f]">
                  Editorial Vastu Guide · Reviewed by Astro Vastu Desk
                </span>
              </div>

              <h1 className="font-display text-3xl font-bold leading-[1.18] text-[#4b2509] sm:text-4xl lg:text-[2.65rem]">
                {MAIN_DOOR_BLOG_META.title}
              </h1>

              <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-[#5e4733] sm:text-[1.0625rem]">
                {MAIN_DOOR_BLOG_META.deck}
              </p>

              {/* Author + Date + Read Time Row */}
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#694d35] sm:text-sm">
                <div className="flex items-center gap-2.5">
                  <img
                    src={MAIN_DOOR_BLOG_META.authorImage}
                    alt={MAIN_DOOR_BLOG_META.authorName}
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-full border border-[#d6b685] bg-[#fffaf0] object-cover object-top"
                  />
                  <span>
                    By <strong className="font-semibold text-[#3f1f08]">{MAIN_DOOR_BLOG_META.authorName}</strong>
                  </span>
                </div>
                <span aria-hidden="true" className="text-[#b5946d]">·</span>
                <span>{MAIN_DOOR_BLOG_META.publishedDate}</span>
                <span aria-hidden="true" className="text-[#b5946d]">·</span>
                <span>{MAIN_DOOR_BLOG_META.readTime}</span>
              </div>

              {/* Share Buttons Row + Subtle Service Quick Link */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#e2ceb0] pt-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-medium text-[#6f543b]">Share on social media</span>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrlEncoded}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on Facebook"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dcc39f] bg-[#fbf4e7] text-[#5d3312] transition hover:border-[#b5651d] hover:bg-[#b5651d] hover:text-white"
                  >
                    <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${shareUrlEncoded}&text=${shareTitleEncoded}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on X"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dcc39f] bg-[#fbf4e7] text-[#5d3312] transition hover:border-[#b5651d] hover:bg-[#b5651d] hover:text-white"
                  >
                    <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrlEncoded}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on LinkedIn"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dcc39f] bg-[#fbf4e7] text-[#5d3312] transition hover:border-[#b5651d] hover:bg-[#b5651d] hover:text-white"
                  >
                    <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    aria-label="Copy article link"
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#dcc39f] bg-[#fbf4e7] px-3 text-xs font-medium text-[#5d3312] transition hover:border-[#b5651d] hover:bg-[#b5651d] hover:text-white cursor-pointer"
                  >
                    {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedLink ? 'Copied!' : 'Copy link'}</span>
                  </button>
                </div>

                <a
                  href="https://acharyaganesh.com/services/astro-vastu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-[#c68329] bg-gradient-to-r from-[#fff8ec] to-[#f7e2b9] px-3.5 py-1.5 text-xs font-bold text-[#6b1a1f] shadow-sm transition hover:-translate-y-0.5 hover:border-[#6b1a1f] hover:from-[#6b1a1f] hover:to-[#8b232a] hover:text-white"
                >
                  <span>Explore Astro Vastu Service</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right Featured Article Image */}
            <div className="lg:col-span-5">
              <div className="group relative overflow-hidden rounded-2xl border border-[#cfa86d]/70 bg-[#2d1a0c] shadow-lg">
                <img
                  src={MAIN_DOOR_BLOG_META.heroImage}
                  alt={MAIN_DOOR_BLOG_META.heroImageAlt}
                  className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f1006]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#f5d393] uppercase">
                      Acharya Ganesh Editorial
                    </p>
                    <p className="font-display text-lg font-bold text-white sm:text-xl">
                      {MAIN_DOOR_BLOG_META.heroBannerText}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Article Body (Left 8 cols) + Sticky Conversion Sidebar (Right 4 cols) */}
      <section className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* LEFT ARTICLE COLUMN */}
          <article className="lg:col-span-8 space-y-8 text-[15.5px] leading-[1.78] text-[#352b22]">
            {/* Collapsible Table of Contents Accordion */}
            <div className="overflow-hidden rounded-xl border border-[#e5d4b9] bg-[#f8efe0]">
              <button
                type="button"
                onClick={() => setTocOpen((prev) => !prev)}
                aria-expanded={tocOpen}
                className="flex w-full items-center justify-between px-5 py-3.5 text-left font-semibold text-[#4b2509] transition hover:bg-[#f2e4ce] cursor-pointer"
              >
                <span className="font-display text-lg">Table of contents</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[#d6be96] bg-[#fffaf2] text-[#7b4314]">
                  {tocOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </span>
              </button>

              {tocOpen && (
                <nav
                  aria-label="Table of contents"
                  className="border-t border-[#e5d4b9] bg-[#fffaf2] px-5 py-4"
                >
                  <ol className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                    {MAIN_DOOR_TOC.map((item, idx) => (
                      <li key={item.id} className="text-sm">
                        <a
                          href={`#${item.id}`}
                          onClick={() => setTocOpen(false)}
                          className="inline-flex items-baseline gap-2 text-[#6b4623] transition hover:text-[#8d1d24] hover:underline"
                        >
                          <span className="text-xs font-semibold text-[#b5651d]">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <span>{item.label}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </div>

            {/* Section 1: Main Door Vastu Intro */}
            <section id="intro" className="scroll-mt-36 space-y-4">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-3xl">
                Main Door Vastu: A Practical Guide to Your Home Entrance
              </h2>
              <p>
                The main door is the primary entry point to a home. In Vastu Shastra, it is considered important because it connects the outside environment with the living space and influences the first impression of the property.
              </p>
              <p>
                This guide explains main door Vastu in practical terms. It is useful for homeowners, apartment residents, buyers and anyone planning renovation or new construction.
              </p>
              <p>
                A good entrance is not only about direction. Cleanliness, lighting, ventilation, accessibility and the overall layout also play an important role.
              </p>
              <p className="rounded-lg border border-[#e7d7bf] bg-[#fbf5eb] px-4 py-3 text-sm text-[#4a3625]">
                <strong className="font-semibold text-[#4b2509]">Expert-review note:</strong> All directional, remedy and Astro Vastu recommendations must be reviewed and approved by Hanish Bagga before structural modification or publication.
              </p>
            </section>

            {/* Section 2: What Is Main door Vastu? */}
            <section id="what-is" className="scroll-mt-36 space-y-3">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-[1.75rem]">
                What Is Main door Vastu?
              </h2>
              <p>
                Main door Vastu considers the location, arrangement and practical use of the threshold space. It looks beyond direction alone and evaluates placement, movement, ventilation, safety and the doorway’s relationship with nearby rooms.
              </p>
            </section>

            {/* Section 3: Ideal Direction or Location */}
            <section id="ideal-direction" className="scroll-mt-36 space-y-4">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-[1.75rem]">
                Ideal Direction or Location
              </h2>
              <p>
                Traditional Vastu commonly considers north, east and north-east favourable for a main entrance. However, the most suitable entrance depends on the complete plot orientation, road position, internal layout and the occupants’ requirements.
              </p>

              <div className="grid grid-cols-1 gap-3.5 pt-1 sm:grid-cols-2">
                {IDEAL_DIRECTIONS.map((item) => (
                  <div
                    key={item.direction}
                    className="rounded-xl border border-[#e6d5b8] bg-[#faf4e9] p-4 transition hover:border-[#cfa053]"
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold italic text-[#4b2509]">
                        {item.direction}
                      </h3>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9c5115]">
                        {item.verdict}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#4f3c2b]">{item.summary}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* HIGH-CONVERSION IN-ARTICLE CTA #1 — Balanced Service Spotlight */}
            <div className="relative overflow-hidden rounded-2xl border border-[#cfa053]/75 bg-gradient-to-r from-[#4a1317] via-[#681c22] to-[#390e11] p-5 text-[#fff9ef] shadow-md sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#f4c465]/15 blur-2xl"
              />
              <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="max-w-lg space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#f5cf86]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Personalised Astro Vastu Audit</span>
                  </div>
                  <h3 className="font-display text-xl font-bold leading-snug text-white sm:text-[1.375rem]">
                    Not Sure If Your Main Door Supports or Blocks Growth?
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[#f7e7d3]">
                    Get your floor plan, entrance pada &amp; homeowner Kundli evaluated together with tailored non-demolition remedies.
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2.5 sm:flex-col">
                  <a
                    href="https://acharyaganesh.com/services/astro-vastu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#ffe29e] bg-gradient-to-r from-[#df9e2f] via-[#f5cd74] to-[#e4a63a] px-5 py-2.5 text-xs font-bold text-[#2b0d03] shadow-[0_4px_14px_rgba(229,169,60,0.35)] transition hover:-translate-y-0.5 hover:brightness-105 whitespace-nowrap sm:text-[13px]"
                  >
                    <span>Explore Astro Vastu Service</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#f5cf86]/60 bg-white/10 px-4 py-2 text-xs font-semibold text-[#fff5e4] transition hover:border-[#ffe29e] hover:bg-white/20 cursor-pointer whitespace-nowrap"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#f5cf86]" />
                    <span>Book 1-on-1 Consultation</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Section 4: Exact Placement Guidance */}
            <section id="exact-placement" className="scroll-mt-36 space-y-3">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-[1.75rem]">
                Exact Placement Guidance
              </h2>
              <p>
                The main door should open smoothly and should not be obstructed by furniture, footwear, dustbins or storage. Keep the approach path clean, well lit and free from unnecessary items. The door should be proportionate to the home and should close properly without sticking or scraping.
              </p>
            </section>

            {/* Section 5: Orientation and Facing Direction */}
            <section id="orientation-facing" className="scroll-mt-36 space-y-3">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-[1.75rem]">
                Orientation and Facing Direction
              </h2>
              <p>
                The main door should ideally face a clear, welcoming approach. Avoid a directly obstructed entrance, a badly lit approach or a door that opens into a cramped passage.
              </p>
            </section>

            {/* Section 6: Layout Guidance */}
            <section id="layout-guidance" className="scroll-mt-36 space-y-3">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-[1.75rem]">
                Layout Guidance
              </h2>
              <p>
                Plan the entrance so that it leads naturally into the home without creating congestion. Maintain a clear transition from the outside to the interior, with adequate space for movement and storage near the entrance.
              </p>
            </section>

            {/* Section 7: Colours */}
            <section id="colours" className="scroll-mt-36 space-y-3">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-[1.75rem]">
                Colours
              </h2>
              <p>
                Use colours that make the entrance feel welcoming and well maintained. Avoid excessively dark or peeling paint. Choose a finish that suits the home’s overall design and is easy to maintain.
              </p>
            </section>

            {/* Section 8: Important Objects and Equipment */}
            <section id="important-objects" className="scroll-mt-36 space-y-3">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-[1.75rem]">
                Important Objects and Equipment
              </h2>
              <p className="font-medium text-[#4b2509]">
                The following elements should be considered while planning or reviewing this space:
              </p>
              <ul className="grid grid-cols-1 gap-x-6 gap-y-1.5 pl-1 sm:grid-cols-2">
                {IMPORTANT_DOOR_ELEMENTS.map((el) => (
                  <li key={el} className="flex items-center gap-2.5 text-[#3b2e23]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#b5651d]" aria-hidden="true" />
                    <span>{el}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 9: Common Vastu Mistakes */}
            <section id="common-mistakes" className="scroll-mt-36 space-y-3">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-[1.75rem]">
                Common Vastu Mistakes
              </h2>
              <p className="font-medium text-[#4b2509]">
                Avoid treating Vastu as a set of fear-based rules. The following are practical issues that can affect comfort, safety, usability and the overall feel of the space:
              </p>
              <ul className="space-y-2 pl-1">
                {COMMON_VASTU_MISTAKES.map((mistake) => (
                  <li key={mistake} className="flex items-start gap-2.5 text-[#3b2e23]">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8d1d24]" aria-hidden="true" />
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* HIGH-CONVERSION IN-ARTICLE CTA #2 — Engaging Interactive Entrance Checker */}
            <div className="overflow-hidden rounded-2xl border border-[#cfa053]/80 bg-[#faf1e2] shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#4b1519] via-[#6b1e23] to-[#4b1519] px-5 py-3.5 text-white sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#f5cf86]/50 bg-white/10 text-[#f5cf86]">
                    <Compass className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#f5cf86]">
                      Interactive Entrance Checker
                    </p>
                    <h3 className="font-display text-lg font-bold leading-tight text-white sm:text-xl">
                      Select Your Main Door Facing for Instant Guidance
                    </h3>
                  </div>
                </div>
                <span className="rounded border border-[#f5cf86]/45 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#fde4b3]">
                  Tap Direction Below
                </span>
              </div>

              <div className="p-5 sm:p-6">
                {/* Direction Switcher Tabs */}
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="tablist" aria-label="Main door facing direction">
                  {ENTRANCE_DIAGNOSTICS.map((option) => {
                    const isActive = option.id === activeDiagnostic.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedDirectionId(option.id)}
                        className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-xs font-bold transition cursor-pointer sm:text-[13px] ${
                          isActive
                            ? 'border-2 border-[#c88524] bg-[#6b1e23] text-[#fff8ee] shadow-sm'
                            : 'border border-[#d8bd93] bg-[#fffaf2] text-[#593a1f] hover:border-[#b5651d] hover:bg-[#fff4e0]'
                        }`}
                      >
                        <Compass className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-[#f5cf86]' : 'text-[#b5651d]'}`} />
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Dynamic Output + Bordered CTA Buttons */}
                <div className="mt-4 rounded-xl border border-[#dec398] bg-[#fffcf6] p-4 shadow-sm sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#efe1ca] pb-2.5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-[#7d1d24]">
                      <span>Result: {activeDiagnostic.nature}</span>
                      <span aria-hidden="true" className="text-[#c6a678]">·</span>
                      <span className="text-[#8b4513]">{activeDiagnostic.planetaryInfluence}</span>
                    </div>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3d2d1f]">
                    {activeDiagnostic.guidance}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <a
                      href={activeDiagnostic.recommendedServiceHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border-2 border-[#f4ca74] bg-gradient-to-r from-[#b5651d] to-[#984d10] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:brightness-105 sm:text-[13px]"
                    >
                      <span>{activeDiagnostic.recommendedServiceLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#fde2a5]" />
                    </a>

                    <a
                      href="https://acharyaganesh.com/reports"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#cfa053] bg-[#fbf3e4] px-3.5 py-2 text-xs font-bold text-[#5a2e0b] transition hover:bg-[#f3e1c2] sm:text-[13px]"
                    >
                      <span>Order Personalised Report</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <AppLink
                      href="/#services-offered"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#d6b37d] bg-white px-3.5 py-2 text-xs font-semibold text-[#7d1d24] transition hover:border-[#7d1d24] hover:bg-[#fdf5ee] sm:text-[13px]"
                    >
                      <span>All Services</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </AppLink>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 10: Existing Wrong Placement: What Can Be Done? */}
            <section id="wrong-placement" className="scroll-mt-36 space-y-3">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-[1.75rem]">
                Existing Wrong Placement: What Can Be Done?
              </h2>
              <p>
                If the entrance direction cannot be changed, improve what is practical: clean the area, repair hardware, improve lighting, organise footwear storage and keep the pathway clear. Do not assume that structural changes are necessary without a complete assessment.
              </p>
            </section>

            {/* Section 11: Flat Versus Independent House */}
            <section id="flat-vs-independent" className="scroll-mt-36 space-y-3">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-[1.75rem]">
                Flat Versus Independent House
              </h2>
              <p>
                In apartments, the main door location is usually fixed. Focus on lighting, cleanliness, door maintenance, footwear storage and the internal entry sequence.
              </p>
            </section>

            {/* Section 12: What If Questions */}
            <section id="what-if-questions" className="scroll-mt-36 space-y-4">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-[1.75rem]">
                What If Questions
              </h2>
              <div className="space-y-4">
                {BLOG_FAQS.map((faq) => (
                  <div key={faq.question} className="border-b border-[#ebe0ce] pb-4 last:border-b-0 last:pb-0">
                    <h3 className="font-display text-lg font-bold italic text-[#4b2509]">
                      {faq.question}
                    </h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#3f3126]">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 13: How Astro Vastu Goes Beyond General Vastu Guidelines */}
            <section id="astro-vastu" className="scroll-mt-36 space-y-3">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-[1.75rem]">
                How Astro Vastu Goes Beyond General Vastu Guidelines
              </h2>
              <p>
                General Vastu guidance focuses on the property layout, direction and practical arrangement. An Astro Vastu consultation also considers the occupants’ astrological factors and individual planetary dashas, according to Acharya Ganesh’s methodology.
              </p>
            </section>

            {/* HIGH-CONVERSION IN-ARTICLE CTA #3 — Engaging Dark Indigo & Gold Resource Showcase */}
            <div className="relative overflow-hidden rounded-2xl border border-[#d6ab60]/80 bg-gradient-to-br from-[#141e38] via-[#1c2b4f] to-[#11192f] p-5 text-white shadow-lg sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#e6b355]/15 blur-2xl"
              />
              <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#f4c977]/45 bg-[#f4c977]/15 text-[#f4c977]">
                    <Layers className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#f4c977]">
                      Acharya Ganesh Services &amp; Tools
                    </p>
                    <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                      Take the Next Step With Personalised Guidance
                    </h3>
                  </div>
                </div>
                <span className="rounded border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-[#fde7be]">
                  50,000+ Clients · 17+ Yrs
                </span>
              </div>

              <div className="relative mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {HIGH_CONVERSION_DESTINATIONS.map((dest, idx) => {
                  const IconComp =
                    idx === 0 ? Compass : idx === 1 ? FileText : idx === 2 ? TrendingUp : Calendar;
                  const cardBody = (
                    <>
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#f4c977]">
                            <IconComp className="h-3.5 w-3.5" />
                            {dest.tag}
                          </span>
                        </div>
                        <h4 className="mt-1.5 font-display text-base font-bold text-white">
                          {dest.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#dbe3f4]">
                          {dest.subtitle}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-md border border-[#f4c977]/65 bg-[#f4c977]/15 px-3 py-1.5 text-[11px] font-bold text-[#fde5b0] transition group-hover:border-[#ffe29e] group-hover:bg-[#f4c977] group-hover:text-[#1e1204]">
                        <span>{dest.ctaLabel}</span>
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </>
                  );

                  return dest.external ? (
                    <a
                      key={dest.title}
                      href={dest.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.07] p-4 transition hover:-translate-y-0.5 hover:border-[#f4c977]/60 hover:bg-white/[0.12]"
                    >
                      {cardBody}
                    </a>
                  ) : (
                    <AppLink
                      key={dest.title}
                      href={dest.href}
                      className="group flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.07] p-4 transition hover:-translate-y-0.5 hover:border-[#f4c977]/60 hover:bg-white/[0.12]"
                    >
                      {cardBody}
                    </AppLink>
                  );
                })}
              </div>

              <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#e4eaf7]">
                  <ShieldCheck className="h-4 w-4 text-[#4ade80]" />
                  <span>Zero unnecessary demolition · Authentic Vedic + Lal Kitab methodology</span>
                </div>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-[#ffe29e] bg-gradient-to-r from-[#df9e2f] via-[#f4ca74] to-[#e5a93c] px-4 py-2 text-xs font-bold text-[#2b0d03] shadow transition hover:-translate-y-0.5 hover:brightness-105 cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Book Personal Consultation</span>
                </button>
              </div>
            </div>

            {/* Section 14: When General Vastu Advice May Not Be Enough */}
            <section id="when-not-enough" className="scroll-mt-36 space-y-3">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-[1.75rem]">
                When General Vastu Advice May Not Be Enough
              </h2>
              <p>
                Consider a consultation if the layout is complicated, there are multiple concerns, structural changes are difficult, or you want guidance based on your specific property and astrological chart.
              </p>
              <p className="font-medium text-[#4b2509]">
                Want guidance specific to your property? Explore{' '}
                <a
                  href="https://acharyaganesh.com/services/astro-vastu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1a5fb4] underline underline-offset-2 transition hover:text-[#7d1d24]"
                >
                  Astro Vastu consultation
                </a>
              </p>
            </section>

            {/* Section 15: Practical Checklist */}
            <section id="practical-checklist" className="scroll-mt-36 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-2xl font-bold leading-snug text-[#8b4513] sm:text-[1.75rem]">
                  Practical Checklist
                </h2>
                <span className="text-xs font-semibold text-[#8d4910]">
                  {checkedChecklist.length} / {PRACTICAL_CHECKLIST_ITEMS.length} verified
                </span>
              </div>

              <ul className="space-y-2.5">
                {PRACTICAL_CHECKLIST_ITEMS.map((item, idx) => {
                  const checked = checkedChecklist.includes(idx);
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => handleToggleChecklist(idx)}
                        className="flex w-full items-center gap-3 rounded-lg border border-transparent px-2 py-1.5 text-left transition hover:border-[#e6d5b8] hover:bg-[#faf3e7] cursor-pointer"
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border transition ${
                            checked
                              ? 'border-[#b5651d] bg-[#b5651d] text-white'
                              : 'border-[#b87a3d] bg-white'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                        <span
                          className={`text-[15px] ${
                            checked ? 'text-[#7a6450] line-through' : 'text-[#352b22]'
                          }`}
                        >
                          {item}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Bottom High-Conversion Finale CTA — Balanced Goldilocks Proportions */}
              <div className="relative mt-7 overflow-hidden rounded-2xl border border-[#cfa053]/80 bg-gradient-to-r from-[#3f1014] via-[#5d181e] to-[#2e0b0e] p-5 text-[#fff8ed] shadow-lg sm:p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#f4c465]/15 blur-2xl"
                />

                <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="max-w-lg space-y-2">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#f6d284]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Astro Vastu Evaluation · Zero Demolition</span>
                    </div>
                    <h3 className="font-display text-xl font-bold leading-snug text-white sm:text-[1.45rem]">
                      Ready for a Custom Home &amp; Entrance Evaluation?
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-[#f7e5cf]">
                      Get your exact main door pada, 16-zone floor plan, and homeowner Kundli evaluated together for calm family harmony and steady prosperity.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs font-medium text-[#fde4b3]">
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#f4c977]" />
                        Custom Entrance Remedies
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#f4c977]" />
                        Zero Structural Changes
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2.5 sm:flex-col">
                    <a
                      href="https://acharyaganesh.com/services/astro-vastu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border-2 border-[#ffe29e] bg-gradient-to-r from-[#df9e2f] via-[#f5cd74] to-[#e4a63a] px-5 py-2.5 text-xs font-bold text-[#2b0d03] shadow-[0_4px_14px_rgba(229,169,60,0.4)] transition hover:-translate-y-0.5 hover:brightness-105 whitespace-nowrap sm:text-[13px]"
                    >
                      <span
                        aria-hidden="true"
                        className="sacred-sheen-glide pointer-events-none absolute inset-y-0 w-12 bg-white/35 blur-sm"
                      />
                      <span className="relative">Explore Astro Vastu Service</span>
                      <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>

                    <button
                      type="button"
                      onClick={onOpenBooking}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#f4ca74]/60 bg-white/10 px-4 py-2 text-xs font-semibold text-[#fff5e4] transition hover:border-[#ffe29e] hover:bg-white/20 cursor-pointer whitespace-nowrap"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#f4ca74]" />
                      <span>Book 1-on-1 Consultation</span>
                    </button>
                  </div>
                </div>

                <div className="relative mt-4 flex flex-wrap items-center gap-2 border-t border-white/15 pt-3.5 text-[11px] font-semibold text-[#f5d79b]">
                  <span className="text-[#f4cb77]">Explore more:</span>
                  <AppLink
                    href="/#services-offered"
                    className="rounded border border-white/20 bg-white/10 px-2.5 py-1 text-white transition hover:border-[#f4ca74] hover:bg-white/20"
                  >
                    All Services →
                  </AppLink>
                  <a
                    href="https://acharyaganesh.com/reports"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-white/20 bg-white/10 px-2.5 py-1 text-white transition hover:border-[#f4ca74] hover:bg-white/20"
                  >
                    Personalised Reports →
                  </a>
                  <AppLink
                    href="/panchang/today/"
                    className="rounded border border-white/20 bg-white/10 px-2.5 py-1 text-white transition hover:border-[#f4ca74] hover:bg-white/20"
                  >
                    Griha Pravesh Muhurat →
                  </AppLink>
                  <AppLink
                    href="/horoscope/"
                    className="rounded border border-white/20 bg-white/10 px-2.5 py-1 text-white transition hover:border-[#f4ca74] hover:bg-white/20"
                  >
                    Horoscope →
                  </AppLink>
                </div>
              </div>
            </section>
          </article>

          {/* RIGHT SIDEBAR */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            {/* 1. Get In Touch Lead Card (matching screenshot) */}
            <div className="rounded-2xl border border-[#e3cfa8] bg-[#f4e7d2] p-5 shadow-sm sm:p-6">
              <h2 className="font-display text-2xl font-bold text-[#4b2509]">Get In Touch</h2>

              {leadSubmitted ? (
                <div className="mt-4 rounded-xl border border-[#c8b28e] bg-[#fffaf2] p-4 text-center">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-[#28a745]" />
                  <p className="mt-2 font-display text-lg font-bold text-[#3f1f08]">
                    Request Received
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5e4733]">
                    Thank you, {leadForm.fullName}. Our {leadForm.service} team will reach out shortly on {leadForm.phone}.
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href="https://acharyaganesh.com/services/astro-vastu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#b5651d] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#985214]"
                    >
                      <span>Explore Service Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setLeadSubmitted(false);
                        setLeadForm({
                          fullName: '',
                          email: '',
                          phone: '',
                          service: 'Astro Vastu',
                          message: ''
                        });
                      }}
                      className="text-xs font-semibold text-[#7b5d3f] underline cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="mt-4 space-y-3.5" noValidate>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="blog-lead-name" className="mb-1 block text-xs font-semibold text-[#4b2509]">
                        Full name *
                      </label>
                      <input
                        id="blog-lead-name"
                        type="text"
                        required
                        placeholder="Enter name"
                        value={leadForm.fullName}
                        onChange={(e) => setLeadForm((p) => ({ ...p, fullName: e.target.value }))}
                        className="w-full rounded-lg border border-[#dfd0b8] bg-[#fffaf2] px-3 py-2 text-xs text-[#2c2520] placeholder:text-[#9c8770] focus:border-[#b5651d] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="blog-lead-email" className="mb-1 block text-xs font-semibold text-[#4b2509]">
                        Email address
                      </label>
                      <input
                        id="blog-lead-email"
                        type="email"
                        placeholder="Enter mail"
                        value={leadForm.email}
                        onChange={(e) => setLeadForm((p) => ({ ...p, email: e.target.value }))}
                        className="w-full rounded-lg border border-[#dfd0b8] bg-[#fffaf2] px-3 py-2 text-xs text-[#2c2520] placeholder:text-[#9c8770] focus:border-[#b5651d] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="blog-lead-phone" className="mb-1 block text-xs font-semibold text-[#4b2509]">
                        Phone number *
                      </label>
                      <input
                        id="blog-lead-phone"
                        type="tel"
                        required
                        placeholder="Enter Phone"
                        value={leadForm.phone}
                        onChange={(e) => setLeadForm((p) => ({ ...p, phone: e.target.value }))}
                        className="w-full rounded-lg border border-[#dfd0b8] bg-[#fffaf2] px-3 py-2 text-xs text-[#2c2520] placeholder:text-[#9c8770] focus:border-[#b5651d] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="blog-lead-service" className="mb-1 block text-xs font-semibold text-[#4b2509]">
                        Service
                      </label>
                      <select
                        id="blog-lead-service"
                        value={leadForm.service}
                        onChange={(e) => setLeadForm((p) => ({ ...p, service: e.target.value }))}
                        className="w-full rounded-lg border border-[#dfd0b8] bg-[#fffaf2] px-2.5 py-2 text-xs text-[#2c2520] focus:border-[#b5651d] focus:outline-none"
                      >
                        {SIDEBAR_SERVICE_OPTIONS.map((srv) => (
                          <option key={srv} value={srv}>
                            {srv}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="blog-lead-message" className="mb-1 block text-xs font-semibold text-[#4b2509]">
                      Message
                    </label>
                    <textarea
                      id="blog-lead-message"
                      rows={3}
                      placeholder="Write your message here..."
                      value={leadForm.message}
                      onChange={(e) => setLeadForm((p) => ({ ...p, message: e.target.value }))}
                      className="w-full rounded-lg border border-[#dfd0b8] bg-[#fffaf2] px-3 py-2 text-xs text-[#2c2520] placeholder:text-[#9c8770] focus:border-[#b5651d] focus:outline-none"
                    />
                  </div>

                  {leadError && <p className="text-xs font-semibold text-[#8d1d24]">{leadError}</p>}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#b46f18] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#975a0e] cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Submit</span>
                  </button>
                </form>
              )}
            </div>

            {/* 2. AUTHOR Card (matching screenshot) */}
            <div className="rounded-2xl border border-[#e3cfa8] bg-[#f8efe0] p-6 text-center shadow-sm">
              <img
                src={MAIN_DOOR_BLOG_META.authorImage}
                alt={MAIN_DOOR_BLOG_META.authorName}
                width={84}
                height={84}
                className="mx-auto h-20 w-20 rounded-full border-2 border-[#d4b078] bg-[#fffaf2] object-cover object-top"
              />
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8d4910]">
                Author
              </p>
              <h3 className="mt-0.5 font-display text-xl font-bold text-[#4b2509]">
                {MAIN_DOOR_BLOG_META.authorName}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#5a3b20]">
                {MAIN_DOOR_BLOG_META.authorRole}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#674e38]">
                {MAIN_DOOR_BLOG_META.authorBio}
              </p>

              <div className="mt-4 flex items-center justify-center gap-2.5">
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hanish Bagga LinkedIn"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d9c29e] bg-[#fffaf2] text-[#6b4423] transition hover:border-[#b5651d] hover:text-[#b5651d]"
                >
                  <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/officialacharyaganesh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Acharya Ganesh Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d9c29e] bg-[#fffaf2] text-[#6b4423] transition hover:border-[#b5651d] hover:text-[#b5651d]"
                >
                  <Share2 className="h-3.5 w-3.5" />
                </a>
                <a
                  href={MAIN_DOOR_BLOG_META.authorProfileHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center rounded-full border border-[#d9c29e] bg-[#fffaf2] px-3 text-xs font-semibold text-[#6b1e23] transition hover:border-[#b5651d] hover:bg-[#b5651d] hover:text-white"
                >
                  View profile
                </a>
              </div>
            </div>

            {/* 3. Sticky Conversion Card: Direct Links to High-Conversion Pages */}
            <div className="lg:sticky lg:top-[178px]">
              <div className="rounded-xl border border-[#cfa053]/75 bg-gradient-to-b from-[#4f1519] to-[#2e0a0d] p-4 text-[#fff8ed] shadow-lg sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#f4cb77]">
                    High-Impact Services
                  </p>
                  <Sparkles className="h-3.5 w-3.5 text-[#f4cb77]" />
                </div>
                <h3 className="mt-1 font-display text-lg font-bold leading-snug text-white">
                  Turn Vastu Insights Into Practical Home Alignment
                </h3>

                <div className="mt-3 space-y-1.5">
                  <a
                    href="https://acharyaganesh.com/services/astro-vastu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:border-[#f4cb77]/60 hover:bg-white/20"
                  >
                    <span>Astro Vastu Home Audit</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#f4cb77]" />
                  </a>
                  <a
                    href="https://acharyaganesh.com/services/wealth-astrology"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:border-[#f4cb77]/60 hover:bg-white/20"
                  >
                    <span>Wealth &amp; Property Astrology</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#f4cb77]" />
                  </a>
                  <a
                    href="https://acharyaganesh.com/reports"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:border-[#f4cb77]/60 hover:bg-white/20"
                  >
                    <span>Personalised Written Reports</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#f4cb77]" />
                  </a>
                  <AppLink
                    href="/#services-offered"
                    className="flex items-center justify-between rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:border-[#f4cb77]/60 hover:bg-white/20"
                  >
                    <span>Explore All Services</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#f4cb77]" />
                  </AppLink>
                </div>

                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#e5a93c] to-[#f4ca74] px-3.5 py-2 text-xs font-bold text-[#331305] shadow transition hover:brightness-105 cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Book Consultation With Experts</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Blogs Grid (matching screenshot bottom section) */}
      <section className="border-t border-[#ebd9be] bg-[#faf5ec] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="text-center font-display text-3xl font-bold text-[#8b4513] sm:text-4xl">
            Related Blogs
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {RELATED_BLOGS.map((post) => (
              <a
                key={post.title}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#e5d3b7] bg-[#f8efe0] shadow-sm transition hover:-translate-y-0.5 hover:border-[#c9954c] hover:shadow-md"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute left-3 top-3 rounded bg-[#a45c17] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-white uppercase">
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-lg font-bold leading-snug text-[#4b2509] transition group-hover:text-[#8d1d24]">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5c4836] sm:text-sm">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#e5d3b7] pt-3 text-[11px] font-semibold tracking-wider text-[#6e4f34]">
                    <span>
                      By <strong className="text-[#4b2509]">{post.author}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#8d1d24]">
                      <span>Explore</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
