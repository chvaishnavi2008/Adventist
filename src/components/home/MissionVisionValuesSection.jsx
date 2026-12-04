import React from 'react';
import { 
  Heart, 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  Scale, 
  Compass, 
  Target,
  Sparkles
} from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { CORE_VALUES } from '../../data/teamData';

const VALUE_ICONS = {
  Heart,
  Award,
  ShieldCheck,
  CheckCircle2,
  Scale
};

export default function MissionVisionValuesSection() {
  return (
    <section id="mission-vision" className="py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader 
          title="Mission, Vision & Core Values"
          subtitle="Our foundational commitments guiding every clinical consultation, procedure, and community outreach."
        />

        {/* Vision & Mission Highlight Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Vision Card - Deep Navy Anchor */}
          <div className="relative rounded-2xl bg-navy-950 text-white p-8 sm:p-10 shadow-lg overflow-hidden flex flex-col justify-start border border-navy-800 hover:border-health-500/50 transition-all">
            <div className="absolute top-0 right-0 w-48 h-48 bg-health-500/10 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-health-500/20 text-health-300 text-xs font-bold uppercase tracking-wider mb-6 border border-health-500/30">
                <Compass className="w-3.5 h-3.5 text-health-400" />
                <span>Our Vision</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-4">
                Inspiring Healthier Lives
              </h3>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-light italic">
                "Our vision is to be a leading provider of quality healthcare with a commitment to educate the masses in healthy living."
              </p>
            </div>
          </div>

          {/* Mission Card - Luminous White Contrast */}
          <div className="relative rounded-2xl bg-white text-navy-900 p-8 sm:p-10 shadow-sm hover:shadow-md overflow-hidden flex flex-col justify-start border-2 border-slate-200/90 hover:border-health-400 transition-all">
            <div className="absolute top-0 right-0 w-48 h-48 bg-sdaGreen-500/5 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sdaGreen-50 text-sdaGreen-800 text-xs font-bold uppercase tracking-wider mb-6 border border-sdaGreen-200">
                <Target className="w-3.5 h-3.5 text-sdaGreen-600" />
                <span>Our Mission</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-navy-950 mb-4">
                Wholistic Healthcare Across India
              </h3>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-light italic">
                "The Mission of the Medical Trust of Seventh Day Adventists is, to establish, operate and support institutions across the country in providing wholistic healthcare facility by committed and inspired personnel."
              </p>
            </div>
          </div>

        </div>

        {/* 5 Core Values with Authentic Illustration */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Visual: Official Document Painting */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 max-w-sm w-full">
                <img 
                  src="/images/values-compassion.jpeg" 
                  alt="Christ the Compassionate Healer - Core Inspiration" 
                  className="w-full h-80 object-cover object-top"
                />
                <div className="p-4 bg-navy-950 text-white text-center">
                  <h4 className="text-sm font-bold tracking-wide">Spirit of Jesus</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Compassionate healer without discrimination
                  </p>
                </div>
              </div>
            </div>

            {/* Right: The 5 Values */}
            <div className="lg:col-span-8 space-y-4">
              <div className="mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-health-600">The 5 Pillars</span>
                <h3 className="text-2xl font-bold text-navy-900 mt-1">Our Core Organizational Values</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CORE_VALUES.map((val) => {
                  const Icon = VALUE_ICONS[val.iconName] || Heart;
                  return (
                    <div 
                      key={val.id} 
                      className={`p-5 rounded-2xl border transition-all duration-200 hover:shadow-md ${
                        val.id === 'spirit-of-jesus' 
                          ? 'sm:col-span-2 bg-gradient-to-r from-health-50/70 to-sdaGreen-50/50 border-health-200' 
                          : 'bg-white border-slate-200 hover:border-health-300'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div className={`p-2.5 rounded-xl shrink-0 ${
                          val.id === 'spirit-of-jesus' 
                            ? 'bg-health-600 text-white shadow-sm' 
                            : 'bg-slate-100 text-navy-900'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-base font-bold text-navy-900">{val.title}</h4>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                              {val.badge}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                            {val.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
