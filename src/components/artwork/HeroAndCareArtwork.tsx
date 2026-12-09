import React from 'react';

export const HeroCareComposition: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[520px] flex items-center justify-center overflow-hidden rounded-[2rem] bg-[#DCEFEB]">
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
          <linearGradient id="dogBody" x1="180" y1="220" x2="360" y2="470" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5B39E" />
            <stop offset="55%" stopColor="#F19A83" />
            <stop offset="100%" stopColor="#DE7E66" />
          </linearGradient>
          <linearGradient id="catBody" x1="390" y1="255" x2="530" y2="470" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FAFAF6" />
            <stop offset="100%" stopColor="#DCEFEB" />
          </linearGradient>
          <linearGradient id="lavenderOrb" x1="470" y1="70" x2="600" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C8C2EE" />
            <stop offset="100%" stopColor="#9E95DC" />
          </linearGradient>
        </defs>

        <rect width="680" height="560" fill="url(#heroBgGrad)" />

        {/* Architectural sun-window light bands */}
        <circle cx="535" cy="135" r="88" fill="url(#lavenderOrb)" opacity="0.65" />
        <path
          d="M90 475C90 305 182 145 340 130C476 117 586 210 595 360C601 448 535 512 435 512H165C118 512 90 498 90 475Z"
          fill="#FAFAF6"
          opacity="0.72"
        />

        {/* Deep Ocean Teal organic clinical backdrop */}
        <path
          d="M155 462C155 318 228 192 355 186C465 181 540 264 540 385C540 456 492 490 412 490H218C178 490 155 478 155 462Z"
          fill="url(#tealShape)"
        />

        {/* Subtle botanical hospital leaf behind */}
        <path
          d="M132 390C96 340 94 265 135 215C168 265 170 336 132 390Z"
          fill="#D6E98B"
          opacity="0.9"
        />
        <path d="M132 385C134 328 134 275 135 225" stroke="#123F46" strokeWidth="2.5" strokeLinecap="round" />

        {/* 3D-shaded Stylized Dog */}
        <g>
          {/* Shadow */}
          <ellipse cx="292" cy="488" rx="108" ry="16" fill="#0B2A2F" opacity="0.28" />
          {/* Torso */}
          <path
            d="M210 478C210 385 242 308 302 308C354 308 380 375 378 478H210Z"
            fill="url(#dogBody)"
          />
          {/* Chest highlight */}
          <path
            d="M268 332C296 332 318 378 318 478H246C246 392 252 332 268 332Z"
            fill="#FAD4C8"
            opacity="0.6"
          />
          {/* Neck & Head */}
          <circle cx="298" cy="248" r="64" fill="url(#dogBody)" />
          {/* Floppy Ear (left) */}
          <path
            d="M242 222C212 228 202 276 218 302C232 325 256 306 258 274C260 250 254 220 242 222Z"
            fill="#C76A53"
          />
          {/* Floppy Ear (right) */}
          <path
            d="M352 224C378 232 384 274 370 298C356 318 338 300 338 270C338 246 342 221 352 224Z"
            fill="#C76A53"
          />
          {/* Muzzle */}
          <ellipse cx="300" cy="268" rx="33" ry="26" fill="#FDECE6" />
          <ellipse cx="300" cy="256" rx="11" ry="8" fill="#253135" />
          {/* Friendly eyes */}
          <circle cx="277" cy="238" r="5.5" fill="#253135" />
          <circle cx="275.5" cy="236.2" r="1.8" fill="#FAFAF6" />
          <circle cx="322" cy="238" r="5.5" fill="#253135" />
          <circle cx="320.5" cy="236.2" r="1.8" fill="#FAFAF6" />
          {/* Gentle smile */}
          <path d="M291 271C295 277 305 277 309 271" stroke="#253135" strokeWidth="2.8" strokeLinecap="round" />
          {/* Collar in Fresh Lime */}
          <path d="M255 308C284 322 316 322 343 308" stroke="#D6E98B" strokeWidth="10" strokeLinecap="round" />
          <circle cx="300" cy="322" r="9" fill="#B9B2E8" stroke="#123F46" strokeWidth="2.5" />
          {/* Paws */}
          <ellipse cx="255" cy="476" rx="22" ry="12" fill="#FDECE6" />
          <ellipse cx="332" cy="476" rx="22" ry="12" fill="#FDECE6" />
        </g>

        {/* 3D-shaded Stylized Cat */}
        <g>
          <ellipse cx="452" cy="488" rx="68" ry="13" fill="#0B2A2F" opacity="0.24" />
          {/* Tail */}
          <path
            d="M495 466C545 462 565 415 548 378C536 353 512 365 516 385"
            stroke="#DCEFEB"
            strokeWidth="18"
            strokeLinecap="round"
          />
          {/* Cat torso */}
          <path
            d="M402 478C402 405 422 346 455 346C488 346 506 405 506 478H402Z"
            fill="url(#catBody)"
          />
          {/* Ears */}
          <path d="M412 292L416 246L446 276Z" fill="#FAFAF6" />
          <path d="M420 284L422 258L440 276Z" fill="#F19A83" opacity="0.7" />
          <path d="M496 292L492 246L462 276Z" fill="#FAFAF6" />
          <path d="M488 284L486 258L468 276Z" fill="#F19A83" opacity="0.7" />
          {/* Head */}
          <circle cx="454" cy="304" r="44" fill="url(#catBody)" />
          {/* Forehead markings */}
          <path d="M446 266L448 278M454 264V279M462 266L460 278" stroke="#B9B2E8" strokeWidth="3" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="436" cy="301" r="4.8" fill="#123F46" />
          <circle cx="434.8" cy="299.6" r="1.5" fill="#FAFAF6" />
          <circle cx="472" cy="301" r="4.8" fill="#123F46" />
          <circle cx="470.8" cy="299.6" r="1.5" fill="#FAFAF6" />
          {/* Nose & whiskers */}
          <path d="M450 311H458L454 316Z" fill="#F19A83" />
          <path d="M424 310H400M424 317H402M484 310H508M484 317H506" stroke="#8FA8AD" strokeWidth="2" strokeLinecap="round" />
          {/* Collar */}
          <path d="M426 346C445 354 464 354 482 346" stroke="#B9B2E8" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="432" cy="477" rx="15" ry="9" fill="#FAFAF6" />
          <ellipse cx="476" cy="477" rx="15" ry="9" fill="#FAFAF6" />
        </g>

        {/* Floating Stethoscope & Diagnostic Glass Card */}
        <g>
          <rect x="86" y="76" width="166" height="92" rx="20" fill="#FAFAF6" stroke="#123F46" strokeOpacity="0.12" strokeWidth="1.5" />
          <path
            d="M112 124H136L148 102L162 146L176 114L186 124H226"
            stroke="#123F46"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="226" cy="124" r="5" fill="#D6E98B" stroke="#123F46" strokeWidth="2" />
          <text x="112" y="102" fill="#253135" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="600">
            Cardiac &amp; Wellness Vitals
          </text>
          <text x="112" y="152" fill="#5A6C72" fontFamily="DM Sans, sans-serif" fontSize="10.5">
            Fear-Free Exam Protocol
          </text>
        </g>

        {/* Floating 3D Medical Cross Badge */}
        <g>
          <rect x="488" y="218" width="66" height="66" rx="20" fill="#D6E98B" />
          <path d="M521 236V266M506 251H536" stroke="#123F46" strokeWidth="5.5" strokeLinecap="round" />
        </g>

        {/* Circular Seal: Care. Compassion. Confidence. */}
        <g transform="translate(566, 98)">
          <circle cx="0" cy="0" r="54" fill="#123F46" />
          <circle cx="0" cy="0" r="46" stroke="#D6E98B" strokeWidth="1.2" strokeDasharray="3 4" />
          <text
            x="0"
            y="-14"
            textAnchor="middle"
            fill="#D6E98B"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="0.06em"
          >
            CARE ·
          </text>
          <text
            x="0"
            y="3"
            textAnchor="middle"
            fill="#FAFAF6"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="0.04em"
          >
            COMPASSION ·
          </text>
          <text
            x="0"
            y="20"
            textAnchor="middle"
            fill="#B9B2E8"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="0.05em"
          >
            CONFIDENCE
          </text>
        </g>
      </svg>
    </div>
  );
};

