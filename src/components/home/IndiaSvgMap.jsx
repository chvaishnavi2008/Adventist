import React, { useState } from 'react';
import { INDIA_MAP_VIEWBOX, INDIA_MAP_STATES } from '../../data/indiaMapPaths';

const VB_MIN_X = -28;
const VB_MIN_Y = -14;
const VB_WIDTH = 668;
const VB_HEIGHT = 724;

// Small visual offsets (in SVG units) ONLY for nearby/clustered markers so they
// never overlap while thin leader lines connect back to exact geo coordinates.
const MARKER_VISUAL_OFFSETS = {
  'aizawl-adventist-hospital': { dx: 18, dy: 12 },
  'sda-medical-centre-bangalore': { dx: 0, dy: -20 },
  'mattison-memorial-hospital-hapur': { dx: 0, dy: 0 },
  'pune-adventist-hospital': { dx: 0, dy: 0 },
  'ruby-nelson-memorial-hospital-jalandhar': { dx: -24, dy: 8 },
  'sda-hospital-ottapalam': { dx: -34, dy: 14 },
  'simla-sanitarium-hospital-shimla': { dx: 24, dy: -12 },
  'sda-hospital-thanjavur': { dx: 34, dy: 12 },
  'amh-jengjal-garo-hills': { dx: -6, dy: 18 },
  'gate-adventist-mission-hospital-falakata': { dx: -16, dy: -20 },
};

const HOSPITAL_STATE_ID = {
  'aizawl-adventist-hospital': 'mz',
  'sda-medical-centre-bangalore': 'ka',
  'mattison-memorial-hospital-hapur': 'up',
  'pune-adventist-hospital': 'mh',
  'ruby-nelson-memorial-hospital-jalandhar': 'pb',
  'sda-hospital-ottapalam': 'kl',
  'simla-sanitarium-hospital-shimla': 'hp',
  'sda-hospital-thanjavur': 'tn',
  'amh-jengjal-garo-hills': 'ml',
  'gate-adventist-mission-hospital-falakata': 'wb',
};

