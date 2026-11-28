import React from 'react';
import { DEFAULT_ABOUT_PAGE_DATA } from '../../data/aboutPageData';
import { CopiedAboutHeroSection } from '../about/CopiedAboutHeroSection';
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

interface AboutPageProps {
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenBooking }) => {
  const data = DEFAULT_ABOUT_PAGE_DATA;

  return (
    <main className="flex-1 bg-[#FDFCF8]">
      {/* 1. Hero Section: Hanish Bagga Profile, Expertise Glyphs, Consultation Form & Cosmic Strip */}
      <CopiedAboutHeroSection
        whatsappNumber={data.contact.whatsappNumber}
        onOpenBooking={onOpenBooking}
      />

      {/* 2 & 3 & 4. Who Is Hanish Bagga?, Our Core Values in Every Reading, & Reading Method */}
      <CopiedAboutBioMethodSection
        whatsappNumber={data.contact.whatsappNumber}
        onOpenBooking={onOpenBooking}
        middleSlot={<CopiedAboutCoreValuesSection />}
      />

      {/* 5. Brand Journey (How We Started) & Vision & Mission */}
      <CopiedAboutJourneyVisionSection />

      {/* 6. Our Services & Courses: Real Expertise Across Life Areas */}
      <CopiedAboutLifeAreasSection onOpenBooking={onOpenBooking} />

      {/* 6 & 7. Featured Video (-U90Rct9rPw) & Why People Trust Acharya Ganesh */}
      <CopiedAboutVideoTrustSection onOpenBooking={onOpenBooking} />

      {/* 8. Questions People Ask Before Booking */}
      <CopiedAboutPreBookingFaqSection onOpenBooking={onOpenBooking} />

      {/* 9 & 10. Our Expertise Rooted in Tradition (5 Interactive Tabs + Search) & Reading in 3 Easy Steps */}
      <CopiedAboutKnowHowSection onOpenBooking={onOpenBooking} />

      {/* 11. What to Expect in Every Session & Interactive Planetary Orbit Wheel */}
      <CopiedAboutExpectWheelSection onOpenBooking={onOpenBooking} />

      {/* 11. Proven Impact, Media & Global Reach */}
      <AboutImpactAndMediaSection
        data={data.achievements}
        citiesServed={data.contact.citiesServed}
      />

      {/* 12. Client Stories & Direct Contact */}
      <AboutClientStoriesSection
        data={data.testimonials}
        youtubeUrl={data.learning.youtubeUrl}
      />

      <ContactConnectSection contact={data.contact} onOpenBooking={onOpenBooking} />
    </main>
  );
};
