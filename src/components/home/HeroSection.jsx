import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  GraduationCap, 
  ArrowRight,
  Phone
} from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white min-h-[580px] lg:min-h-[660px] flex items-center">
      
      {/* Background High-Impact Healthcare Photography with Balanced Navy Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=2000&q=80" 
          alt="Adventist Healthcare Clinical Setting" 
          className="w-full h-full object-cover object-center opacity-45 lg:opacity-55"
        />
        {/* Directional Navy Gradient: Solid over text on the left, translucent over imagery on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/40 lg:to-navy-950/20" />
        {/* Bottom subtle blend into following section */}
        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-navy-950/80 to-transparent pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Main Hero Text Content */}
          <div className="lg:col-span-8 space-y-6 text-left">
            
            {/* Division & Trust Identity Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-900/90 border border-health-400/40 text-health-200 text-xs font-semibold tracking-wide shadow-sm backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-sdaGreen-400 animate-pulse" />
              <span>The Medical Trust of the Seventh-day Adventists (Adventist Health India)</span>
            </div>

            {/* Exact Required Heading with Elegant Line Breaks */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] xl:text-[58px] font-extrabold tracking-tight text-white leading-[1.14] sm:leading-[1.12]">
              Compassionate healing,<br className="hidden sm:inline" />
              <span className="text-health-300"> 12 communities,</span><br className="hidden md:inline" />
              <span> guided by faith.</span>
            </h1>

            {/* Exact Required Supporting Text */}
            <p className="text-lg sm:text-2xl font-light text-slate-100 leading-relaxed max-w-2xl">
              Where world-class medicine and spiritual care meet.
            </p>

            {/* Secondary Verified Narrative */}
            <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-xl">
              Operating 10 hospitals and 1 premier College of Nursing across India under the Southern Asia Division. Carrying forward over 160 years of wholistic health heritage founded in Battle Creek in 1866.
            </p>

            {/* Exact Required Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link 
                to="/hospitals" 
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-bold bg-health-600 text-white hover:bg-health-500 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <span>Explore Our Hospitals</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link 
                to="/about" 
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm font-semibold border-2 border-white/80 text-white hover:bg-white hover:text-navy-950 transition-all"
              >
                About Our Mission
              </Link>
            </div>

          </div>

          {/* Right Floating Card: Elegant Healthcare Spotlight (Less Dashboard, More Healthcare Gateway) */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-white/20 p-6 sm:p-7 shadow-2xl text-left space-y-5 text-navy-900">
              
              {/* Emblem & Trust Header */}
              <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100">
                <div className="p-2 bg-slate-50 rounded-xl border border-slate-100 shadow-sm shrink-0">
                  <img 
                    src="/images/logo.jpeg" 
                    alt="Adventist Health India Official Emblem" 
                    className="h-11 w-auto object-contain"
                  />
                </div>
                <div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-health-700 bg-health-50 px-2 py-0.5 rounded border border-health-100">
                    Healthcare Network
                  </span>
                  <h3 className="text-navy-950 text-sm font-extrabold mt-0.5 leading-snug">
                    Adventist Health India
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    Southern Asia Division of SDA
                  </p>
                </div>
              </div>

              {/* Three Polished Service Highlights */}
              <div className="space-y-3 text-xs">
                
                <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-health-200 transition-colors">
                  <div className="p-2 bg-health-50 rounded-lg text-health-700 shrink-0 mt-0.5">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-navy-900 text-xs">10 Network Hospitals</div>
                    <div className="text-[11px] text-slate-500">
                      Multi-speciality clinical care across 7 states in India
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-sdaGreen-200 transition-colors">
                  <div className="p-2 bg-sdaGreen-50 rounded-lg text-sdaGreen-700 shrink-0 mt-0.5">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-navy-900 text-xs">College of Nursing</div>
                    <div className="text-[11px] text-slate-500">
                      INC & KNMC approved collegiate training in Ottapalam
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-sdaAmber-200 transition-colors">
                  <div className="p-2 bg-sdaAmber-50 rounded-lg text-sdaAmber-700 shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-navy-900 text-xs">Central Reception Line</div>
                    <a 
                      href="tel:+9104344263800" 
                      className="text-[11px] font-bold text-health-700 hover:underline"
                    >
                      +91-04344-263800 (Hosur)
                    </a>
                  </div>
                </div>

              </div>

              {/* Primary Gateway CTA */}
              <Link
                to="/hospitals"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-xs sm:text-sm font-bold bg-navy-900 text-white hover:bg-health-600 transition-colors shadow-sm hover:shadow"
              >
                <span>Find Nearest Hospital</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="text-center">
                <span className="text-[10px] text-slate-400">
                  Public Charitable Trust • Reg. No. 515 of 1999
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* 4 STATISTIC CONTAINERS (Preserved Layout, Clean Empty State) */}
        <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="p-4 sm:p-5 min-h-[112px] sm:min-h-[120px] rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm hover:bg-white/15 transition-all" aria-hidden="true" />
          <div className="p-4 sm:p-5 min-h-[112px] sm:min-h-[120px] rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm hover:bg-white/15 transition-all" aria-hidden="true" />
          <div className="p-4 sm:p-5 min-h-[112px] sm:min-h-[120px] rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm hover:bg-white/15 transition-all" aria-hidden="true" />
          <div className="p-4 sm:p-5 min-h-[112px] sm:min-h-[120px] rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm hover:bg-white/15 transition-all" aria-hidden="true" />
        </div>

      </div>

    </section>
  );
}
