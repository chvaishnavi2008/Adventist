import React, { useState, useEffect } from 'react';
import {
  HeartHandshake,
  MapPin,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import Button from '../common/Button';

const OUTREACH_SLIDES = [
  {
    src: '/images/hospitals/jengjal.jpg',
    title: 'Frontier & Tribal Healthcare — Jengjal, Garo Hills',
    caption: 'Delivering emergency medicine, maternal care, and surgical outreach to indigenous communities in Meghalaya.'
  },
  {
    src: '/images/hospitals/jalandhar.jpg',
    title: 'Community Ophthalmology & Sight Restoration — Jalandhar',
    caption: 'Charitable cataract surgeries and rural diagnostic eye camps across Punjab.'
  },
  {
    src: '/images/hospitals/falakata.jpg',
    title: 'Tea Garden & Rural Outreach — Falakata, West Bengal',
    caption: 'Accessible clinical care and mobile health camps serving tea estate and agrarian families.'
  },
  {
    src: '/images/hospitals/aizawl.jpg',
    title: 'Hill-Terrain Medical Mission — Aizawl, Mizoram',
    caption: 'Compassionate hospital and community health services in the mountainous Northeast.'
  }
];

export default function CommunityMissionSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % OUTREACH_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const outreachHighlights = [
    {
      title: "Frontier & Tribal Healthcare",
      location: "Jengjal (Meghalaya) & Falakata (West Bengal)",
      desc: "Delivering modern surgical and trauma interventions in remote forest and tea garden corridors where access to emergency medicine was historically scarce.",
      stat: "Remote Reach"
    },
    {
      title: "Community Ophthalmology & Surgery",
      location: "Ruby Nelson Memorial Hospital (Jalandhar)",
      desc: "Restoring sight to thousands of underprivileged rural citizens through charitable cataract surgeries and regular diagnostic camps across Punjab.",
      stat: "Sight Restoration"
    },
    {
      title: "Maternal & Child Health Mission",
      location: "Mattison Memorial (Hapur) & SDA Hospital (Thanjavur)",
      desc: "Ensuring safe institutional deliveries, newborn intensive care, and nutritional counsel for semi-urban and agrarian families.",
      stat: "Maternal Care"
    },
    {
      title: "Lifestyle Education & Health Seminars",
      location: "Bangalore & Pune Adventist Hospitals",
      desc: "Promoting disease prevention through scientifically backed health workshops, plant-based nutrition, exercise, and stress mitigation.",
      stat: "Preventive Living"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeader
          title="Bridging Healthcare Gaps in Remote Communities"
          subtitle="Honoring our century-long mission: reaching vulnerable populations by overcoming geographical and financial barriers."
        />

        {/* Outreach Narrative Moved Up */}
        <div className="mb-10 rounded-2xl bg-slate-50 border border-slate-200/90 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl text-slate-600 text-sm leading-relaxed">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sdaGreen-50 text-sdaGreen-700 text-xs font-bold uppercase tracking-wider">
              <HeartHandshake className="w-3.5 h-3.5 text-sdaGreen-600" />
              <span>Compassionate Outreach Tradition</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-navy-900 leading-tight">
              "Overcoming financial constraints to serve remote locations."
            </h3>
            <p>
              From the mountainous terrain of Aizawl and Shimla to the tea estates of Falakata and the Garo Hills of Meghalaya, our hospitals function as beacons of hope—offering subsidised care, mobile health camps, and emergency interventions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button to="/community" variant="primary" size="md">
              Explore Community Outreach
            </Button>
            <Button to="/contact" variant="outline" size="md">
              Partner With Our Mission
            </Button>
          </div>
        </div>

        {/* Outreach Photo Slideshow + 4 Outreach Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Left: Outreach Photo Slideshow */}
          <div
            className="lg:col-span-6 relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-navy-950 min-h-[340px] sm:min-h-[380px] group"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {OUTREACH_SLIDES.map((slide, idx) => (
              <div
                key={slide.src}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  idx === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <img
                  src={slide.src}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />
              </div>
            ))}

            <div className="absolute top-3.5 right-3.5 z-20 px-2.5 py-1 rounded-full bg-navy-950/75 text-white text-[11px] font-semibold border border-white/15">
              {activeSlide + 1} / {OUTREACH_SLIDES.length}
            </div>

            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev - 1 + OUTREACH_SLIDES.length) % OUTREACH_SLIDES.length)}
              aria-label="Previous outreach photograph"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-navy-950/70 hover:bg-navy-900 text-white border border-white/20 flex items-center justify-center transition-all shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev + 1) % OUTREACH_SLIDES.length)}
              aria-label="Next outreach photograph"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-navy-950/70 hover:bg-navy-900 text-white border border-white/20 flex items-center justify-center transition-all shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="absolute bottom-0 inset-x-0 z-20 p-5 sm:p-6 space-y-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-sdaAmber-400 block">
                  Outreach Work &amp; Field Missions
                </span>
                <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">
                  {OUTREACH_SLIDES[activeSlide].title}
                </h4>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed">
                  {OUTREACH_SLIDES[activeSlide].caption}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {OUTREACH_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View outreach slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeSlide ? 'w-7 bg-sdaAmber-400' : 'w-2 bg-white/45 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: 4 Outreach Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {outreachHighlights.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sdaGreen-400 hover:bg-white hover:shadow-md transition-all duration-300"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sdaGreen-100 text-sdaGreen-800 mb-2 inline-block">
                  {item.stat}
                </span>
                <h4 className="text-base font-bold text-navy-900 mb-1">
                  {item.title}
                </h4>
                <div className="text-xs font-semibold text-health-700 flex items-center gap-1 mb-2">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span>{item.location}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
