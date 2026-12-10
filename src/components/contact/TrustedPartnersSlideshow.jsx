import React, { useState } from 'react';

const TRUSTED_PARTNERS = [
  {
    id: 'metas',
    name: 'METAS',
    url: 'https://www.metasofsda.in/',
    logo: '/images/partners/metas.png',
    alt: 'METAS Group of Institutions official logo'
  },
  {
    id: 'adventhealth',
    name: 'AdventHealth',
    url: 'https://www.adventhealth.com/',
    logo: '/images/partners/adventhealth.svg',
    alt: 'AdventHealth official logo'
  },
  {
    id: 'adventist-health-central-california',
    name: 'Adventist Health – Central California',
    url: 'https://www.adventisthealth.org/central-california/',
    logo: '/images/partners/adventist-health-cc.svg',
    alt: 'Adventist Health – Central California official logo'
  },
  {
    id: 'onevoice27',
    name: 'OneVoice27',
    url: 'https://onevoice27.org/',
    logo: '/images/partners/onevoice27.svg',
    alt: 'OneVoice27 official logo'
  }
];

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
            {[0, 1].map((passIndex) => (
              <div
                key={passIndex}
                aria-hidden={passIndex === 1}
                className="flex items-center shrink-0"
              >
                {[0, 1].map((repeatIndex) =>
                  TRUSTED_PARTNERS.map((partner) => {
                    const isDuplicate = passIndex === 1 || repeatIndex === 1;
                    return (
                      <a
                        key={`${passIndex}-${repeatIndex}-${partner.id}`}
                        href={partner.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isDuplicate ? -1 : undefined}
                        aria-label={`${partner.name} — Visit official website (opens in a new tab)`}
                        title={`${partner.name} (${partner.url})`}
                        className="px-7 sm:px-11 py-2 shrink-0 flex items-center justify-center rounded-xl transition-opacity duration-200 hover:opacity-85 focus:outline-none focus:ring-2 focus:ring-health-600 focus:ring-offset-2"
                      >
                        <img
                          src={partner.logo}
                          alt={isDuplicate ? '' : partner.alt}
                          className="h-10 sm:h-12 w-auto object-contain select-none"
                          draggable={false}
                        />
                      </a>
                    );
                  })
                )}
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
