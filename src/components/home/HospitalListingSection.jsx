import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  Search, 
  Navigation, 
  ArrowRight,
  Info
} from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import IndiaSvgMap from './IndiaSvgMap';
import { MEDICAL_TRUST_HOSPITALS } from '../../data/hospitalsData';

export default function HospitalListingSection({ isStandalonePage = false }) {
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHospital, setSelectedHospital] = useState(MEDICAL_TRUST_HOSPITALS[1]); // Bangalore default
  const [hoveredHospitalId, setHoveredHospitalId] = useState(null);

  const regions = ['All', 'North', 'South', 'East', 'Northeast', 'West'];

  const filteredHospitals = MEDICAL_TRUST_HOSPITALS.filter(hospital => {
    const matchesRegion = selectedRegion === 'All' || hospital.region === selectedRegion;
    const matchesSearch = hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          hospital.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          hospital.state.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  const filteredIds = new Set(filteredHospitals.map(h => h.id));
  const activeMapHospital =
    filteredIds.has(selectedHospital.id) || filteredHospitals.length === 0
      ? selectedHospital
      : filteredHospitals[0];
  const selectedHospitalNumber = MEDICAL_TRUST_HOSPITALS.findIndex(h => h.id === activeMapHospital.id) + 1;

  return (
    <section id="hospitals" className={`py-16 lg:py-24 ${isStandalonePage ? 'bg-slate-50' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader 
          title="Our Hospitals"
          subtitle="Delivering compassionate, clinical excellence across 10 specialized healthcare facilities in India."
        />

        {/* Search & Region Filter Bar */}
        <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Region Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
              <span className="text-xs font-bold text-slate-500 mr-2 uppercase tracking-wider hidden sm:inline">
                Region:
              </span>
              {regions.map((region) => (
                <button
                  key={region}
                  onClick={() => {
                    setSelectedRegion(region);
                    if (region !== 'All') {
                      const firstMatch = MEDICAL_TRUST_HOSPITALS.find(h => h.region === region);
                      if (firstMatch) setSelectedHospital(firstMatch);
                    }
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedRegion === region
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-health-400'
                  }`}
                >
                  {region === 'All' ? `All (${MEDICAL_TRUST_HOSPITALS.length})` : region}
                </button>
              ))}
            </div>

            {/* Search Box */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search hospital name, city or state..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-health-600 transition-all shadow-sm"
              />
            </div>

          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-2 border-t border-slate-200/80">
            <span>Showing <strong>{filteredHospitals.length}</strong> of 10 hospitals</span>
            <span className="italic">College of Nursing is listed separately under Education</span>
          </div>
        </div>

        {/* HOMEPAGE LAYOUT: ~45% India Map on LEFT + ~55% Compact Numbered Hospital Boxes on RIGHT */}
        {!isStandalonePage ? (
          <div className="grid grid-cols-1 lg:grid-cols-[45fr_55fr] gap-6 xl:gap-8 items-start">
            
            {/* LEFT (~45%): Clean Interactive India Hospital Location Map */}
            <div className="bg-slate-50 rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-health-600" />
                  <span className="text-xs font-bold text-navy-900 uppercase tracking-wider">
                    India Hospital Locations
                  </span>
                </div>
                <span className="text-[11px] font-medium text-slate-500">
                  Select a marker (1–10)
                </span>
              </div>

              {/* Clean Vector India SVG Map (10 Medical Trust Hospitals Only) */}
              <IndiaSvgMap
                hospitals={MEDICAL_TRUST_HOSPITALS}
                selectedHospitalId={activeMapHospital.id}
                hoveredHospitalId={hoveredHospitalId}
                matchedIds={filteredIds}
                onSelectHospital={(hospital) => setSelectedHospital(hospital)}
              />

              {/* Selected Hospital Information Card */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm ring-1 ring-health-500/20 space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-navy-900 text-white text-xs font-extrabold">
                        {selectedHospitalNumber}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-health-700 bg-health-50 px-2.5 py-0.5 rounded-md border border-health-100">
                        {activeMapHospital.region} India
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium">
                        Est. {activeMapHospital.establishedYear} • {activeMapHospital.beds}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-navy-900 leading-snug pt-0.5">
                      {activeMapHospital.name}
                    </h3>
                    <p className="text-xs text-slate-600 font-medium flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-sdaAmber-500 shrink-0" />
                      <span>{activeMapHospital.city}, {activeMapHospital.state}</span>
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {activeMapHospital.description}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1 border-t border-slate-100">
                  <Link
                    to={`/hospitals/${activeMapHospital.id}`}
                    className="flex-1 min-w-[165px] text-center py-2.5 px-4 rounded-xl text-xs font-bold bg-navy-900 hover:bg-health-600 text-white transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <span>View Hospital Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={activeMapHospital.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-4 rounded-xl text-xs font-bold text-health-700 hover:bg-health-50 border border-health-300 transition-colors flex items-center justify-center gap-1.5"
                    title={`Get Directions to ${activeMapHospital.name}`}
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Directions</span>
                  </a>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/80 border border-slate-200/80 text-[11px] text-slate-600 flex items-start gap-2">
                <Info className="w-4 h-4 text-health-600 shrink-0 mt-0.5" />
                <span>
                  Click or tap any numbered marker on the map, or select a hospital from the directory to view details and directions.
                </span>
              </div>
            </div>

            {/* RIGHT (~55%): 10 Compact Numbered Hospital Boxes in a Clean 2-Column Grid */}
            <div className="space-y-4">
              {filteredHospitals.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {filteredHospitals.map((hospital) => {
                    const hospitalNum = MEDICAL_TRUST_HOSPITALS.findIndex(h => h.id === hospital.id) + 1;
                    const isSelectedOnMap = activeMapHospital.id === hospital.id;

                    return (
                      <div
                        key={hospital.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedHospital(hospital)}
                        onMouseEnter={() => {
                          setHoveredHospitalId(hospital.id);
                          setSelectedHospital(hospital);
                        }}
                        onMouseLeave={() => setHoveredHospitalId(null)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedHospital(hospital);
                          }
                        }}
                        className={`group cursor-pointer rounded-2xl p-4 sm:p-5 border transition-all duration-200 flex flex-col justify-between bg-white hover:shadow-md focus:outline-none focus:ring-2 focus:ring-health-500 ${
                          isSelectedOnMap
                            ? 'border-health-500 ring-1 ring-health-200 shadow-sm'
                            : 'border-slate-200/90 hover:border-health-400'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-extrabold transition-colors ${
                              isSelectedOnMap
                                ? 'bg-navy-900 text-white'
                                : 'bg-health-600 text-white group-hover:bg-navy-900'
                            }`}>
                              {hospitalNum}
                            </span>
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 group-hover:bg-health-50 group-hover:text-health-700 transition-colors">
                              {hospital.region}
                            </span>
                          </div>

                          <h3 className="text-sm sm:text-base font-bold text-navy-900 group-hover:text-health-700 transition-colors leading-snug line-clamp-2">
                            {hospital.name}
                          </h3>

                          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mt-1.5">
                            <MapPin className="w-3.5 h-3.5 text-sdaAmber-500 shrink-0" />
                            <span className="truncate">{hospital.city}, {hospital.state}</span>
                          </div>
                        </div>

                        <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                          <span className="text-slate-400 font-medium">
                            Est. {hospital.establishedYear} • {hospital.beds}
                          </span>
                          <Link
                            to={`/hospitals/${hospital.id}`}
                            onClick={(e) => e.stopPropagation()}
                            className="font-bold text-health-700 hover:text-navy-900 flex items-center gap-1 transition-colors"
                          >
                            <span>Details</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
                  <Building2 className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                  <h4 className="text-base font-bold text-navy-900">No Hospitals Found</h4>
                  <p className="text-xs text-slate-500 mt-1">Try resetting your search query or region filter.</p>
                  <button
                    onClick={() => { setSelectedRegion('All'); setSearchQuery(''); }}
                    className="mt-4 px-4 py-2 rounded-lg text-xs font-semibold bg-navy-900 text-white"
                  >
                    Reset Filters
                  </button>
                </div>
              )}

              <div className="flex justify-end pt-1">
                <Link
                  to="/hospitals"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-health-700 hover:text-navy-900 transition-colors"
                >
                  <span>Browse Full Hospital Photo Directory</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>
        ) : (
          /* STANDALONE /hospitals PAGE: Full 4-COLUMN PHOTO DIRECTORY */
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredHospitals.map((hospital) => (
                <div
                  key={hospital.id}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-health-300 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                      <img 
                        src={hospital.image} 
                        alt={hospital.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute top-2.5 left-2.5 bg-navy-950/80 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">
                        {hospital.region} India
                      </div>
                      <div className="absolute bottom-2 left-2 right-2 bg-navy-950/70 backdrop-blur-xs text-slate-200 text-[9px] px-2 py-0.5 rounded flex items-center justify-between">
                        <span>{hospital.imageBadge}</span>
                        <span className="font-semibold text-white">Est. {hospital.establishedYear}</span>
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="text-base font-bold text-navy-900 group-hover:text-health-700 transition-colors line-clamp-2 mb-1.5 leading-snug">
                        {hospital.name}
                      </h3>

                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-2.5">
                        <MapPin className="w-3.5 h-3.5 text-sdaAmber-500 shrink-0" />
                        <span>{hospital.city}, {hospital.state}</span>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-3">
                        {hospital.description}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {hospital.specialties.slice(0, 2).map((spec, i) => (
                          <span 
                            key={i} 
                            className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium"
                          >
                            {spec}
                          </span>
                        ))}
                        {hospital.specialties.length > 2 && (
                          <span className="text-[10px] text-slate-400 self-center">
                            +{hospital.specialties.length - 2} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-0 border-t border-slate-100 space-y-2 mt-auto">
                    <div className="pt-3 flex flex-col gap-2">
                      <Link
                        to={`/hospitals/${hospital.id}`}
                        className="w-full text-center py-2 px-3 rounded-lg text-xs font-bold bg-navy-900 text-white hover:bg-navy-800 transition-all flex items-center justify-center gap-1 shadow-sm"
                      >
                        <span>View Hospital Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <a
                        href={hospital.googleMapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full text-center py-1.5 px-3 rounded-lg text-xs font-semibold text-health-700 hover:text-white hover:bg-health-600 border border-health-300 transition-all flex items-center justify-center gap-1.5"
                        title={`Get Directions to ${hospital.name}`}
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Get Directions</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredHospitals.length === 0 && (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
                <Building2 className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                <h4 className="text-base font-bold text-navy-900">No Hospitals Found</h4>
                <p className="text-xs text-slate-500 mt-1">Try resetting your search query or region filter.</p>
                <button
                  onClick={() => { setSelectedRegion('All'); setSearchQuery(''); }}
                  className="mt-4 px-4 py-2 rounded-lg text-xs font-semibold bg-navy-900 text-white"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </>
        )}

      </div>
    </section>
  );
}
