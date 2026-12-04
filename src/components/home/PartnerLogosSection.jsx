import React from 'react';
import { Building2, ShieldCheck } from 'lucide-react';

// Only confirmed partner organizations should be added here.
// Placeholder slots are shown until verified partner logos are supplied by the client.
const CORPORATE_SLOTS = Array.from({ length: 6 }, (_, i) => ({
  id: `corp-pending-${i + 1}`,
  label: 'Confirmed Corporate Partner Logo Pending'
}));

const TPA_SLOTS = Array.from({ length: 6 }, (_, i) => ({
  id: `tpa-pending-${i + 1}`,
  label: 'Confirmed TPA / Insurance Logo Pending'
}));

function LogoMarqueeRow({ eyebrow, title, items, reverse = false, icon: Icon }) {
  const repeatedItems = [...items, ...items];

  return (
    <div className="bg-gradient-to-b from-slate-50 to-white rounded-3xl border border-slate-200/90 py-8 px-4 sm:px-6 overflow-hidden shadow-sm">
      <div className="text-center mb-6">
        <span className="text-[11px] font-bold uppercase tracking-widest text-health-700 block">
          {eyebrow}
        </span>
        <h3 className="text-xl sm:text-2xl font-extrabold text-navy-900 mt-1">
          {title}
        </h3>
        <div className="w-10 h-0.5 bg-health-600 mx-auto mt-2.5 rounded-full" />
      </div>

      <div className="marquee-container relative overflow-hidden py-2">
        <div className={`${reverse ? 'animate-marquee-reverse' : 'animate-marquee'} gap-5 items-center`}>
          {repeatedItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-48 h-24 shrink-0 rounded-2xl bg-white border border-slate-200/90 shadow-sm px-4 py-3 flex flex-col items-center justify-center text-center gap-1.5 hover:border-health-400 transition-colors"
            >
              {item.logo ? (
                <img
                  src={item.logo}
                  alt={item.name}
                  className="max-h-14 max-w-full object-contain"
                />
              ) : (
                <>
                  <Icon className="w-5 h-5 text-slate-400" />
                  <span className="text-[11px] font-medium text-slate-500 leading-tight">
                    {item.label}
                  </span>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PartnerLogosSection() {
  return (
    <div className="space-y-6 mb-14">
      <LogoMarqueeRow
        eyebrow="Our Trusted Partners"
        title="Corporate Tie-Ups"
        items={CORPORATE_SLOTS}
        icon={Building2}
      />

      <LogoMarqueeRow
        eyebrow="Our Allied Partners"
        title="TPAs / Insurance"
        items={TPA_SLOTS}
        reverse={true}
        icon={ShieldCheck}
      />
    </div>
  );
}
