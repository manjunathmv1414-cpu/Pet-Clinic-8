import React, { useState } from 'react';
import heroVetCareImg from '../../assets/images/hero_vet_care_1796842607731.jpg';
import carePhilosophyImg from '../../assets/images/care_philosophy_moment_1796842608075.jpg';

const HeroFallbackSvg: React.FC = () => (
  <svg
    viewBox="0 0 680 560"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Custom editorial illustration of a dog and cat cared for with modern veterinary diagnostics"
    className="w-full h-full object-cover"
  >
    <defs>
      <linearGradient id="heroBgGrad" x1="0" y1="0" x2="680" y2="560" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#DCEFEB" />
        <stop offset="60%" stopColor="#E6F2EE" />
        <stop offset="100%" stopColor="#D7D2EE" />
      </linearGradient>
      <linearGradient id="tealShape" x1="120" y1="70" x2="540" y2="490" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#123F46" />
        <stop offset="100%" stopColor="#1B565F" />
      </linearGradient>
    </defs>
    <rect width="680" height="560" fill="url(#heroBgGrad)" />
    <path
      d="M155 462C155 318 228 192 355 186C465 181 540 264 540 385C540 456 492 490 412 490H218C178 490 155 478 155 462Z"
      fill="url(#tealShape)"
    />
    <path d="M295 310V370M265 340H325" stroke="#D6E98B" strokeWidth="10" strokeLinecap="round" />
  </svg>
);

const CarePhilosophyFallbackSvg: React.FC = () => (
  <svg
    viewBox="0 0 600 560"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Veterinary clinician comforting a dog alongside a pet parent in a warm consultation room"
    className="w-full h-full object-cover"
  >
    <rect width="600" height="560" fill="#123F46" />
    <path
      d="M90 560V245C90 130 184 55 300 55C416 55 510 130 510 245V560H90Z"
      fill="#DCEFEB"
    />
    <circle cx="420" cy="145" r="56" fill="#D6E98B" opacity="0.65" />
    <circle cx="170" cy="180" r="42" fill="#B9B2E8" opacity="0.55" />
  </svg>
);

export const HeroCareComposition: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[520px] flex items-center justify-center">
      {/* Layered organic backdrop shape behind the editorial frame */}
      <div
        aria-hidden="true"
        className="absolute -inset-2 sm:-inset-3 rounded-[2.5rem] bg-gradient-to-br from-[#DCEFEB] via-[#E6F2EE] to-[#B9B2E8]/45 -rotate-1"
      />

      {/* Main editorial photograph container */}
      <div className="relative w-full h-full min-h-[380px] lg:min-h-[520px] overflow-hidden rounded-[2rem] bg-[#DCEFEB] border border-[#123F46]/12">
        {imgFailed ? (
          <HeroFallbackSvg />
        ) : (
          <img
            src={heroVetCareImg}
            alt="Veterinarian in deep ocean teal scrubs gently examining a calm golden retriever dog and a British Shorthair cat in a bright modern clinic"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        )}

        {/* Measured subtle scrim for overlay readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#123F46]/55 via-[#123F46]/15 to-transparent"
        />

        {/* Circular Seal: Care. Compassion. Confidence. */}
        <div className="hidden sm:flex absolute top-5 right-5 w-24 h-24 rounded-full bg-[#123F46] text-[#FAFAF6] items-center justify-center p-2 border border-[#D6E98B]/40">
          <div className="w-full h-full rounded-full border border-dashed border-[#D6E98B]/60 flex flex-col items-center justify-center text-center leading-tight">
            <span className="font-display text-[9px] font-bold tracking-wider text-[#D6E98B]">
              CARE ·
            </span>
            <span className="font-display text-[9px] font-bold tracking-wide text-[#FAFAF6]">
              COMPASSION
            </span>
            <span className="font-display text-[9px] font-bold tracking-wider text-[#B9B2E8]">
              CONFIDENCE
            </span>
          </div>
        </div>

        {/* Subtle Vitals & Fear-Free Protocol Card */}
        <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-[270px] rounded-2xl bg-[#FAFAF6]/95 backdrop-blur-sm border border-[#123F46]/12 px-4 py-3 flex items-center gap-3">
          <svg
            width="40"
            height="28"
            viewBox="0 0 44 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M2 15H11L15 6L21 23L26 11L30 15H42"
              stroke="#123F46"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="40" cy="15" r="3" fill="#D6E98B" stroke="#123F46" strokeWidth="1.5" />
          </svg>
          <div className="min-w-0">
            <p className="font-display text-xs font-bold text-[#123F46] truncate">
              Fear-Free Exam Suites
            </p>
            <p className="text-[11px] text-[#253135]/75 truncate">
              Separate canine &amp; feline pathways
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CarePhilosophyIllustration: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="w-full h-full min-h-[380px] rounded-[2rem] overflow-hidden bg-[#123F46] border border-[#123F46]/12 relative flex items-center justify-center">
      {imgFailed ? (
        <CarePhilosophyFallbackSvg />
      ) : (
        <img
          src={carePhilosophyImg}
          alt="Veterinarian kneeling at eye level with a healthy Border Collie dog while consulting warmly with the pet parent in a sunlit examination room"
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center"
        />
      )}
    </div>
  );
};
