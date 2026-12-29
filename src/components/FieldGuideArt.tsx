import React, { useState } from 'react';
import { BirdSpecies } from '../data/birds';

export function FeatherMotif({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M52 10C38 12 21 24 14 44C12 49 11 54 11 54C11 54 17 51 23 49C42 42 54 25 52 10Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 56C17 44 28 31 50 13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M27 32L20 27M35 25L29 20M43 19L38 15M29 36L36 39M37 29L44 31"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LeafSprig({ className = 'w-24 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 16C34 16 74 16 112 16"
        stroke="#2a5b40"
        strokeOpacity="0.45"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M36 16C32 9 25 7 22 9C24 13 30 16 36 16Z"
        fill="#2a5b40"
        fillOpacity="0.28"
        stroke="#2a5b40"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <path
        d="M60 16C56 8 49 5 45 7C47 12 53 16 60 16Z"
        fill="#2a5b40"
        fillOpacity="0.32"
        stroke="#2a5b40"
        strokeOpacity="0.6"
        strokeWidth="1"
      />
      <path
        d="M60 16C64 24 71 27 75 25C73 20 67 16 60 16Z"
        fill="#1b6b93"
        fillOpacity="0.22"
        stroke="#1b6b93"
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      <path
        d="M86 16C90 9 97 7 100 9C98 13 92 16 86 16Z"
        fill="#2a5b40"
        fillOpacity="0.28"
        stroke="#2a5b40"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <circle cx="60" cy="16" r="2.2" fill="#a86416" fillOpacity="0.7" />
    </svg>
  );
}

export function LittleEgretPlate() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full block"
      role="img"
      aria-label="Hand-drawn field guide illustration of a Little Egret wading in shallow water"
    >
      <defs>
        <linearGradient id="egretSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e6f0f2" />
          <stop offset="68%" stopColor="#f4efe3" />
          <stop offset="100%" stopColor="#d9e7e8" />
        </linearGradient>
        <linearGradient id="egretWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b8d4d9" />
          <stop offset="100%" stopColor="#8bb2bc" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#egretSky)" />
      {/* Distant soft sun */}
      <circle cx="305" cy="72" r="32" fill="#f7dca4" fillOpacity="0.65" />
      {/* Distant marsh reeds */}
      <path
        d="M28 232C34 185 30 142 22 108M42 232C46 190 54 150 62 124M56 232C58 205 64 185 70 164M334 232C328 190 322 150 314 118M350 232C354 196 364 160 374 138M366 232C369 208 375 190 384 176"
        stroke="#557a5e"
        strokeWidth="2.5"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path d="M22 108C26 118 32 126 37 132M62 124C56 135 50 145 48 156M314 118C320 128 328 134 333 139" stroke="#6c8f73" strokeWidth="1.8" strokeOpacity="0.55" strokeLinecap="round" />

      {/* Calm wetland water band */}
      <rect y="220" width="400" height="80" fill="url(#egretWater)" />
      <path d="M0 220H400" stroke="#6c949e" strokeWidth="1.5" strokeOpacity="0.5" />
      {/* Ripples */}
      <ellipse cx="198" cy="252" rx="46" ry="5" fill="none" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.5" />
      <ellipse cx="198" cy="252" rx="68" ry="8" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M74 240H118M278 242H332M120 272H172M248 278H296" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />

      {/* Reflections of black legs */}
      <path d="M188 252L185 284M212 248L216 280" stroke="#2c3a3e" strokeOpacity="0.25" strokeWidth="3.2" strokeLinecap="round" />

      {/* Slender Black Legs & signature Bright Yellow Feet */}
      <path d="M186 184L190 218L188 248" stroke="#1f2726" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M210 182L214 215L210 245" stroke="#1f2726" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Yellow feet */}
      <path d="M188 248L174 252M188 248L184 255M188 248L199 253" stroke="#e2a71d" strokeWidth="3" strokeLinecap="round" />
      <path d="M210 245L199 249M210 245L213 252M210 245L224 248" stroke="#e2a71d" strokeWidth="3" strokeLinecap="round" />

      {/* Egret Body (vintage plate crisp lines + snowy cream fill) */}
      <path
        d="M150 162C168 140 216 135 244 156C258 167 255 184 235 190C210 198 164 195 142 180C133 174 138 168 150 162Z"
        fill="#fffdf8"
        stroke="#2f3f3a"
        strokeWidth="1.6"
      />
      {/* Delicate lacy back plumes */}
      <path
        d="M152 162C136 154 122 160 112 172M162 158C144 148 128 150 114 162M174 154C152 142 136 142 122 150"
        stroke="#4f5f59"
        strokeWidth="1.15"
        strokeOpacity="0.65"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M168 155C192 149 218 155 236 168"
        stroke="#cbd5d1"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Graceful S-curved neck and head */}
      <path
        d="M228 160C244 148 242 124 232 106C226 95 224 80 232 70C240 60 256 60 264 68C270 74 268 84 258 88C249 91 250 100 256 112C264 128 264 152 248 172Z"
        fill="#fffdf8"
        stroke="#2f3f3a"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Head crest plumes */}
      <path d="M234 66C218 59 204 62 192 68M231 70C216 68 202 72 194 78" stroke="#3d4f49" strokeWidth="1.25" strokeLinecap="round" fill="none" />
      {/* Dark slender bill */}
      <path d="M266 72L318 76L265 81Z" fill="#232c2b" stroke="#181f1e" strokeWidth="0.9" strokeLinejoin="round" />
      {/* Yellow lore & sharp eye */}
      <path d="M258 72L267 74L265 79L257 77Z" fill="#e5b82e" />
      <circle cx="255" cy="72" r="3" fill="#f3d44f" stroke="#222a29" strokeWidth="0.8" />
      <circle cx="255.6" cy="72" r="1.4" fill="#18201f" />

      {/* Subtle plate caption frame */}
      <text
        x="18"
        y="28"
        fill="#39524c"
        fontSize="11"
        fontFamily="IBM Plex Mono, monospace"
        letterSpacing="0.08em"
      >
        ILLUSTRATED PLATE 07
      </text>
    </svg>
  );
}

