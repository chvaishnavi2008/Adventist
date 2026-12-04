import React from 'react';
import HeroSection from '../components/home/HeroSection';
import TrustIntroSection from '../components/home/TrustIntroSection';
import MissionVisionValuesSection from '../components/home/MissionVisionValuesSection';
import HospitalListingSection from '../components/home/HospitalListingSection';
import LeadershipSection from '../components/home/LeadershipSection';
import OurProfessionalsSection from '../components/home/OurProfessionalsSection';
import CommunityMissionSection from '../components/home/CommunityMissionSection';
import CareersEducationSection from '../components/home/CareersEducationSection';
import NewsStoriesSection from '../components/home/NewsStoriesSection';
import PhotoGallerySection from '../components/home/PhotoGallerySection';
import ContactSection from '../components/home/ContactSection';

export default function HomePage() {
  return (
    <div className="flex-grow">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Introduction to the Medical Trust & Heritage */}
      <TrustIntroSection />

      {/* 3. Mission, Vision and Values */}
      <MissionVisionValuesSection />

      {/* 4. Hospital Directory & Interactive India Location Map (10 Hospitals) */}
      <HospitalListingSection />

      {/* 5. Leadership and Management */}
      <LeadershipSection />

      {/* 7. Our Professionals */}
      <OurProfessionalsSection />

      {/* 8. Community & Mission */}
      <CommunityMissionSection />

      {/* 9. Careers & Education (Featuring College of Nursing Ottapalam) */}
      <CareersEducationSection />

      {/* 10. News & Stories (WP REST API ready) */}
      <NewsStoriesSection />

      {/* 11. Photo Gallery */}
      <PhotoGallerySection />

      {/* 12. Contact Information */}
      <ContactSection />
    </div>
  );
}
