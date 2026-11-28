import React from 'react';
import { DEFAULT_ABOUT_PAGE_DATA } from '../../data/aboutPageData';
import { CopiedAboutHeroSection } from '../about/CopiedAboutHeroSection';
import { CopiedAboutBioMethodSection } from '../about/CopiedAboutBioMethodSection';
import { CopiedAboutVideoTrustSection } from '../about/CopiedAboutVideoTrustSection';
import { CopiedAboutKnowHowSection } from '../about/CopiedAboutKnowHowSection';
import { CopiedAboutExpectWheelSection } from '../about/CopiedAboutExpectWheelSection';
import { AboutImpactAndMediaSection } from '../about/AboutImpactAndMediaSection';
import { AboutClientStoriesSection } from '../about/AboutClientStoriesSection';
import { AboutFaqSection } from '../about/AboutFaqSection';
import { ContactConnectSection } from '../ContactConnectSection';

interface AboutPageProps {
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenBooking }) => {
  const data = DEFAULT_ABOUT_PAGE_DATA;

  return (
    <main className="flex-1 bg-[#FDFCF8]">
      {/* 1. Hero Section: Hanish Bagga Profile, Expertise Glyphs & Book Your Consultation Form */}
      <CopiedAboutHeroSection
        whatsappNumber={data.contact.whatsappNumber}
        onOpenBooking={onOpenBooking}
      />

      {/* 2 & 3. Who Is Hanish Bagga? & How Hanish Bagga Approaches a Reading */}
      <CopiedAboutBioMethodSection
        whatsappNumber={data.contact.whatsappNumber}
        onOpenBooking={onOpenBooking}
      />

      {/* 4 & 5. Featured Video (-U90Rct9rPw) & Why People Trust Acharya Ganesh */}
      <CopiedAboutVideoTrustSection onOpenBooking={onOpenBooking} />

      {/* 6 & 7. Our Expertise Rooted in Tradition (5 Interactive Tabs) & Reading in 3 Easy Steps */}
      <CopiedAboutKnowHowSection onOpenBooking={onOpenBooking} />

      {/* 8. What to Expect in Every Session & Interactive Planetary Orbit Wheel */}
      <CopiedAboutExpectWheelSection onOpenBooking={onOpenBooking} />

      {/* 9. Proven Impact, Media & Global Reach */}
      <AboutImpactAndMediaSection
        data={data.achievements}
        citiesServed={data.contact.citiesServed}
      />

      {/* 10. Client Stories, FAQs & Direct Contact */}
      <AboutClientStoriesSection
        data={data.testimonials}
        youtubeUrl={data.learning.youtubeUrl}
      />

      <AboutFaqSection data={data.faqs} />

      <ContactConnectSection contact={data.contact} onOpenBooking={onOpenBooking} />
    </main>
  );
};
