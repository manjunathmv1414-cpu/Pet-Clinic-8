import React, { useState } from 'react';
import { MapPin, Navigation, ZoomIn, ZoomOut } from 'lucide-react';
import { CLINIC_INFO } from '../../data/clinicData';

export const InteractiveClinicMap: React.FC = () => {
  const [zoomed, setZoomed] = useState(false);
  const [selectedLandmark, setSelectedLandmark] = useState<'clinic' | 'parking' | 'transit'>('clinic');

  const landmarkInfo = {
    clinic: {
      title: 'Linden Veterinary Hospital',
      detail: '418 Linden Grove Ave, Suite 100 · Step-free entrance & separate feline door',
    },
    parking: {
      title: 'Dedicated Patient Drop-Off & Parking',
      detail: '8 reserved pet-parent spaces behind the pavilion on NW 19th Pl',
    },
    transit: {
      title: 'Linden Grove Transit Stop',
      detail: '2-minute walk · Line 15 & Streetcar West Loop',
    },
  }[selectedLandmark];

  return (
    <div className="rounded-[1.75rem] overflow-hidden border border-[#123F46]/12 bg-[#DCEFEB] flex flex-col h-full min-h-[340px]">
      <div className="relative flex-1 overflow-hidden">
        <svg
          viewBox="0 0 600 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Neighborhood map showing Linden Veterinary Hospital location and patient parking"
          className={`w-full h-full object-cover transition-transform duration-300 ${
            zoomed ? 'scale-110' : 'scale-100'
          }`}
        >
          <rect width="600" height="360" fill="#DCEFEB" />
          {/* Park & greenway */}
          <path d="M0 0H185V155C140 160 85 180 0 185V0Z" fill="#CFE6DF" />
          {/* City blocks */}
          <rect x="205" y="25" width="165" height="105" rx="16" fill="#EEF1EF" />
          <rect x="395" y="25" width="180" height="105" rx="16" fill="#EEF1EF" />
          <rect x="205" y="160" width="165" height="145" rx="16" fill="#FAFAF6" />
          <rect x="395" y="160" width="180" height="145" rx="16" fill="#EEF1EF" />
          <rect x="25" y="205" width="155" height="115" rx="16" fill="#EEF1EF" />

          {/* Streets */}
          <path d="M0 145H600" stroke="#FAFAF6" strokeWidth="18" />
          <path d="M190 0V360" stroke="#FAFAF6" strokeWidth="18" />
          <path d="M382 0V360" stroke="#FAFAF6" strokeWidth="14" />

          {/* Street Labels */}
          <text x="230" y="149" fill="#123F46" fontFamily="DM Sans, sans-serif" fontSize="11" fontWeight="600">
            Linden Grove Avenue
          </text>
          <text
            x="194"
            y="292"
            transform="rotate(-90 194 292)"
            fill="#123F46"
            fontFamily="DM Sans, sans-serif"
            fontSize="10.5"
            fontWeight="500"
          >
            NW 19th Place
          </text>

          {/* Parking Pin */}
          <g
            onClick={() => setSelectedLandmark('parking')}
            className="cursor-pointer"
          >
            <circle cx="332" cy="248" r="16" fill={selectedLandmark === 'parking' ? '#123F46' : '#B9B2E8'} />
            <text
              x="332"
              y="253"
              textAnchor="middle"
              fill={selectedLandmark === 'parking' ? '#FAFAF6' : '#123F46'}
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="13"
              fontWeight="700"
            >
              P
            </text>
          </g>

          {/* Transit Pin */}
          <g
            onClick={() => setSelectedLandmark('transit')}
            className="cursor-pointer"
          >
            <circle cx="445" cy="145" r="15" fill={selectedLandmark === 'transit' ? '#123F46' : '#D6E98B'} />
            <text
              x="445"
              y="149.5"
              textAnchor="middle"
              fill={selectedLandmark === 'transit' ? '#FAFAF6' : '#123F46'}
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="11"
              fontWeight="700"
            >
              T
            </text>
          </g>

          {/* Main Clinic Pin */}
          <g
            onClick={() => setSelectedLandmark('clinic')}
            className="cursor-pointer"
          >
            <circle cx="275" cy="202" r="24" fill="#123F46" />
            <path d="M275 190V214M263 202H287" stroke="#D6E98B" strokeWidth="4" strokeLinecap="round" />
          </g>
        </svg>

        {/* Map Zoom Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => setZoomed(true)}
            aria-label="Zoom in map"
            className="w-9 h-9 rounded-xl bg-[#FAFAF6] text-[#123F46] border border-[#123F46]/15 flex items-center justify-center hover:bg-[#D6E98B] transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoomed(false)}
            aria-label="Zoom out map"
            className="w-9 h-9 rounded-xl bg-[#FAFAF6] text-[#123F46] border border-[#123F46]/15 flex items-center justify-center hover:bg-[#D6E98B] transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Selected Landmark Readout + Directions Link */}
      <div className="bg-[#FAFAF6] p-5 border-t border-[#123F46]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-[#123F46] shrink-0 mt-0.5" />
          <div>
            <p className="font-display text-sm font-bold text-[#123F46]">{landmarkInfo.title}</p>
            <p className="text-xs text-[#253135]/75">{landmarkInfo.detail}</p>
          </div>
        </div>
        <a
          href={CLINIC_INFO.directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#123F46] text-[#FAFAF6] hover:bg-[#1a555e] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
        >
          <Navigation className="w-3.5 h-3.5 text-[#D6E98B]" />
          Get Directions
        </a>
      </div>
    </div>
  );
};