export default function IndiaSvgMap({
  hospitals,
  selectedHospitalId,
  hoveredHospitalId = null,
  matchedIds = null,
  onSelectHospital,
}) {
  const [localHoveredId, setLocalHoveredId] = useState(null);

  const activeLabelId = localHoveredId || hoveredHospitalId || selectedHospitalId;
  const activeStateId = HOSPITAL_STATE_ID[selectedHospitalId] || null;
  const hospitalStateIds = new Set(Object.values(HOSPITAL_STATE_ID));

  const markerNodes = hospitals.map((hospital, idx) => {
    const hospitalNum = idx + 1;
    const geoX = hospital.mapCoords.x * 6.12 - 28;
    const geoY = hospital.mapCoords.y * 6.96;
    const offset = MARKER_VISUAL_OFFSETS[hospital.id] || { dx: 0, dy: 0 };
    const pinX = geoX + offset.dx;
    const pinY = geoY + offset.dy;

    return {
      hospital,
      hospitalNum,
      geoX,
      geoY,
      pinX,
      pinY,
      hasOffset: offset.dx !== 0 || offset.dy !== 0,
    };
  });

  // Sort render order so selected/hovered marker is always painted last (on top)
  const orderedNodes = [...markerNodes].sort((a, b) => {
    const aPriority = a.hospital.id === activeLabelId ? 2 : a.hospital.id === selectedHospitalId ? 1 : 0;
    const bPriority = b.hospital.id === activeLabelId ? 2 : b.hospital.id === selectedHospitalId ? 1 : 0;
    return aPriority - bPriority;
  });

  const activeLabelNode = markerNodes.find((n) => n.hospital.id === activeLabelId);

  return (
    <div className="relative w-full aspect-[668/724] bg-gradient-to-b from-slate-50/70 via-white to-health-50/30 rounded-2xl border border-slate-200/80 overflow-hidden select-none">
      {/* Subtle Light Grid / Cartographic Backdrop */}
      <svg
        viewBox={INDIA_MAP_VIEWBOX}
        className="w-full h-full block"
        role="img"
        aria-label="Interactive map of India showing the 10 Medical Trust Hospitals"
      >
        <defs>
          <filter id="india-silhouette-shadow" x="-5%" y="-5%" width="110%" height="110%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#0c2340" floodOpacity="0.08" />
          </filter>
        </defs>

        {/* Clean India Map Silhouette */}
        <g filter="url(#india-silhouette-shadow)">
          {INDIA_MAP_STATES.map((state) => {
            const isSelectedState = state.id === activeStateId;
            const hasHospital = hospitalStateIds.has(state.id);

            return (
              <path
                key={state.id}
                d={state.d}
                fill={
                  isSelectedState
                    ? '#cfe6fa'
                    : hasHospital
                    ? '#e8f2fc'
                    : '#f1f5f9'
                }
                stroke={isSelectedState ? '#7dd3fc' : '#cbd5e1'}
                strokeWidth={isSelectedState ? '1.2' : '0.85'}
                strokeLinejoin="round"
                className="transition-colors duration-200"
              />
            );
          })}
        </g>

        {/* Thin Leader Lines & True Geographical Anchor Dots */}
        <g aria-hidden="true">
          {orderedNodes.map(({ hospital, geoX, geoY, pinX, pinY, hasOffset }) => {
            if (!hasOffset) return null;
            const isSelected = hospital.id === selectedHospitalId;
            const isHovered = hospital.id === activeLabelId;
            const isMatched = !matchedIds || matchedIds.has(hospital.id);

            return (
              <g key={`leader-${hospital.id}`} opacity={isMatched ? 1 : 0.25}>
                <line
                  x1={geoX}
                  y1={geoY}
                  x2={pinX}
                  y2={pinY}
                  stroke={isSelected || isHovered ? '#0c2340' : '#64748b'}
                  strokeWidth={isSelected || isHovered ? '1.6' : '1.15'}
                  strokeDasharray={isSelected || isHovered ? undefined : '3 2.5'}
                />
                <circle
                  cx={geoX}
                  cy={geoY}
                  r={isSelected || isHovered ? 3.8 : 2.8}
                  fill={isSelected ? '#0c2340' : '#0284c7'}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
              </g>
            );
          })}
        </g>

        {/* Circular Numbered Hospital Markers (1 to 10) */}
        <g>
          {orderedNodes.map(({ hospital, hospitalNum, pinX, pinY }) => {
            const isSelected = hospital.id === selectedHospitalId;
            const isHovered = hospital.id === localHoveredId || hospital.id === hoveredHospitalId;
            const isMatched = !matchedIds || matchedIds.has(hospital.id);

            return (
              <g
                key={hospital.id}
                transform={`translate(${pinX}, ${pinY})`}
                role="button"
                tabIndex={0}
                aria-label={`${hospitalNum}. ${hospital.name}, ${hospital.city}, ${hospital.state}`}
                aria-pressed={isSelected}
                onClick={() => onSelectHospital(hospital)}
                onMouseEnter={() => setLocalHoveredId(hospital.id)}
                onMouseLeave={() => setLocalHoveredId(null)}
                onFocus={() => setLocalHoveredId(hospital.id)}
                onBlur={() => setLocalHoveredId(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectHospital(hospital);
                  }
                }}
                opacity={isMatched ? 1 : 0.28}
                className="cursor-pointer focus:outline-none"
              >
                {/* Invisible generous tap target for mobile accessibility */}
                <circle r="21" fill="transparent" />

                {/* Selected / Hover Halo Ring */}
                {(isSelected || isHovered) && (
                  <circle
                    r={isSelected ? '20' : '18'}
                    fill={isSelected ? '#0c2340' : '#0284c7'}
                    fillOpacity="0.14"
                    stroke={isSelected ? '#0c2340' : '#0284c7'}
                    strokeOpacity="0.3"
                    strokeWidth="1"
                  />
                )}

                {/* Marker Circle */}
                <circle
                  r={isSelected ? '15.5' : '13.5'}
                  fill={isSelected ? '#0c2340' : isHovered ? '#0369a1' : '#0284c7'}
                  stroke="#ffffff"
                  strokeWidth={isSelected ? '2.6' : '2'}
                  className="transition-all duration-150"
                />

                {/* Marker Number (1 - 10) */}
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#ffffff"
                  fontSize={isSelected ? '12.5' : '11.5'}
                  fontWeight="800"
                  fontFamily="Inter, system-ui, sans-serif"
                  style={{ pointerEvents: 'none' }}
                >
                  {hospitalNum}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      {/* Compact Hover / Selected Label (1 clean label at a time — zero overlap) */}
      {activeLabelNode && (
        <div
          style={{
            left: `${((activeLabelNode.pinX - VB_MIN_X) / VB_WIDTH) * 100}%`,
            top: `${((activeLabelNode.pinY - VB_MIN_Y) / VB_HEIGHT) * 100}%`,
          }}
          className="absolute z-30 pointer-events-none"
        >
          <div
            className={`px-2.5 py-1 rounded-lg bg-navy-900/95 text-white shadow-lg border border-white/15 whitespace-nowrap flex items-center gap-1.5 text-[11px] font-semibold transition-all duration-150 ${
              activeLabelNode.pinX > 400
                ? '-translate-x-[88%] -translate-y-[calc(100%+18px)]'
                : activeLabelNode.pinX < 170
                ? '-translate-x-[15%] -translate-y-[calc(100%+18px)]'
                : '-translate-x-1/2 -translate-y-[calc(100%+18px)]'
            }`}
          >
            <span className="inline-flex items-center justify-center w-4 h-4 rounded bg-health-500 text-white text-[10px] font-extrabold shrink-0">
              {activeLabelNode.hospitalNum}
            </span>
            <span>{activeLabelNode.hospital.city}, {activeLabelNode.hospital.state}</span>
          </div>
        </div>
      )}
    </div>
  );
}
