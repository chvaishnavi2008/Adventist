import React from 'react';
import SectionHeader from '../common/SectionHeader';
import Button from '../common/Button';
import HeritageSlideshow from '../common/HeritageSlideshow';

export default function TrustIntroSection() {
  return (
    <section id="about-trust" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader 
          title="Rooted in Faith, Pioneering Wholistic Medicine"
          subtitle="From Battle Creek in 1866 to 10 hospitals and 1 nursing college across India today."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Historical Adventist Heritage Slideshow */}
          <div className="lg:col-span-5">
            <HeritageSlideshow heightClass="h-80 sm:h-96" />
          </div>

          {/* Right Column: Historical Narrative from Reference Source */}
          <div className="lg:col-span-7 space-y-5 text-slate-600 text-base leading-relaxed">
            
            <p>
              <strong className="text-navy-900 font-semibold">The Medical Trust of the Seventh-day Adventists (Adventist Health India)</strong> is an affiliate of the worldwide Seventh-day Adventist Church, which operates more than 700 healthcare institutions globally.
            </p>

            <p>
              The Seventh-day Adventist Church was organized formally in <span className="font-semibold text-navy-900">1863</span>. One of the church's leading founders, <span className="font-semibold text-navy-900">Mrs. Ellen G. White</span>, recognized the profound relationship of physical wellbeing with emotional and spiritual wellbeing. In <span className="font-semibold text-navy-900">1866</span>, under the direction of James and Ellen White, they established a pioneering healthcare center in Battle Creek, Michigan, USA.
            </p>

            <div className="p-4 rounded-xl bg-health-50/70 border-l-4 border-health-600 text-sm text-navy-950 italic">
              "It was one institution that not only treated disease but also taught people how to prevent disease through good nutrition, exercise, and sanitation. It was a place where each person was valued as a creation of God."
            </div>

            <p>
              Within years, under the visionary leadership of <span className="font-semibold text-navy-900">Dr. John Harvey Kellogg</span>, the institution gained international renown. Soon, medical missionary work spread around the world, arriving in India in the early part of the 1900s when missionary doctors established health centres in remote and underserved frontiers.
            </p>

            <p>
              Over the decades, these institutions have stood firm, overcoming financial constraints to provide compassionate, high-quality healthcare. Today, the Southern Asia Division of SDA operates 13 hospitals across the country through two managing trusts: <span className="font-semibold text-navy-900">METAS</span> and <span className="font-semibold text-navy-900">The Medical Trust of the Seventh-day Adventists</span>.
            </p>

            {/* Direct Trust Breakdown */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Button to="/hospitals" variant="primary" size="md">
                View 10 Medical Trust Hospitals
              </Button>
              <Button to="/nursing-college" variant="outline-health" size="md">
                College of Nursing (Ottapalam)
              </Button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