export function BlackDrongoPlate() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full block"
      role="img"
      aria-label="Hand-drawn field guide illustration of a Black Drongo perched on a dry twig"
    >
      <defs>
        <linearGradient id="drongoSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efe8d5" />
          <stop offset="65%" stopColor="#f8f2e4" />
          <stop offset="100%" stopColor="#e5ddc5" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#drongoSky)" />
      {/* Soft warm morning sun */}
      <circle cx="96" cy="84" r="38" fill="#e8ba62" fillOpacity="0.32" />
      {/* Distant dry grass silhouettes */}
      <path
        d="M28 298C36 254 44 218 62 192M48 298C56 260 72 232 90 212M312 298C318 264 310 226 296 196M340 298C348 262 362 230 378 206"
        stroke="#8c7a49"
        strokeWidth="2"
        strokeOpacity="0.35"
        strokeLinecap="round"
        fill="none"
      />

      {/* Perch branch */}
      <path
        d="M36 226C116 198 202 184 366 190"
        stroke="#654d36"
        strokeWidth="6.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M110 202C122 188 130 174 134 158M298 188C312 174 328 164 342 160"
        stroke="#654d36"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Tiny leaves on twig */}
      <path d="M134 158C124 148 118 138 122 132C130 136 138 148 134 158Z" fill="#5e7f52" fillOpacity="0.72" />
      <path d="M342 160C350 148 362 142 368 146C362 156 350 162 342 160Z" fill="#5e7f52" fillOpacity="0.72" />
      <path d="M324 172C334 172 344 178 348 186C336 184 326 179 324 172Z" fill="#708f5e" fillOpacity="0.62" />

      {/* Dramatic forked fishtail extending down-left */}
      <path
        d="M180 156L116 254L126 266C144 244 166 216 188 176Z"
        fill="#1c242b"
        stroke="#0f1418"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M192 164L154 268L142 276C150 248 164 212 178 172Z"
        fill="#222d36"
        stroke="#0f1418"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Subtle blue sheen lines on tail */}
      <path d="M174 172L132 248M183 180L154 256" stroke="#537896" strokeWidth="1" strokeOpacity="0.55" strokeLinecap="round" />

      {/* Gripping claws */}
      <path d="M204 178L200 192M210 179L210 192M218 178L222 191" stroke="#181c20" strokeWidth="2.8" strokeLinecap="round" />

      {/* Sleek glossy Black Drongo body */}
      <path
        d="M174 150C172 118 194 90 220 82C236 77 254 84 258 98C262 112 248 124 242 138C234 156 218 176 196 178C180 180 174 168 174 150Z"
        fill="#1b2329"
        stroke="#0e1317"
        strokeWidth="1.5"
      />
      {/* Glossy indigo wing panel sheen */}
      <path
        d="M180 144C186 122 204 108 222 108C230 118 220 148 196 168C182 168 176 156 180 144Z"
        fill="#263542"
        stroke="#3c556b"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <path d="M192 126C202 120 212 118 220 120M188 138C198 132 208 130 216 132" stroke="#6d8fa8" strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />

      {/* Head & signature slightly hooked sharp bill */}
      <path
        d="M226 84C238 72 258 72 266 86C272 96 266 110 250 112C238 114 224 102 226 84Z"
        fill="#1b2329"
      />
      <path d="M262 84L296 86C294 92 282 95 262 94Z" fill="#12171b" />
      <path d="M264 90L292 89" stroke="#3c4c59" strokeWidth="0.9" />
      {/* Bold crimson red eye */}
      <circle cx="251" cy="86" r="3.6" fill="#c13128" />
      <circle cx="251.5" cy="86" r="1.7" fill="#120b0b" />
      <circle cx="252.2" cy="85" r="0.7" fill="#ffffff" />

      {/* Subtle plate caption frame */}
      <text
        x="18"
        y="28"
        fill="#5b4933"
        fontSize="11"
        fontFamily="IBM Plex Mono, monospace"
        letterSpacing="0.08em"
      >
        ILLUSTRATED PLATE 08
      </text>
    </svg>
  );
}

export function BirdMedia({
  bird,
  aspectClass = 'aspect-[4/3]',
}: {
  bird: BirdSpecies;
  aspectClass?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (bird.illustrationType === 'little-egret') {
    return (
      <div className={`${aspectClass} w-full overflow-hidden paper-plate-pattern`}>
        <LittleEgretPlate />
      </div>
    );
  }

  if (bird.illustrationType === 'black-drongo') {
    return (
      <div className={`${aspectClass} w-full overflow-hidden paper-plate-pattern`}>
        <BlackDrongoPlate />
      </div>
    );
  }

  if (!bird.image || imgError) {
    return (
      <div
        className={`${aspectClass} w-full flex flex-col items-center justify-center bg-[#e5ece0] text-[#2a5b40] p-6 text-center`}
      >
        <FeatherMotif className="w-12 h-12 mb-3 opacity-80" />
        <p className="font-display text-lg font-semibold text-[#1e2b22]">{bird.commonName}</p>
        <p className="text-xs text-[#4b5a4f] italic mt-1">{bird.scientificName}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-[#ebe5d7]`}>
      <img
        src={bird.image}
        alt={`${bird.commonName} (${bird.scientificName}) in its natural habitat in Telangana`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}