export const CarePhilosophyIllustration: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[380px] rounded-[2rem] overflow-hidden bg-[#123F46] relative flex items-center justify-center">
      <svg
        viewBox="0 0 600 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Veterinary clinician comforting a dog alongside a pet parent in a warm consultation room"
        className="w-full h-full object-cover"
      >
        <rect width="600" height="560" fill="#123F46" />
        {/* Warm sunlit arch */}
        <path
          d="M90 560V245C90 130 184 55 300 55C416 55 510 130 510 245V560H90Z"
          fill="#DCEFEB"
        />
        <circle cx="420" cy="145" r="56" fill="#D6E98B" opacity="0.65" />
        <circle cx="170" cy="180" r="42" fill="#B9B2E8" opacity="0.55" />

        {/* Examination floor mat */}
        <rect x="125" y="438" width="350" height="52" rx="18" fill="#EEF1EF" />

        {/* Veterinarian seated at eye level */}
        <g>
          <path d="M168 465C168 370 205 315 262 315C315 315 342 365 342 465H168Z" fill="#123F46" />
          {/* Scrubs collar */}
          <path d="M236 318L262 352L288 318" fill="#DCEFEB" />
          {/* Stethoscope */}
          <path d="M225 325C218 372 240 402 262 402C284 402 302 372 296 325" stroke="#D6E98B" strokeWidth="5" strokeLinecap="round" />
          <circle cx="262" cy="406" r="8" fill="#FAFAF6" stroke="#123F46" strokeWidth="2.5" />
          {/* Head */}
          <circle cx="262" cy="252" r="46" fill="#E8B298" />
          <path d="M216 248C216 212 240 194 268 196C296 198 312 218 308 252C298 230 278 222 252 224C232 226 222 236 216 248Z" fill="#253135" />
          <circle cx="248" cy="252" r="3.5" fill="#253135" />
          <circle cx="276" cy="252" r="3.5" fill="#253135" />
          <path d="M252 268C258 274 268 274 273 268" stroke="#253135" strokeWidth="2.5" strokeLinecap="round" />
          {/* Gentle arm reaching to dog */}
          <path d="M306 358C335 372 355 390 375 398" stroke="#123F46" strokeWidth="22" strokeLinecap="round" />
          <circle cx="378" cy="399" r="12" fill="#E8B298" />
        </g>

        {/* Calm Dog */}
        <g>
          <path d="M350 465C350 400 374 355 415 355C452 355 474 398 474 465H350Z" fill="#F19A83" />
          <circle cx="408" cy="322" r="38" fill="#F19A83" />
          <path d="M376 306C360 315 356 344 368 358C378 368 390 352 390 330Z" fill="#C76A53" />
          <path d="M438 306C452 315 456 344 444 358C434 368 424 352 424 330Z" fill="#C76A53" />
          <ellipse cx="405" cy="334" rx="20" ry="15" fill="#FDECE6" />
          <ellipse cx="405" cy="327" rx="6.5" ry="4.5" fill="#253135" />
          <circle cx="392" cy="316" r="3.5" fill="#253135" />
          <circle cx="419" cy="316" r="3.5" fill="#253135" />
          <path d="M380 360C398 368 418 368 434 360" stroke="#B9B2E8" strokeWidth="7" strokeLinecap="round" />
        </g>

        {/* Calm Heart Motif */}
        <path
          d="M340 202C340 190 354 184 362 194C370 184 384 190 384 202C384 218 362 230 362 230C362 230 340 218 340 202Z"
          fill="#F19A83"
        />
      </svg>
    </div>
  );
};
