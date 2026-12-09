import React, { useState } from 'react';
import { ServiceArtworkKey } from '../../types/clinic';
import vetElenaImg from '../../assets/images/vet_doctor_elena_1796842610840.jpg';
import vetMarcusImg from '../../assets/images/vet_doctor_marcus_1796842611263.jpg';
import vetAmaraImg from '../../assets/images/vet_doctor_amara_1796842610884.jpg';
import facilityDiagnosticImg from '../../assets/images/facility_diagnostic_suite_1796842609916.jpg';

export const ServiceIllustration: React.FC<{ variant: ServiceArtworkKey; className?: string }> = ({
  variant,
  className = 'w-16 h-16',
}) => {
  switch (variant) {
    case 'consultation':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="22" fill="#FAFAF6" />
          <path
            d="M24 22V36C24 44.8 31.2 52 40 52C48.8 52 56 44.8 56 36V22"
            stroke="#123F46"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="20" r="3.5" fill="#B9B2E8" />
          <circle cx="56" cy="20" r="3.5" fill="#B9B2E8" />
          <path d="M40 52V60C40 63.3 42.7 66 46 66H52" stroke="#123F46" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="55" cy="66" r="6.5" fill="#D6E98B" stroke="#123F46" strokeWidth="2.5" />
        </svg>
      );
    case 'vaccination':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="22" fill="#FAFAF6" />
          <path
            d="M40 16L58 23V39C58 51.5 49.6 60.8 40 64C30.4 60.8 22 51.5 22 39V23L40 16Z"
            fill="#DCEFEB"
            stroke="#123F46"
            strokeWidth="2.8"
          />
          <path d="M40 31V47M32 39H48" stroke="#123F46" strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="55" cy="24" r="7" fill="#D6E98B" />
        </svg>
      );
    case 'diagnostics':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="22" fill="#FAFAF6" />
          <rect x="16" y="20" width="48" height="36" rx="8" fill="#123F46" />
          <path
            d="M22 39H30L35 28L41 48L46 34L50 39H58"
            stroke="#D6E98B"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="30" y="60" width="20" height="4" rx="2" fill="#B9B2E8" />
        </svg>
      );
    case 'surgery':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="22" fill="#DCEFEB" />
          <circle cx="40" cy="40" r="21" fill="#FAFAF6" stroke="#123F46" strokeWidth="2.5" />
          <path d="M28 40H35L38 33L42 47L45 40H52" stroke="#F19A83" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="58" cy="22" r="6" fill="#D6E98B" />
        </svg>
      );
    case 'dental':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="22" fill="#FAFAF6" />
          <path
            d="M27 25C22 25 19 30 20 37C21 47 26 60 31 60C35 60 36 49 40 49C44 49 45 60 49 60C54 60 59 47 60 37C61 30 58 25 53 25C48 25 44 28 40 28C36 28 32 25 27 25Z"
            fill="#DCEFEB"
            stroke="#123F46"
            strokeWidth="2.8"
          />
          <path d="M31 35C34 33 37 33 40 34" stroke="#B9B2E8" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'dermatology':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="22" fill="#FAFAF6" />
          <circle cx="37" cy="37" r="16" fill="#DCEFEB" stroke="#123F46" strokeWidth="2.8" />
          <path d="M49 49L61 61" stroke="#123F46" strokeWidth="4" strokeLinecap="round" />
          <circle cx="37" cy="37" r="6" fill="#F19A83" opacity="0.85" />
        </svg>
      );
    case 'nutrition':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="22" fill="#FAFAF6" />
          <path d="M19 42H61L57 59H23L19 42Z" fill="#123F46" />
          <path d="M27 37C27 29 33 23 40 23C47 23 53 29 53 37" fill="#D6E98B" />
          <path d="M40 23C44 17 51 16 54 20C50 24 45 25 40 23Z" fill="#F19A83" />
        </svg>
      );
    case 'emergency':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="22" fill="#FAFAF6" />
          <circle cx="40" cy="40" r="22" fill="#F19A83" opacity="0.24" />
          <path d="M40 24V56M24 40H56" stroke="#123F46" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="56" cy="24" r="5" fill="#F19A83" />
        </svg>
      );
    case 'senior':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="22" fill="#FAFAF6" />
          <path d="M22 50C28 34 38 26 56 26" stroke="#123F46" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="24" cy="50" r="7" fill="#B9B2E8" />
          <circle cx="54" cy="27" r="7" fill="#D6E98B" />
          <path d="M26 60H54" stroke="#DCEFEB" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'puppy-kitten':
    default:
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect width="80" height="80" rx="22" fill="#FAFAF6" />
          <ellipse cx="40" cy="48" rx="14" ry="12" fill="#123F46" />
          <circle cx="25" cy="34" r="5" fill="#F19A83" />
          <circle cx="34" cy="25" r="5" fill="#B9B2E8" />
          <circle cx="46" cy="25" r="5" fill="#B9B2E8" />
          <circle cx="55" cy="34" r="5" fill="#F19A83" />
        </svg>
      );
  }
};

