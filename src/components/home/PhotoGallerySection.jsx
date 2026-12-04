import React, { useState } from 'react';
import { X, ZoomIn, MapPin } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { MEDICAL_TRUST_HOSPITALS, NURSING_COLLEGE } from '../../data/hospitalsData';

const GALLERY_ITEMS = [
  ...MEDICAL_TRUST_HOSPITALS.filter((h) => h.isAuthenticImage).map((h) => ({
    id: h.id,
    src: h.image,
    title: h.name,
    location: `${h.city}, ${h.state}`,
    category: 'Hospital Campus',
    caption: h.imageCaption
  })),
  {
    id: NURSING_COLLEGE.id,
    src: NURSING_COLLEGE.image,
    title: NURSING_COLLEGE.name,
    location: `${NURSING_COLLEGE.city}, ${NURSING_COLLEGE.state}`,
    category: 'Nursing Education',
    caption: 'Seventh Day Adventist College of Nursing campus, Ottapalam, Kerala.'
  }
];

export default function PhotoGallerySection() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section id="photo-gallery" className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Photo Gallery"
          subtitle="Authentic glimpses across our Medical Trust hospital campuses and nursing education institution in India."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedPhoto(item)}
              className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-lg hover:border-health-400 transition-all duration-200 text-left flex flex-col focus:outline-none focus:ring-2 focus:ring-health-600"
            >
              <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/35 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity w-9 h-9 rounded-full bg-white/95 text-navy-900 flex items-center justify-center shadow-md">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
                <span className="absolute top-2.5 left-2.5 bg-navy-950/80 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  {item.category}
                </span>
              </div>

              <div className="p-3.5 flex-grow flex flex-col justify-between">
                <h3 className="text-xs sm:text-sm font-bold text-navy-900 group-hover:text-health-700 transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-1.5 truncate">
                  <MapPin className="w-3 h-3 text-sdaAmber-500 shrink-0" />
                  <span className="truncate">{item.location}</span>
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 z-50 bg-navy-950/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <div
              className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-health-700 bg-health-50 px-2.5 py-0.5 rounded">
                    {selectedPhoto.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-navy-900 mt-1">
                    {selectedPhoto.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(null)}
                  aria-label="Close photograph viewer"
                  className="p-2 rounded-lg text-slate-500 hover:text-navy-900 hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-navy-950 max-h-[65vh] flex items-center justify-center overflow-hidden">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  className="w-full max-h-[65vh] object-contain"
                />
              </div>

              <div className="px-6 py-4 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
                <span>{selectedPhoto.caption}</span>
                <span className="font-semibold text-navy-900 shrink-0 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-sdaAmber-500" />
                  {selectedPhoto.location}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
