import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  Flame,
  MapPin,
  Moon,
  Search,
  ShieldAlert,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  X,
  XCircle,
  ZoomIn
} from 'lucide-react';
import hanishPortrait from '../../assets/images/regenerated_image_1787726256429.png';
import { ZODIAC_HOROSCOPES, getPeriodHref } from '../../data/horoscopeData';
import {
  ChoghadiyaSlot,
  PANCHANG_LOCATIONS,
  PanchangLocation,
  getDailyChoghadiya,
  getPanchangActivityGuides,
  getPanchangSnapshot,
  searchPanchangLocations
} from '../../data/panchangData';
import { BreadcrumbItem } from '../../data/seoRoutes';
import { AppLink } from '../AppLink';
import { Breadcrumbs } from '../Breadcrumbs';
import { SacredMandalaAccent } from '../SacredMandalaAccent';
import { SolarLunarArcDial } from '../SolarLunarArcDial';

interface PanchangPageProps {
  mode: 'hub' | 'today';
  onOpenBooking: () => void;
}

type ChoghadiyaPeriodTab = 'day' | 'night';
type ChoghadiyaFilterTab = 'all' | 'auspicious' | 'travel';

export const PanchangPage: React.FC<PanchangPageProps> = ({ mode, onOpenBooking }) => {
  const [selectedLocationId, setSelectedLocationId] = useState<string>('new-delhi');
  const [cityInputValue, setCityInputValue] = useState<string>('New Delhi, Delhi NCR');
  const [hasTypedCityQuery, setHasTypedCityQuery] = useState<boolean>(false);
  const [isCitySuggestionsOpen, setIsCitySuggestionsOpen] = useState<boolean>(false);
  const [highlightedCityIndex, setHighlightedCityIndex] = useState<number>(0);

  const [selectedActivityId, setSelectedActivityId] = useState<string>('business');
  const [choghadiyaPeriod, setChoghadiyaPeriod] = useState<ChoghadiyaPeriodTab>('day');
  const [choghadiyaFilter, setChoghadiyaFilter] = useState<ChoghadiyaFilterTab>('all');
  const [isPatrikaZoomed, setIsPatrikaZoomed] = useState(false);

  const cityComboboxRef = useRef<HTMLDivElement>(null);
  const cityInputRef = useRef<HTMLInputElement>(null);

  const currentLocation =
    PANCHANG_LOCATIONS.find((loc) => loc.id === selectedLocationId) || PANCHANG_LOCATIONS[0];

  const citySuggestions = searchPanchangLocations(
    hasTypedCityQuery ? cityInputValue : '',
    10
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        cityComboboxRef.current &&
        !cityComboboxRef.current.contains(event.target as Node)
      ) {
        setIsCitySuggestionsOpen(false);
        setHasTypedCityQuery(false);
        setCityInputValue(`${currentLocation.name}, ${currentLocation.state}`);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [currentLocation.name, currentLocation.state]);

  useEffect(() => {
    if (!isPatrikaZoomed) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPatrikaZoomed(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPatrikaZoomed]);

  const handleSelectCity = (loc: PanchangLocation) => {
    setSelectedLocationId(loc.id);
    setCityInputValue(`${loc.name}, ${loc.state}`);
    setHasTypedCityQuery(false);
    setIsCitySuggestionsOpen(false);
    setHighlightedCityIndex(0);
  };

  const handleClearCityInput = () => {
    setCityInputValue('');
    setHasTypedCityQuery(true);
    setIsCitySuggestionsOpen(true);
    setHighlightedCityIndex(0);
    cityInputRef.current?.focus();
  };

  const handleCityInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isCitySuggestionsOpen) {
        setIsCitySuggestionsOpen(true);
        setHighlightedCityIndex(0);
      } else if (citySuggestions.length > 0) {
        setHighlightedCityIndex((prev) => (prev + 1) % citySuggestions.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (isCitySuggestionsOpen && citySuggestions.length > 0) {
        setHighlightedCityIndex(
          (prev) => (prev - 1 + citySuggestions.length) % citySuggestions.length
        );
      }
    } else if (e.key === 'Enter') {
      if (isCitySuggestionsOpen && citySuggestions.length > 0) {
        e.preventDefault();
        const chosen = citySuggestions[highlightedCityIndex] || citySuggestions[0];
        if (chosen) {
          handleSelectCity(chosen);
        }
      }
    } else if (e.key === 'Escape') {
      setIsCitySuggestionsOpen(false);
      setHasTypedCityQuery(false);
      setCityInputValue(`${currentLocation.name}, ${currentLocation.state}`);
      cityInputRef.current?.blur();
    }
  };

  const panchang = getPanchangSnapshot(selectedLocationId);
  const choghadiya = getDailyChoghadiya(selectedLocationId);
  const activityGuides = getPanchangActivityGuides(panchang, choghadiya);
  const activeGuide =
    activityGuides.find((item) => item.id === selectedActivityId) || activityGuides[0];

  const rawSlots: ChoghadiyaSlot[] =
    choghadiyaPeriod === 'day' ? choghadiya.daySlots : choghadiya.nightSlots;

  const filteredSlots = rawSlots.filter((slot) => {
    if (choghadiyaFilter === 'auspicious') {
      return slot.quality === 'best' || slot.quality === 'good';
    }
    if (choghadiyaFilter === 'travel') {
      return slot.name === 'Char' || slot.name === 'Amrit';
    }
    return true;
  });

  const breadcrumbs: BreadcrumbItem[] =
    mode === 'today'
      ? [
          { label: 'Home', href: '/' },
          { label: 'Panchang', href: '/panchang/' },
          { label: 'Today', href: '/panchang/today/' }
        ]
      : [
          { label: 'Home', href: '/' },
          { label: 'Panchang', href: '/panchang/' }
        ];

  return (
    <div className="bg-[#fbf7ef] text-[#2a1d17]">
      {/* Dawn Sindoor & Copper-Gold Temple Almanac Hero (Distinct from Midnight Navy Horoscope Hero) */}
      <section className="relative bg-gradient-to-br from-[#4d0f10] via-[#6e1a13] to-[#2c0b09] border-b border-[#d4a24c]">
        {/* Clipped Background Radiating Surya Sunrise Mandala Geometry */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-16 -top-16 text-[#f8cf7a] opacity-25">
            <SacredMandalaAccent className="w-[380px] h-[380px]" />
          </div>
          <svg
            viewBox="0 0 1440 340"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-50"
            fill="none"
          >
            <defs>
              <radialGradient id="panchangSunriseWash" cx="76%" cy="22%" r="46%">
                <stop offset="0%" stopColor="#ffcf6b" stopOpacity="0.34" />
                <stop offset="55%" stopColor="#b84a20" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#2c0b09" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="1440" height="340" fill="url(#panchangSunriseWash)" />
            <circle cx="1140" cy="94" r="145" stroke="#f5ce7c" strokeOpacity="0.24" strokeWidth="1" strokeDasharray="5 7" />
            <circle cx="1140" cy="94" r="215" stroke="#e4a94f" strokeOpacity="0.14" strokeWidth="1" />
            <path d="M0 292 Q 720 220 1440 292" stroke="#f2c872" strokeOpacity="0.22" strokeWidth="1" />
          </svg>
        </div>

        <div className="relative z-10 max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-9 pb-7 space-y-6">
          <Breadcrumbs items={breadcrumbs} variant="dark" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#fce09b] mb-2.5">
                <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  पञ्चाङ्ग · {panchang.vikramSamvat} · {panchang.hinduMonth}, {panchang.paksha}
                </span>
              </p>

              <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#fffcf5] leading-[1.13] [text-wrap:balance]">
                {mode === 'today'
                  ? `Today’s Vedic Panchang — ${panchang.dateFormatted}`
                  : 'Sacred Vedic Panchang, Choghadiya & Muhurat Almanac'}
              </h1>

              <p className="mt-3 text-sm sm:text-base text-[#f6e8d4] leading-relaxed max-w-2xl">
                {panchang.fullDateHeading} · Live city-calibrated Tithi, Nakshatra, Yoga, Karana, Day &amp; Night Choghadiya, and Auspicious Muhurat curated by Acharya Ganesh.
              </p>
            </div>

            {/* Searchable City Autocomplete Input & Dedicated Mode Switch */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 self-start lg:self-auto w-full sm:w-auto">
              <div ref={cityComboboxRef} className="relative w-full sm:w-[295px]">
                <div className="flex items-center gap-2 rounded-xl border border-[#dfb164]/80 bg-[#2d0b0a]/95 px-3 py-2 text-xs text-[#fff8e9] shadow-sm focus-within:border-[#fae091] focus-within:ring-1 focus-within:ring-[#fae091]/60">
                  <MapPin className="w-4 h-4 text-[#f8d47c] shrink-0" aria-hidden="true" />
                  <label htmlFor="panchang-city-search" className="font-semibold text-[#f8d47c] whitespace-nowrap shrink-0">
                    City:
                  </label>
                  <input
                    ref={cityInputRef}
                    id="panchang-city-search"
                    type="text"
                    role="combobox"
                    aria-autocomplete="list"
                    aria-expanded={isCitySuggestionsOpen}
                    aria-controls="panchang-city-suggestions"
                    aria-activedescendant={
                      isCitySuggestionsOpen && citySuggestions[highlightedCityIndex]
                        ? `city-option-${citySuggestions[highlightedCityIndex].id}`
                        : undefined
                    }
                    placeholder="Type city name (e.g. New Delhi)"
                    value={cityInputValue}
                    onFocus={(e) => {
                      setIsCitySuggestionsOpen(true);
                      setHighlightedCityIndex(0);
                      e.currentTarget.select();
                    }}
                    onChange={(e) => {
                      setCityInputValue(e.target.value);
                      setHasTypedCityQuery(true);
                      setIsCitySuggestionsOpen(true);
                      setHighlightedCityIndex(0);
                    }}
                    onKeyDown={handleCityInputKeyDown}
                    className="w-full min-w-0 bg-transparent font-semibold text-[#fff8e9] placeholder-[#cbb497] focus:outline-none py-0.5"
                  />
                  {cityInputValue ? (
                    <button
                      type="button"
                      onClick={handleClearCityInput}
                      aria-label="Clear city search"
                      className="inline-flex h-5 w-5 items-center justify-center rounded-md text-[#e7cda1] hover:bg-white/10 hover:text-[#fffcf4] cursor-pointer shrink-0"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <Search className="w-3.5 h-3.5 text-[#cbb497] shrink-0" aria-hidden="true" />
                  )}
                </div>

                {isCitySuggestionsOpen && (
                  <div
                    id="panchang-city-suggestions"
                    role="listbox"
                    aria-label="Matching Indian cities"
                    className="absolute left-0 right-0 top-full mt-2 z-40 max-h-72 overflow-y-auto rounded-xl border border-[#cfa053] bg-[#2a0909] py-1.5 shadow-[0_18px_38px_-10px_rgba(20,4,4,0.7)]"
                  >
                    <div className="px-3 py-1.5 border-b border-[#cfa053]/25 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e7c888]">
                      <span>{hasTypedCityQuery ? 'Matching Cities' : 'Popular Cities — Type to Search'}</span>
                      <span>{citySuggestions.length} shown</span>
                    </div>

                    {citySuggestions.length > 0 ? (
                      citySuggestions.map((loc, idx) => {
                        const isSelected = loc.id === selectedLocationId;
                        const isHighlighted = idx === highlightedCityIndex;
                        return (
                          <button
                            key={loc.id}
                            id={`city-option-${loc.id}`}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onMouseEnter={() => setHighlightedCityIndex(idx)}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              handleSelectCity(loc);
                            }}
                            className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                              isHighlighted
                                ? 'bg-[#5c1614] text-[#fffcf4]'
                                : 'text-[#f6e8d4] hover:bg-[#49110f]'
                            }`}
                          >
                            <span className="min-w-0 truncate">
                              <strong className="font-semibold text-[#fff8e9]">{loc.name}</strong>
                              <span className="text-[#d9bfa1]">, {loc.state}</span>
                            </span>
                            {isSelected && (
                              <Check className="w-3.5 h-3.5 text-[#f8d47c] shrink-0" aria-hidden="true" />
                            )}
                          </button>
                        );
                      })
                    ) : (
                      <div className="px-3.5 py-3 text-xs text-[#e9d2b5]">
                        No exact city match for “{cityInputValue.trim()}”. Try typing a major nearby city such as{' '}
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            handleSelectCity(PANCHANG_LOCATIONS[0]);
                          }}
                          className="font-semibold text-[#fae091] underline cursor-pointer"
                        >
                          New Delhi
                        </button>
                        , Jaipur, Lucknow, or Mumbai.
                      </div>
                    )}
                  </div>
                )}
              </div>

              {mode === 'hub' ? (
                <AppLink
                  href="/panchang/today/"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#b57b1d] bg-gradient-to-b from-[#fae091] via-[#e6b34d] to-[#c98b24] hover:brightness-105 px-4 py-2.5 text-xs font-bold text-[#460709] whitespace-nowrap shrink-0 transition-all"
                >
                  <span>Today’s Focused View</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </AppLink>
              ) : (
                <AppLink
                  href="/panchang/"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#dfb164]/75 bg-[#39100f]/90 hover:bg-[#4b1614] px-4 py-2.5 text-xs font-semibold text-[#fce09b] whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Full Almanac Overview</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </AppLink>
              )}
            </div>
          </div>

          {/* Operational Sunrise & Key Muhurat Ribbon (Hairline Ledger Strip) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 rounded-xl border border-[#d4a24c]/55 bg-[#290908]/75 divide-y sm:divide-y-0 sm:divide-x divide-[#d4a24c]/30 backdrop-blur-xs">
            <div className="px-4 py-3 flex items-center gap-3">
              <Sunrise className="w-4 h-4 text-[#f9cb67] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-[11px] font-medium text-[#e9d2b5]">Sunrise (सूर्योदय)</span>
                <span className="block text-sm font-bold text-[#fffcf5] tabular-nums">{panchang.sunrise}</span>
              </div>
            </div>

            <div className="px-4 py-3 flex items-center gap-3">
              <Sunset className="w-4 h-4 text-[#f09b59] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-[11px] font-medium text-[#e9d2b5]">Sunset (सूर्यास्त)</span>
                <span className="block text-sm font-bold text-[#fffcf5] tabular-nums">{panchang.sunset}</span>
              </div>
            </div>

            <div className="px-4 py-3 flex items-center gap-3">
              <Moon className="w-4 h-4 text-[#f3d9a4] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-[11px] font-medium text-[#e9d2b5]">Moonrise (चन्द्रोदय)</span>
                <span className="block text-sm font-bold text-[#fffcf5] tabular-nums">{panchang.moonrise}</span>
              </div>
            </div>

            <div className="px-4 py-3 flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#7ee0b4] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-[11px] font-medium text-[#c8edd9]">Abhijit (अभिजित)</span>
                <span className="block text-sm font-bold text-[#fffcf5] tabular-nums truncate">
                  {panchang.abhijitMuhurat}
                </span>
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 px-4 py-3 flex items-center gap-3">
              <ShieldAlert className="w-4 h-4 text-[#f59ea5] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-[11px] font-medium text-[#f5cdd1]">Rahu Kaal (राहु काल)</span>
                <span className="block text-sm font-bold text-[#fffcf5] tabular-nums truncate">
                  {panchang.rahuKaal}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Panchang Almanac Canvas */}
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        {/* Interactive Engagement Section 1: Plan Your Day Muhurat Activity Finder */}
        <section
          aria-labelledby="activity-muhurat-heading"
          className="rounded-2xl border border-[#d6b37c] bg-[#fffdf8] p-5 sm:p-6 shadow-[0_12px_30px_-18px_rgba(92,38,16,0.18)] space-y-5"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#ebdcc3]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d4b12]">
                मुहूर्त मार्गदर्शक · Interactive Activity Finder
              </p>
              <h2
                id="activity-muhurat-heading"
                className="font-serif-display text-2xl sm:text-[1.7rem] font-bold text-[#4a0d10] mt-0.5 [text-wrap:balance]"
              >
                What Are You Planning Today in {currentLocation.name}?
              </h2>
            </div>

            {/* Interactive Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Select activity for today's Muhurat timing"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#e3cfb0] bg-[#f7efe0] p-1.5"
            >
              {activityGuides.map((guide) => {
                const isActive = guide.id === activeGuide.id;
                return (
                  <button
                    key={guide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedActivityId(guide.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#631413] text-[#fffcf4] shadow-xs'
                        : 'text-[#4d3726] hover:bg-[#efe0c8] hover:text-[#350d0c]'
                    }`}
                  >
                    {guide.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl border border-[#8cc5ac] bg-[#eef8f3] p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0e523d]">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Best Window Today</span>
                </span>
                <p className="text-sm font-bold text-[#073325]">{activeGuide.primaryWindowLabel}</p>
                <p className="text-base font-extrabold text-[#063a2a] tabular-nums">
                  {activeGuide.primaryWindowTime}
                </p>
              </div>

              <div className="rounded-xl border border-[#dfc18f] bg-[#fdf7ea] p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#88510f]">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Secondary Support</span>
                </span>
                <p className="text-sm font-bold text-[#3f240a]">{activeGuide.choghadiyaPreference}</p>
                <p className="text-xs font-semibold text-[#5e3a16] tabular-nums">
                  {activeGuide.secondaryWindow}
                </p>
              </div>

              <div className="rounded-xl border border-[#df9ea6] bg-[#fdf0f2] p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#7c1d26]">
                  <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Caution / Avoid</span>
                </span>
                <p className="text-xs font-bold text-[#520b12] tabular-nums leading-snug">
                  {activeGuide.avoidWindow}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between gap-3 rounded-xl border border-[#e5d2b2] bg-[#faf3e4] p-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#6e121b]">
                  {activeGuide.hindiTag} · Jyotish Advisory
                </p>
                <p className="mt-1 text-xs sm:text-[13px] text-[#3d2d20] leading-relaxed">
                  {activeGuide.guidance}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#b57b1d] bg-gradient-to-b from-[#fae091] via-[#e6b34d] to-[#c98b24] hover:brightness-105 px-4 py-2 text-xs font-bold text-[#460709] cursor-pointer whitespace-nowrap transition-all"
              >
                <span>Check Personal Kundli Muhurat</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* Core Panchang Grid: Five Limbs + Dawn Surya Dial + Shubh/Ashubh Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Five Limbs + Dawn Sky Dome */}
          <section
            aria-labelledby="five-limbs-heading"
            className="lg:col-span-7 rounded-2xl border border-[#d6b37c] bg-[#fffdf9] p-5 sm:p-6 shadow-[0_14px_34px_-18px_rgba(92,38,16,0.16)] space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#ead9bd]">
              <div>
                <h2 id="five-limbs-heading" className="font-serif-display text-2xl font-bold text-[#4a0d10]">
                  Core Five Limbs (पञ्चाङ्ग)
                </h2>
                <p className="text-xs text-[#5b4736] mt-0.5">
                  Calibrated for <strong className="text-[#4a0d10]">{currentLocation.name}</strong> ·{' '}
                  {panchang.weekday} ({panchang.ritu})
                </p>
              </div>
              <span className="text-xs font-bold text-[#6e1a13]">
                {panchang.shakaSamvat}
              </span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
              <div className="rounded-xl border border-[#e3cfa8] bg-[#fffaf2] hover:border-[#b98735] p-3.5 transition-colors">
                <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6e1a13] mb-1.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#f5e3c6] text-[#7a3b0e]">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span>तिथि · Tithi</span>
                </dt>
                <dd className="font-bold text-[#22150e] tabular-nums">{panchang.tithi}</dd>
                <dd className="text-xs text-[#594636] mt-1 leading-relaxed">{panchang.tithiDetails}</dd>
              </div>

              <div className="rounded-xl border border-[#e3cfa8] bg-[#fffaf2] hover:border-[#b98735] p-3.5 transition-colors">
                <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6e1a13] mb-1.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#f5e3c6] text-[#7a3b0e]">
                    <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span>नक्षत्र · Nakshatra</span>
                </dt>
                <dd className="font-bold text-[#22150e] tabular-nums">{panchang.nakshatra}</dd>
                <dd className="text-xs text-[#594636] mt-1 leading-relaxed">{panchang.nakshatraDetails}</dd>
              </div>

              <div className="rounded-xl border border-[#e3cfa8] bg-[#fffaf2] hover:border-[#b98735] p-3.5 transition-colors">
                <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6e1a13] mb-1.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#f5e3c6] text-[#7a3b0e]">
                    <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span>योग · Yoga</span>
                </dt>
                <dd className="font-bold text-[#22150e]">{panchang.yoga}</dd>
                <dd className="text-xs text-[#594636] mt-1 leading-relaxed">{panchang.yogaDetails}</dd>
              </div>

              <div className="rounded-xl border border-[#e3cfa8] bg-[#fffaf2] hover:border-[#b98735] p-3.5 transition-colors">
                <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6e1a13] mb-1.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#f5e3c6] text-[#7a3b0e]">
                    <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span>करण · Karana</span>
                </dt>
                <dd className="font-bold text-[#22150e] tabular-nums">{panchang.karana}</dd>
                <dd className="text-xs text-[#594636] mt-1 leading-relaxed">{panchang.karanaDetails}</dd>
              </div>
            </dl>

            {/* Warm Sandhya-Crimson Surya–Chandra Sky-Dome Dial */}
            <SolarLunarArcDial
              theme="sandhya"
              sunrise={panchang.sunrise}
              sunset={panchang.sunset}
              moonrise={panchang.moonrise}
              moonset={panchang.moonset}
              suryaRashi={panchang.suryaRashi}
              chandraRashi={panchang.chandraRashi}
            />

            {/* 4-Column Samvat, Vara & Rashi Metadata Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
              <div className="rounded-xl border border-[#e3cfa8] bg-[#fffaf2] px-3.5 py-2.5">
                <span className="text-[#5d4a39] block">वार · Vara</span>
                <span className="font-bold text-[#4a0d10]">{panchang.weekday}</span>
              </div>
              <div className="rounded-xl border border-[#e3cfa8] bg-[#fffaf2] px-3.5 py-2.5">
                <span className="text-[#5d4a39] block">मास व पक्ष</span>
                <span className="font-bold text-[#4a0d10]">
                  {panchang.hinduMonth} · {panchang.paksha.replace(' Paksha', '')}
                </span>
              </div>
              <div className="rounded-xl border border-[#e3cfa8] bg-[#fffaf2] px-3.5 py-2.5">
                <span className="text-[#5d4a39] block">Surya Rashi</span>
                <span className="font-bold text-[#4a0d10]">{panchang.suryaRashi}</span>
              </div>
              <div className="rounded-xl border border-[#e3cfa8] bg-[#fffaf2] px-3.5 py-2.5">
                <span className="text-[#5d4a39] block">Chandra Rashi</span>
                <span className="font-bold text-[#4a0d10]">{panchang.chandraRashi}</span>
              </div>
            </div>
          </section>

          {/* Auspicious vs Inauspicious Timings */}
          <section aria-labelledby="muhurat-timings-heading" className="lg:col-span-5 flex flex-col gap-5">
            <h2 id="muhurat-timings-heading" className="sr-only">
              Auspicious and Inauspicious Timings
            </h2>

            {/* Auspicious Panel */}
            <div className="rounded-2xl border border-[#82c3aa] bg-[#ebf7f1] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#b1dac7]">
                <h3 className="flex items-center gap-2 font-serif-display text-xl font-bold text-[#083d2c]">
                  <CheckCircle2 className="w-5 h-5 text-[#0b4b38]" aria-hidden="true" />
                  <span>Auspicious Timings (शुभ मुहूर्त)</span>
                </h3>
                <span className="text-[11px] font-bold text-[#0e523d]">Favourable</span>
              </div>

              <dl className="divide-y divide-[#c2e4d4] text-sm">
                <div className="py-2 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#11362a]">Abhijit Muhurat</dt>
                  <dd className="font-bold text-[#063325] tabular-nums">{panchang.abhijitMuhurat}</dd>
                </div>
                <div className="py-2 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#11362a]">Brahma Muhurat</dt>
                  <dd className="font-bold text-[#063325] tabular-nums">{panchang.brahmaMuhurat}</dd>
                </div>
                <div className="py-2 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#11362a]">Amrit Kaal</dt>
                  <dd className="font-bold text-[#063325] tabular-nums">{panchang.amritKaal}</dd>
                </div>
                <div className="py-2 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#11362a]">Vijaya Muhurat</dt>
                  <dd className="font-bold text-[#063325] tabular-nums">{panchang.vijayaMuhurat}</dd>
                </div>
                <div className="py-2 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#11362a]">Godhuli Muhurat</dt>
                  <dd className="font-bold text-[#063325] tabular-nums">{panchang.godhuliMuhurat}</dd>
                </div>
              </dl>
            </div>

            {/* Inauspicious Panel */}
            <div className="rounded-2xl border border-[#db9fa6] bg-[#fcf0f2] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#eac3c8]">
                <h3 className="flex items-center gap-2 font-serif-display text-xl font-bold text-[#520b12]">
                  <XCircle className="w-5 h-5 text-[#7c121c]" aria-hidden="true" />
                  <span>Inauspicious Periods (अशुभ काल)</span>
                </h3>
                <span className="text-[11px] font-bold text-[#7c1d26]">Pause New Starts</span>
              </div>

              <dl className="divide-y divide-[#edd0d4] text-sm">
                <div className="py-2 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#420c11]">Rahu Kaal</dt>
                  <dd className="font-bold text-[#520b12] tabular-nums">{panchang.rahuKaal}</dd>
                </div>
                <div className="py-2 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#420c11]">Yamaganda</dt>
                  <dd className="font-bold text-[#520b12] tabular-nums">{panchang.yamaganda}</dd>
                </div>
                <div className="py-2 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#420c11]">Gulika Kaal</dt>
                  <dd className="font-bold text-[#520b12] tabular-nums">{panchang.gulikaKaal}</dd>
                </div>
              </dl>

              <p className="text-xs text-[#4d1218] pt-1 leading-relaxed">
                <span className="font-bold">Disha Shool (दिशा शूल):</span> {panchang.dishaShool}
              </p>
            </div>
          </section>
        </div>

        {/* Interactive Engagement Section 2: City-Calibrated Day & Night Choghadiya Timetable */}
        <section
          aria-labelledby="choghadiya-heading"
          className="rounded-2xl border border-[#d6b37c] bg-[#fffdf8] p-5 sm:p-6 shadow-[0_14px_34px_-18px_rgba(92,38,16,0.16)] space-y-5"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-[#ebdcc3]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d4b12]">
                दैनिक चौघड़िया सारणी · 8 Day &amp; 8 Night Muhurat Intervals
              </p>
              <h2 id="choghadiya-heading" className="font-serif-display text-2xl sm:text-[1.75rem] font-bold text-[#4a0d10] mt-0.5">
                Today’s Choghadiya for {currentLocation.name}
              </h2>
              <p className="text-xs sm:text-sm text-[#5b4736] mt-1">
                Every interval updates automatically from local Sunrise ({panchang.sunrise}) and Sunset ({panchang.sunset}).
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              {/* Day vs Night Segmented Toggle */}
              <div
                role="tablist"
                aria-label="Choghadiya Day or Night View"
                className="inline-flex items-center gap-1 rounded-xl border border-[#e3cfb0] bg-[#f7efe0] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={choghadiyaPeriod === 'day'}
                  onClick={() => setChoghadiyaPeriod('day')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    choghadiyaPeriod === 'day'
                      ? 'bg-[#631413] text-[#fffcf4] shadow-xs'
                      : 'text-[#4d3726] hover:bg-[#efe0c8]'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Day Choghadiya</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={choghadiyaPeriod === 'night'}
                  onClick={() => setChoghadiyaPeriod('night')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    choghadiyaPeriod === 'night'
                      ? 'bg-[#631413] text-[#fffcf4] shadow-xs'
                      : 'text-[#4d3726] hover:bg-[#efe0c8]'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Night Choghadiya</span>
                </button>
              </div>

              {/* Purpose Filter Buttons */}
              <div
                role="group"
                aria-label="Filter Choghadiya Slots"
                className="inline-flex items-center gap-1 rounded-xl border border-[#e3cfb0] bg-[#f7efe0] p-1"
              >
                {(
                  [
                    { id: 'all', label: 'All 8' },
                    { id: 'auspicious', label: 'Shubh / Amrit / Labh' },
                    { id: 'travel', label: 'Travel' }
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={choghadiyaFilter === item.id}
                    onClick={() => setChoghadiyaFilter(item.id)}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      choghadiyaFilter === item.id
                        ? 'bg-[#fffdf9] text-[#4a0d10] shadow-xs border border-[#d6b37c]'
                        : 'text-[#5b4736] hover:text-[#4a0d10]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {filteredSlots.map((slot) => {
              const isAuspicious = slot.quality === 'best' || slot.quality === 'good';
              const isTravel = slot.quality === 'neutral';
              const cardClasses = isAuspicious
                ? 'border-[#8cc5ac] bg-[#eef8f3]'
                : isTravel
                  ? 'border-[#dfc18f] bg-[#fdf7ea]'
                  : 'border-[#e2b4ba] bg-[#fcf2f3]';
              const labelClasses = isAuspicious
                ? 'text-[#0b4b38]'
                : isTravel
                  ? 'text-[#88510f]'
                  : 'text-[#7c1d26]';

              return (
                <div
                  key={slot.id}
                  className={`rounded-xl border p-4 flex flex-col justify-between gap-2.5 ${cardClasses}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#5b4736] tabular-nums">
                        Slot {String(slot.slotIndex).padStart(2, '0')} · {slot.ruler}
                      </span>
                      <span className={`font-bold whitespace-nowrap ${labelClasses}`}>
                        {slot.qualityLabel}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-serif-display text-lg font-bold text-[#261812]">
                      {slot.name} ({slot.hindiName})
                    </h3>

                    <p className="mt-1 text-sm font-bold text-[#4a0d10] tabular-nums">
                      {slot.timeRange}
                    </p>
                  </div>

                  <p className="text-xs text-[#4a392a] leading-relaxed border-t border-black/10 pt-2">
                    {slot.bestFor}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Daily Hindi Patrika Showcase (आज का पंचांग Image Poster) */}
        <section
          aria-labelledby="daily-patrika-heading"
          className="relative overflow-hidden rounded-2xl border border-[#cfa458] bg-gradient-to-br from-[#fffdf8] via-[#f9efdc] to-[#f1e0c1] p-5 sm:p-7 shadow-[0_14px_34px_-16px_rgba(92,58,20,0.18)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 text-[#9e6b16] opacity-[0.12]"
          >
            <SacredMandalaAccent className="w-72 h-72" />
          </div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Framed Patrika Visual */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <button
                type="button"
                onClick={() => setIsPatrikaZoomed(true)}
                aria-label="Enlarge Acharya Ganesh Aaj Ka Panchang image"
                className="group relative w-full max-w-[330px] overflow-hidden rounded-2xl border-2 border-[#c79948] bg-[#fdfaf3] p-2 shadow-[0_16px_36px_-14px_rgba(74,17,23,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_42px_-14px_rgba(74,17,23,0.38)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6e121b]"
              >
                <div className="relative overflow-hidden rounded-xl border border-[#e3cfa9] bg-[#f4e7cf]">
                  <img
                    src="/assets/aistudio/18_nov.jpg_797e2c23.jpeg"
                    alt="Acharya Ganesh Aaj Ka Panchang — 18 November 2026 Hindi Patrika with Tithi, Nakshatra, Rahu Kaal and Vikram Samvat 2083 details"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[500px] object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-[#cfa053] bg-[#470e10]/90 px-3 py-1.5 text-[11px] font-semibold text-[#fae091] shadow-sm backdrop-blur-xs">
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View Full Patrika</span>
                  </span>
                </div>
              </button>
            </div>

            {/* Editorial Companion Details */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2 border-b border-[#e2cfa9] pb-4">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8d4b12]">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Acharya Ganesh · Daily Hindi Edition</span>
                </p>
                <h2
                  id="daily-patrika-heading"
                  className="font-serif-display text-2xl sm:text-3xl font-bold text-[#6e121b] leading-tight [text-wrap:balance]"
                >
                  आज का पंचांग — Official Daily Patrika Card
                </h2>
                <p className="text-sm text-[#4a392a] leading-relaxed">
                  Save or share today’s traditional Devanagari Panchang patrika curated by{' '}
                  <strong className="text-[#4a1117]">Acharya Ganesh</strong>. Designed for quick morning reference before puja, sankalpa, travel, and family scheduling.
                </p>
              </div>

              {/* Clean Bilingual Quick-Reference Breakdown */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 divide-y divide-[#e6d5b7] text-xs sm:text-[13px] border-b border-[#e6d5b7]">
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#645342]">दिनांक · वार</dt>
                  <dd className="font-bold text-[#4a1117] text-right">18 नवम्बर 2026 · बुधवार</dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#645342]">पक्ष · तिथि</dt>
                  <dd className="font-bold text-[#4a1117] text-right">शुक्ल पक्ष · नवमी</dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#645342]">नक्षत्र · योग</dt>
                  <dd className="font-bold text-[#4a1117] text-right">शतभिषा · ध्रुव</dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#645342]">चंद्र राशि · मास</dt>
                  <dd className="font-bold text-[#4a1117] text-right">कुम्भ · कार्तिक</dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#645342]">सूर्योदय / सूर्यास्त</dt>
                  <dd className="font-bold text-[#4a1117] tabular-nums text-right">06:46 AM / 05:26 PM</dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#645342]">चन्द्रोदय · दिशा शूल</dt>
                  <dd className="font-bold text-[#4a1117] tabular-nums text-right">12:21 PM · उत्तर</dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#8c1d24]">राहु काल</dt>
                  <dd className="font-bold text-[#6e121b] tabular-nums text-right">12:06 PM – 01:26 PM</dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="font-semibold text-[#645342]">अभिजित · सम्वत</dt>
                  <dd className="font-bold text-[#4a1117] text-right">कोई नहीं · 2083 रौद्र</dd>
                </div>
              </dl>

              <p className="text-xs text-[#645342] leading-relaxed">
                <strong className="text-[#4a1117]">Note on Abhijit Muhurat:</strong> In classical Panchang tradition, Abhijit Muhurat is omitted (<span className="font-semibold">कोई नहीं</span>) on Wednesdays when Rahu Kaal falls directly across midday (12:06 – 01:26 PM), keeping major new commencements aligned with morning or late-afternoon Shubh Choghadiya.
              </p>

              {/* Interactive Zoom & Save Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setIsPatrikaZoomed(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#b57b1d] bg-gradient-to-b from-[#fae091] via-[#e6b34d] to-[#c98b24] hover:brightness-105 px-5 py-2.5 text-xs sm:text-sm font-bold text-[#460709] shadow-sm transition-all cursor-pointer whitespace-nowrap"
                >
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  <span>Open Full-Size Patrika</span>
                </button>

                <a
                  href="/assets/aistudio/18_nov.jpg_797e2c23.jpeg"
                  download="acharya-ganesh-aaj-ka-panchang.jpg"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#cfa053] bg-[#fffdf8] hover:bg-[#f6ead3] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#6e121b] transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Save Patrika Image</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Important Daily Notes + Detailed Panchang Significance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section
            aria-labelledby="daily-notes-heading"
            className="lg:col-span-5 rounded-2xl border border-[#d6b37c] bg-[#fffdf8] p-5 sm:p-6 space-y-4"
          >
            <h2 id="daily-notes-heading" className="font-serif-display text-2xl font-bold text-[#4a0d10]">
              Important Daily Notes
            </h2>
            <div className="space-y-3">
              {panchang.importantDailyNotes.map((note) => (
                <div key={note.title} className="rounded-xl border border-[#e3cfa8] bg-[#fffaf2] p-3.5">
                  <h3 className="text-xs font-bold uppercase tracking-[0.11em] text-[#6e121b]">
                    {note.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#31261d] leading-relaxed">{note.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="panchang-significance-heading"
            className="lg:col-span-7 rounded-2xl border border-[#d6b37c] bg-[#fffdf8] p-5 sm:p-6 space-y-4"
          >
            <h2 id="panchang-significance-heading" className="font-serif-display text-2xl font-bold text-[#4a0d10]">
              Detailed Panchang &amp; Vedic Significance
            </h2>
            <div className="space-y-3.5 text-sm sm:text-[15px] text-[#31261d] leading-relaxed max-w-prose">
              {panchang.detailedSignificance.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-[#e5d5bc] flex flex-col sm:flex-row items-center gap-4">
              <img
                src={hanishPortrait}
                alt="Hanish Bagga — Muhurat & Kundli Specialist"
                referrerPolicy="no-referrer"
                className="h-16 w-16 shrink-0 rounded-full border border-[#cfa053] bg-[#470e10] object-cover object-top"
              />
              <div className="flex-1 text-center sm:text-left">
                <p className="text-xs font-bold uppercase tracking-wider text-[#6e121b]">
                  Need a Custom Subh Muhurat?
                </p>
                <p className="text-xs text-[#5d4d3e] mt-0.5 leading-relaxed">
                  Consult Hanish Bagga for marriage, griha pravesh, business launch, or property registration Muhurat matched to your Janma Kundli.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#b57b1d] bg-gradient-to-b from-[#fae091] via-[#e6b34d] to-[#c98b24] px-5 py-2.5 text-xs font-bold text-[#460709] cursor-pointer hover:brightness-105 whitespace-nowrap transition-all"
              >
                <span>Consult Hanish Bagga</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>

        {/* Crawlable 12-Sign Daily Horoscope Strip */}
        <section aria-labelledby="panchang-signs-bridge" className="rounded-2xl border border-[#d6b37c] bg-[#fffdf8] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h2 id="panchang-signs-bridge" className="font-serif-display text-2xl font-bold text-[#4a0d10]">
              Read Today’s Horoscope for Your Rashi
            </h2>
            <AppLink
              href="/horoscope/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6e121b] hover:underline whitespace-nowrap"
            >
              <span>All Horoscope Periods</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
            {ZODIAC_HOROSCOPES.map((sign) => (
              <AppLink
                key={sign.id}
                href={getPeriodHref('Daily', sign.id)}
                className="group flex items-center gap-2.5 rounded-xl border border-[#e3cfa8] bg-[#fffaf1] hover:border-[#b98735] hover:bg-[#f6ead3] px-3 py-2.5 transition-colors"
              >
                <span aria-hidden="true" className="text-lg text-[#7c2418] group-hover:scale-110 transition-transform">
                  {sign.glyph}
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-bold text-[#36281e] truncate">{sign.name}</span>
                  <span className="block text-[10px] text-[#736252] truncate">{sign.vedicName}</span>
                </div>
              </AppLink>
            ))}
          </div>
        </section>
      </div>

      {/* Full-Size Patrika Lightbox Modal */}
      {isPatrikaZoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Acharya Ganesh Aaj Ka Panchang Full View"
          onClick={() => setIsPatrikaZoomed(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#230707]/85 p-4 sm:p-6 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border-2 border-[#d4a24c] bg-[#fdfaf3] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#e5d5bc] bg-[#470e10] px-4 py-3 text-[#fff8e9]">
              <div>
                <p className="text-xs font-bold text-[#f5d384]">आज का पंचांग · Acharya Ganesh</p>
                <p className="text-[11px] text-[#f2dfc4]">18 नवम्बर 2026 · विक्रम सम्वत 2083</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/assets/aistudio/18_nov.jpg_797e2c23.jpeg"
                  download="acharya-ganesh-aaj-ka-panchang.jpg"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#cfa053] bg-[#fff8e9]/10 hover:bg-[#fff8e9]/20 px-3 py-1.5 text-xs font-semibold text-[#fae091]"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Save</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsPatrikaZoomed(false)}
                  aria-label="Close full-size Patrika"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#cfa053]/60 text-[#fff8e9] hover:bg-white/15 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto bg-[#efe2ca] p-3 sm:p-4">
              <img
                src="/assets/aistudio/18_nov.jpg_797e2c23.jpeg"
                alt="Acharya Ganesh Aaj Ka Panchang Full View"
                referrerPolicy="no-referrer"
                className="mx-auto w-full h-auto rounded-xl border border-[#c79948]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
