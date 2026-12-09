import React, { useState } from 'react';

// Only verified Adventist Health India / Medical Trust partner logos should be added here.
// Format when supplied: { id: 'partner-id', name: 'Partner Name', logo: '/images/partners/logo.png' }
const TRUSTED_PARTNERS = Array.from({ length: 6 }, (_, index) => ({
  id: `trusted-partner-pending-${index + 1}`,
  name: 'Logo pending verification',
  logo: null
}));

export default function TrustedPartnersSlideshow({ embedded = false }) {
  const [isTouchPaused, setIsTouchPaused] = useState(false);

  const slideshowContent = (
    <>
      {embedded ? (
        <h3
          id="trusted-partners-heading"
          className="text-xl sm:text-2xl font-extrabold text-navy-900 text-center mb-8"
        >
          Our Trusted Partners
        </h3>
      ) : (
        <h2
          id="trusted-partners-heading"
          className="text-xl sm:text-2xl font-extrabold text-navy-900 text-center mb-8"
        >
          Our Trusted Partners
        </h2>
      )}

      <div className="relative">
          {/* Subtle edge fades on white background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-white to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-white to-transparent z-10"
          />

          <div
            className={`marquee-container overflow-x-auto overflow-y-hidden touch-pan-x [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden py-2 ${
              isTouchPaused ? 'is-paused' : ''
            }`}
            onTouchStart={() => setIsTouchPaused(true)}
            onTouchEnd={() => setIsTouchPaused(false)}
            onTouchCancel={() => setIsTouchPaused(false)}
          >
            <div className="animate-marquee items-center">
              {[0, 1].map((duplicatePass) => (
                <div
                  key={duplicatePass}
                  aria-hidden={duplicatePass === 1}
                  className="flex items-center shrink-0"
                >
                  {TRUSTED_PARTNERS.map((partner) => (
                    <div
                      key={`${duplicatePass}-${partner.id}`}
                      className="px-5 sm:px-8 shrink-0 flex items-center justify-center"
                    >
                      {partner.logo ? (
                        <img
                          src={partner.logo}
                          alt={partner.name}
                          className="h-12 sm:h-14 w-auto max-w-[180px] object-contain select-none"
                          loading="lazy"
                        />
                      ) : (
                        <div className="h-12 sm:h-14 px-6 rounded-lg border border-dashed border-slate-300/90 bg-slate-50/70 flex items-center justify-center">
                          <span className="text-xs font-medium text-slate-500 whitespace-nowrap select-none">
                            Logo pending verification
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
        </div>
      </div>
    </>
  );

  if (embedded) {
    return slideshowContent;
  }

  return (
    <section
      aria-labelledby="trusted-partners-heading"
      className="bg-white border-b border-slate-200 py-10 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {slideshowContent}
      </div>
    </section>
  );
}
