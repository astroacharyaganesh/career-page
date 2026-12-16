import React, { useRef } from 'react';
import { DEFAULT_ABOUT_PAGE_DATA } from '../../data/aboutPageData';
import { ScrollProgressThread, ScrollReveal } from '../ScrollReveal';
import { MainDoorVastuHeroSection } from '../services/MainDoorVastuHeroSection';
import {
  AstroVastuServiceHighlightSection,
  WhatWeCheckMainEntranceSection
} from '../services/AstroVastuServiceHighlightSection';
import { EntranceDirectionGuide } from '../services/EntranceDirectionGuide';
import { CopiedAboutBioMethodSection } from '../about/CopiedAboutBioMethodSection';
import { CopiedAboutCoreValuesSection } from '../about/CopiedAboutCoreValuesSection';
import { CopiedAboutVideoTrustSection } from '../about/CopiedAboutVideoTrustSection';
import { CopiedAboutPreBookingFaqSection } from '../about/CopiedAboutPreBookingFaqSection';
import { CopiedAboutKnowHowSection } from '../about/CopiedAboutKnowHowSection';
import { CopiedAboutExpectWheelSection } from '../about/CopiedAboutExpectWheelSection';
import { CopiedAboutJourneyVisionSection } from '../about/CopiedAboutJourneyVisionSection';
import { CopiedAboutLifeAreasSection } from '../about/CopiedAboutLifeAreasSection';
import { AboutImpactAndMediaSection } from '../about/AboutImpactAndMediaSection';
import { AboutClientStoriesSection } from '../about/AboutClientStoriesSection';
import { ContactConnectSection } from '../ContactConnectSection';

interface MainDoorVastuServicePageProps {
  onOpenBooking: () => void;
}

export const MainDoorVastuServicePage: React.FC<MainDoorVastuServicePageProps> = ({
  onOpenBooking
}) => {
  const data = DEFAULT_ABOUT_PAGE_DATA;
  const formFocusRef = useRef<HTMLInputElement>(null);

  const scrollToVarshphalForm = () => {
    const el = document.getElementById('varshphal-booking-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        formFocusRef.current?.focus();
      }, 360);
      return;
    }
    onOpenBooking();
  };

  return (
    <main className="flex-1 bg-[#FDFCF8]">
      <ScrollProgressThread />

      {/* 1. Custom Main Door Vastu Service Hero Section with Transparent Pricing */}
      <MainDoorVastuHeroSection
        whatsappNumber={data.contact.whatsappNumber}
        onOpenBooking={scrollToVarshphalForm}
        formFocusRef={formFocusRef}
      />

      {/* 2. Interactive Check Your Main Door Direction Section (Moved right after Hero) */}
      <section
        id="check-door-direction"
        aria-label="Check your main door direction Vastu effects"
        className="scroll-mt-20 bg-gradient-to-b from-[#FAF2E3] via-[#F7EBDA] to-[#FBF4E5] border-b border-[#D8B476] py-10 sm:py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EntranceDirectionGuide showImage={false} />
        </div>
      </section>

      {/* 3. What We Check in Your Main Entrance (Moved directly below Check Your Main Door Direction) */}
      <WhatWeCheckMainEntranceSection onOpenBooking={scrollToVarshphalForm} />

      {/* 4. Main Door Vastu Highlights & Entrance Guidance */}
      <AstroVastuServiceHighlightSection
        showChecksSection={false}
        onOpenBooking={scrollToVarshphalForm}
      />

      {/* Reused About Page Sections with Varied Architectural Scroll Choreography */}
      <ScrollReveal variant="emerge">
        <CopiedAboutBioMethodSection
          whatsappNumber={data.contact.whatsappNumber}
          onOpenBooking={scrollToVarshphalForm}
          middleSlot={<CopiedAboutCoreValuesSection />}
        />
      </ScrollReveal>

      <ScrollReveal variant="up">
        <CopiedAboutJourneyVisionSection />
      </ScrollReveal>

      <ScrollReveal variant="scale">
        <CopiedAboutLifeAreasSection onOpenBooking={scrollToVarshphalForm} />
      </ScrollReveal>

      <ScrollReveal variant="emerge">
        <CopiedAboutVideoTrustSection onOpenBooking={scrollToVarshphalForm} />
      </ScrollReveal>

      <ScrollReveal variant="up">
        <CopiedAboutPreBookingFaqSection onOpenBooking={scrollToVarshphalForm} />
      </ScrollReveal>

      <ScrollReveal variant="scale">
        <CopiedAboutKnowHowSection onOpenBooking={scrollToVarshphalForm} />
      </ScrollReveal>

      <ScrollReveal variant="emerge">
        <CopiedAboutExpectWheelSection onOpenBooking={scrollToVarshphalForm} />
      </ScrollReveal>

      <ScrollReveal variant="up">
        <AboutImpactAndMediaSection
          data={data.achievements}
          citiesServed={data.contact.citiesServed}
        />
      </ScrollReveal>

      <ScrollReveal variant="emerge">
        <AboutClientStoriesSection
          data={data.testimonials}
          youtubeUrl={data.learning.youtubeUrl}
        />
      </ScrollReveal>

      <ScrollReveal variant="scale">
        <ContactConnectSection contact={data.contact} onOpenBooking={scrollToVarshphalForm} />
      </ScrollReveal>
    </main>
  );
};