const DOCTOR_PHOTOS: Partial<Record<'elena' | 'marcus' | 'amara' | 'julian', { src: string; alt: string }>> = {
  elena: {
    src: vetElenaImg,
    alt: 'Portrait of Dr. Elena Vance, Medical Director and Internal Medicine Specialist',
  },
  marcus: {
    src: vetMarcusImg,
    alt: 'Portrait of Dr. Marcus Chen, Lead Veterinary Surgeon',
  },
  amara: {
    src: vetAmaraImg,
    alt: 'Portrait of Dr. Amara Patel holding a calm tabby cat',
  },
};

export const DoctorEditorialPortrait: React.FC<{
  variant: 'elena' | 'marcus' | 'amara' | 'julian';
  tone: 'aqua' | 'lavender' | 'coral' | 'mist';
}> = ({ variant, tone }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const photo = DOCTOR_PHOTOS[variant];

  if (photo && !imgFailed) {
    return (
      <img
        src={photo.src}
        alt={photo.alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover object-top"
      />
    );
  }

  const bgMap = {
    aqua: '#DCEFEB',
    lavender: '#E5E1F8',
    coral: '#FCE5DE',
    mist: '#EEF1EF',
  };

  const skinColor = {
    elena: '#ECC1A9',
    marcus: '#F0C7AC',
    amara: '#BA8363',
    julian: '#D49E7C',
  }[variant];

  const hairColor = {
    elena: '#4A332D',
    marcus: '#1F282C',
    amara: '#1B2226',
    julian: '#332924',
  }[variant];

  return (
    <svg
      viewBox="0 0 360 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Portrait illustration of veterinarian ${variant}`}
      className="w-full h-full object-cover"
    >
      <rect width="360" height="400" fill={bgMap[tone]} />
      <circle cx="288" cy="84" r="46" fill="#FAFAF6" opacity="0.65" />
      <circle cx="72" cy="316" r="68" fill="#123F46" opacity="0.06" />

      {/* Shoulders & Deep Ocean Teal Coat */}
      <path d="M62 400C72 308 118 265 180 265C242 265 288 308 298 400H62Z" fill="#123F46" />
      {/* Lapel / Scrub V */}
      <path d="M148 268L180 326L212 268" fill="#FAFAF6" />
      <path d="M162 270L180 312L198 270" fill="#DCEFEB" />

      {/* Stethoscope */}
      <path
        d="M128 282C116 336 144 374 180 374C216 374 244 336 232 282"
        stroke="#D6E98B"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="180" cy="378" r="10" fill="#FAFAF6" stroke="#123F46" strokeWidth="3" />

      {/* Neck & Head */}
      <rect x="160" y="220" width="40" height="52" rx="18" fill={skinColor} />
      <ellipse cx="180" cy="176" rx="54" ry="64" fill={skinColor} />

      {/* Hair Variations */}
      {variant === 'elena' && (
        <path
          d="M124 176C122 122 146 98 184 98C222 98 240 128 236 184C230 156 212 140 184 138C152 136 134 152 124 176Z"
          fill={hairColor}
        />
      )}
      {variant === 'marcus' && (
        <path
          d="M126 164C126 116 150 96 182 96C216 96 234 118 234 162C222 138 206 130 180 130C154 130 138 140 126 164Z"
          fill={hairColor}
        />
      )}
      {variant === 'amara' && (
        <>
          <path
            d="M122 184C118 122 146 94 180 94C218 94 242 124 238 190C230 152 212 136 182 136C150 136 132 152 122 184Z"
            fill={hairColor}
          />
          <circle cx="180" cy="88" r="24" fill={hairColor} />
        </>
      )}
      {variant === 'julian' && (
        <path
          d="M124 168C122 118 148 96 182 96C216 96 236 118 234 166C220 136 200 128 176 132C150 136 136 146 124 168Z"
          fill={hairColor}
        />
      )}

      {/* Calm facial features */}
      <circle cx="160" cy="176" r="4" fill="#253135" />
      <circle cx="200" cy="176" r="4" fill="#253135" />
      <path d="M150 163C156 159 164 159 169 162" stroke="#253135" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M191 162C196 159 204 159 210 163" stroke="#253135" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M167 204C175 212 186 212 194 204" stroke="#253135" strokeWidth="2.8" strokeLinecap="round" />

      {/* Glasses for Marcus */}
      {variant === 'marcus' && (
        <g stroke="#253135" strokeWidth="2.2">
          <rect x="144" y="164" width="28" height="22" rx="6" />
          <rect x="188" y="164" width="28" height="22" rx="6" />
          <path d="M172 174H188" />
        </g>
      )}
    </svg>
  );
};

export const FacilityArchitecturalArt: React.FC<{
  variant: 'reception' | 'diagnostics' | 'consult' | 'surgery' | 'recovery' | 'feline';
}> = ({ variant }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (variant === 'diagnostics' && !imgFailed) {
    return (
      <img
        src={facilityDiagnosticImg}
        alt="Modern veterinary diagnostic imaging and ultrasound suite with pale aqua walls and oak cabinetry"
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover object-center"
      />
    );
  }

  const palette = {
    reception: { bg: '#DCEFEB', accent: '#123F46', highlight: '#D6E98B', soft: '#FAFAF6' },
    diagnostics: { bg: '#123F46', accent: '#DCEFEB', highlight: '#B9B2E8', soft: '#1C5660' },
    feline: { bg: '#E6E2F6', accent: '#123F46', highlight: '#F19A83', soft: '#FAFAF6' },
    consult: { bg: '#EEF1EF', accent: '#123F46', highlight: '#D6E98B', soft: '#FAFAF6' },
    surgery: { bg: '#DCEFEB', accent: '#123F46', highlight: '#B9B2E8', soft: '#FAFAF6' },
    recovery: { bg: '#FCEAE4', accent: '#123F46', highlight: '#D6E98B', soft: '#FAFAF6' },
  }[variant];

  return (
    <svg
      viewBox="0 0 560 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Architectural view of ${variant} facility`}
      className="w-full h-full object-cover"
    >
      <rect width="560" height="340" fill={palette.bg} />
      {/* Architectural window */}
      <rect x="44" y="36" width="190" height="200" rx="22" fill={palette.soft} opacity="0.9" />
      <line x1="139" y1="36" x2="139" y2="236" stroke={palette.bg} strokeWidth="6" />
      <line x1="44" y1="136" x2="234" y2="136" stroke={palette.bg} strokeWidth="6" />

      {/* Room specific clinical furniture & equipment */}
      {variant === 'reception' && (
        <>
          <rect x="276" y="168" width="232" height="96" rx="18" fill={palette.accent} />
          <rect x="296" y="152" width="192" height="16" rx="8" fill={palette.highlight} />
          <circle cx="480" cy="96" r="34" fill="#B9B2E8" opacity="0.7" />
          <rect x="64" y="256" width="150" height="28" rx="14" fill={palette.highlight} />
        </>
      )}
      {variant === 'diagnostics' && (
        <>
          <rect x="270" y="64" width="236" height="148" rx="16" fill={palette.soft} stroke={palette.accent} strokeWidth="2" />
          <path
            d="M300 138H340L358 102L378 172L398 122L414 138H476"
            stroke="#D6E98B"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="284" y="236" width="208" height="38" rx="12" fill={palette.highlight} />
        </>
      )}
      {variant === 'feline' && (
        <>
          <rect x="280" y="110" width="220" height="18" rx="9" fill={palette.accent} />
          <rect x="330" y="165" width="170" height="18" rx="9" fill={palette.highlight} />
          <rect x="280" y="220" width="220" height="58" rx="16" fill={palette.soft} />
          <circle cx="435" cy="92" r="20" fill="#F19A83" />
        </>
      )}
      {variant === 'consult' && (
        <>
          <rect x="275" y="182" width="228" height="84" rx="18" fill={palette.soft} stroke={palette.accent} strokeWidth="2.5" />
          <rect x="295" y="164" width="188" height="18" rx="9" fill={palette.highlight} />
          <circle cx="389" cy="112" r="34" fill="#B9B2E8" opacity="0.75" />
        </>
      )}
      {variant === 'surgery' && (
        <>
          <path d="M388 36V88" stroke={palette.accent} strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="388" cy="98" rx="68" ry="18" fill={palette.highlight} />
          <rect x="278" y="186" width="220" height="24" rx="12" fill={palette.accent} />
          <rect x="358" y="210" width="60" height="68" rx="10" fill={palette.soft} />
        </>
      )}
      {variant === 'recovery' && (
        <>
          <rect x="276" y="140" width="228" height="132" rx="22" fill={palette.soft} stroke={palette.accent} strokeWidth="2.5" />
          <rect x="302" y="198" width="176" height="44" rx="14" fill={palette.highlight} />
          <circle cx="468" cy="84" r="28" fill="#F19A83" opacity="0.7" />
        </>
      )}
    </svg>
  );
};
