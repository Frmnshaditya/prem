import React from 'react';

interface OrnamentProps {
  className?: string;
}

/**
 * Javanese Gunungan (Kayon) gold-brown ornamental crest matching divit.id/adat-jawa/
 */
export const GununganMotif: React.FC<OrnamentProps> = ({ className = 'w-24 h-36' }) => (
  <svg
    viewBox="0 0 180 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M90 10 C74 36, 44 68, 28 110 C15 144, 18 188, 24 234 L156 234 C162 188, 165 144, 152 110 C136 68, 106 36, 90 10 Z"
      stroke="currentColor"
      strokeWidth="1.8"
      fill="currentColor"
      fillOpacity="0.1"
    />
    <path
      d="M90 28 C78 50, 54 78, 40 116 C30 145, 32 182, 36 222 L144 222 C148 182, 150 145, 140 116 C126 78, 102 50, 90 28 Z"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeOpacity="0.75"
    />
    <path d="M90 222 L90 54" stroke="currentColor" strokeWidth="1.4" />
    <path
      d="M90 40 C84 52, 84 65, 90 74 C96 65, 96 52, 90 40 Z"
      fill="currentColor"
      fillOpacity="0.9"
    />
    <path
      d="M90 170 C74 166, 58 152, 54 134 C66 136, 78 146, 90 154 M90 170 C106 166, 122 152, 126 134 C114 136, 102 146, 90 154"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M90 132 C76 126, 66 112, 66 96 C76 100, 84 110, 90 118 M90 132 C104 126, 114 112, 114 96 C104 100, 96 110, 90 118"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M90 98 C80 92, 74 82, 76 70 C83 74, 87 82, 90 88 M90 98 C100 92, 106 82, 104 70 C97 74, 93 82, 90 88"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <rect x="68" y="188" width="44" height="34" rx="2" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M78 222 L78 202 C78 196, 102 196, 102 202 L102 222"
      stroke="currentColor"
      strokeWidth="1.1"
    />
    <path d="M16 234 L164 234" stroke="currentColor" strokeWidth="1.6" />
    <path d="M26 244 L154 244" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.7" />
  </svg>
);

/**
 * Top carved Javanese filigree border (JAWA-MOTIF-ATAS)
 */
export const JawaMotifTop: React.FC<OrnamentProps> = ({ className = 'w-full h-14' }) => (
  <svg
    viewBox="0 0 400 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M0 12 Q100 12 150 38 Q175 50 200 62 Q225 50 250 38 Q300 12 400 12"
      stroke="#A38C5E"
      strokeWidth="1.4"
      strokeOpacity="0.65"
    />
    <path
      d="M30 14 C75 20, 120 34, 165 54 C180 60, 192 64, 200 68 C208 64, 220 60, 235 54 C280 34, 325 20, 370 14"
      stroke="#D7BB83"
      strokeWidth="1"
      strokeOpacity="0.7"
    />
    <path
      d="M200 6 C192 18, 192 30, 200 40 C208 30, 208 18, 200 6 Z"
      fill="#D7BB83"
      fillOpacity="0.65"
    />
    <circle cx="200" cy="48" r="4" fill="#A38C5E" fillOpacity="0.8" />
    <circle cx="135" cy="28" r="2.5" fill="#D7BB83" fillOpacity="0.7" />
    <circle cx="265" cy="28" r="2.5" fill="#D7BB83" fillOpacity="0.7" />
  </svg>
);

/**
 * Split Wayang Gunungan Batik Panel (frames 0s - 2.6s of Divit.id-01.-Jawa-Motion)
 */
export const WayangBatikPanelSVG: React.FC<{ side: 'left' | 'right'; className?: string }> = ({
  side,
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 240 800"
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${side === 'right' ? '-scale-x-100' : ''}`}
    aria-hidden="true"
  >
    {/* Deep Sogan Batik Ground */}
    <rect width="240" height="800" fill="#4A3214" />

    {/* Swirling Gold Sulur Tendrils */}
    <g stroke="#B8873D" strokeOpacity="0.65" strokeWidth="2.2" strokeLinecap="round">
      <path d="M18 40 C58 28, 84 62, 62 94 C44 120, 12 104, 24 76" />
      <path d="M90 120 C145 98, 178 148, 146 186 C122 212, 84 190, 102 158" />
      <path d="M22 210 C68 188, 106 238, 80 282 C58 316, 16 294, 34 256" />
      <path d="M110 300 C168 274, 206 328, 174 374 C146 410, 102 384, 126 346" />
      <path d="M36 420 C88 398, 120 450, 88 492 C64 522, 22 496, 44 462" />
    </g>

    {/* Diagonal Golden Bamboo/Spear Beam */}
    <g transform="rotate(28 120 280)">
      <rect x="-40" y="218" width="340" height="34" rx="4" fill="#C99746" stroke="#6E4B1E" strokeWidth="2" />
      <line x1="-30" y1="228" x2="290" y2="228" stroke="#DFB468" strokeWidth="2.5" strokeOpacity="0.7" />
      <line x1="-30" y1="242" x2="290" y2="242" stroke="#8E6327" strokeWidth="2" strokeOpacity="0.75" />
    </g>

    {/* Flying Golden Wayang Bird Silhouettes */}
    <path
      d="M52 108 C72 86, 98 92, 114 72 C108 98, 92 114, 118 126 C92 128, 76 122, 62 142 C60 124, 46 118, 30 116 C40 110, 46 112, 52 108 Z"
      fill="#C99746"
      stroke="#78521E"
      strokeWidth="1.2"
    />
    <path
      d="M158 58 C178 44, 198 54, 212 38 C206 62, 194 74, 214 88 C190 86, 178 80, 166 96 C164 80, 152 72, 140 70 Z"
      fill="#C99746"
      stroke="#78521E"
      strokeWidth="1.2"
    />

    {/* Mythical Wayang Tiger / Singa Figure Climbing */}
    <g>
      <path
        d="M132 186 C158 148, 206 138, 224 166 C236 186, 226 226, 194 242 C178 250, 168 272, 152 280 C138 286, 128 266, 144 252 C154 242, 140 232, 126 238 C114 242, 108 228, 120 218 Z"
        fill="#C99746"
        stroke="#6E4B1E"
        strokeWidth="1.8"
      />
      <path
        d="M18 486 C42 438, 92 422, 124 446 C144 462, 168 454, 182 466 C192 476, 180 494, 158 492 C136 490, 122 508, 112 536 C96 582, 62 630, 26 672 L4 648 C34 606, 54 568, 54 534 C54 510, 26 508, 18 486 Z"
        fill="#C99746"
        stroke="#6E4B1E"
        strokeWidth="1.8"
      />
      <ellipse cx="78" cy="456" rx="4" ry="2.2" fill="#4A3214" />
    </g>

    {/* Cream-Ivory Scalloped Megamendung / Kayon Cloud Scales at Lower Diagonal */}
    <g fill="#F6EEDB" stroke="#C99746" strokeWidth="2.5">
      <circle cx="215" cy="435" r="28" />
      <circle cx="178" cy="462" r="28" />
      <circle cx="142" cy="492" r="28" />
      <circle cx="106" cy="524" r="28" />
      <circle cx="72" cy="560" r="28" />
      <circle cx="42" cy="598" r="28" />
      <circle cx="215" cy="495" r="28" />
      <circle cx="175" cy="528" r="28" />
      <circle cx="136" cy="562" r="28" />
      <circle cx="96" cy="598" r="28" />
      <circle cx="58" cy="636" r="28" />
      <circle cx="24" cy="676" r="28" />
      <circle cx="210" cy="558" r="28" />
      <circle cx="168" cy="594" r="28" />
      <circle cx="126" cy="632" r="28" />
      <circle cx="84" cy="670" r="28" />
      <circle cx="44" cy="710" r="28" />
      <circle cx="188" cy="645" r="32" />
      <circle cx="140" cy="690" r="32" />
      <circle cx="92" cy="735" r="32" />
      <circle cx="46" cy="776" r="32" />
    </g>

    {/* Cross-Hatched Golden Lattice Triangle on Outer Edge */}
    <g>
      <path d="M196 340 L240 310 L240 620 L160 540 Z" fill="#CFA254" stroke="#78521E" strokeWidth="2" />
      <path
        d="M190 360 L240 410 M180 400 L240 460 M172 440 L240 508 M166 480 L240 554 M162 520 L240 598"
        stroke="#78521E"
        strokeWidth="1.5"
        strokeOpacity="0.65"
      />
      <path
        d="M240 335 L178 398 M240 385 L168 456 M240 435 L162 512 M240 485 L178 548"
        stroke="#78521E"
        strokeWidth="1.5"
        strokeOpacity="0.65"
      />
    </g>

    {/* Stylized Gunungan Eyes Crest near Bottom */}
    <g transform="translate(86, 675)">
      <path
        d="M10 68 C42 20, 96 6, 146 28 C130 68, 96 100, 44 108 Z"
        fill="#E4C178"
        stroke="#6E4B1E"
        strokeWidth="2"
      />
      <ellipse cx="64" cy="52" rx="14" ry="9" fill="#FFFDF7" stroke="#5A3C18" strokeWidth="2" />
      <circle cx="64" cy="52" r="5" fill="#4A3214" />
      <ellipse cx="110" cy="62" rx="14" ry="9" fill="#FFFDF7" stroke="#5A3C18" strokeWidth="2" />
      <circle cx="110" cy="62" r="5" fill="#4A3214" />
    </g>
  </svg>
);

/**
 * Vintage Engraved Sepia-Blush Javanese Forest Canopy Backdrop (sec_03 - sec_16)
 */
export const JavaneseForestBackdropSVG: React.FC<OrnamentProps> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 430 780"
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="divitSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#DEC5BC" />
        <stop offset="45%" stopColor="#E7D3CC" />
        <stop offset="100%" stopColor="#C8A99D" />
      </linearGradient>
      <pattern id="engravingLines" width="40" height="7" patternUnits="userSpaceOnUse">
        <line x1="0" y1="3.5" x2="40" y2="3.5" stroke="#B7988D" strokeWidth="0.9" strokeOpacity="0.45" />
      </pattern>
    </defs>

    {/* Blush Sepia Sky + Horizontal Engraving Texture */}
    <rect width="430" height="780" fill="url(#divitSky)" />
    <rect width="430" height="520" fill="url(#engravingLines)" />

    {/* Distant Dusty Mauve Forest Trees */}
    <g fill="#BC9C92" fillOpacity="0.65">
      <path d="M-20 480 C-10 360, 25 260, 82 248 C138 236, 178 310, 186 430 L186 560 L-20 560 Z" />
      <path d="M240 460 C252 330, 294 240, 355 232 C410 225, 442 290, 450 420 L450 560 L240 560 Z" />
      <path d="M110 470 C128 380, 176 340, 215 344 C262 348, 304 390, 316 490 L110 490 Z" fill="#C4A59B" fillOpacity="0.55" />
    </g>

    {/* Upper Hanging Banyan Roots (Left) & Arching Palm Fronds (Right) */}
    <g stroke="#B8978C" strokeOpacity="0.72" fill="#B8978C" fillOpacity="0.32">
      <path d="M0 0 L190 0 C160 44, 118 78, 72 98 C34 114, 12 136, 0 156 Z" />
      <path d="M36 62 C34 128, 42 184, 34 242 M68 58 C74 122, 62 178, 70 232 M104 42 C106 110, 96 164, 102 212 M138 28 C144 96, 134 146, 140 198" strokeWidth="1.2" fill="none" />
      {/* Right Palm Fronds */}
      <path d="M430 48 C372 44, 304 64, 240 112" strokeWidth="2.4" fill="none" />
      <path d="M412 52 L392 84 M390 54 L368 92 M368 58 L344 100 M346 66 L320 110 M322 76 L296 122 M298 88 L272 134 M276 100 L252 142" strokeWidth="1.6" fill="none" />
      <path d="M430 132 C384 142, 342 170, 308 214" strokeWidth="2.2" fill="none" />
      <path d="M416 138 L398 176 M394 148 L374 188 M372 160 L350 202 M348 176 L328 218" strokeWidth="1.5" fill="none" />
    </g>

    {/* Top White-Rimmed Etched Canopy Framing Upper Corners */}
    <g>
      <path
        d="M-10 0 L186 0 C196 42, 166 86, 124 96 C98 102, 78 134, 42 136 L-10 144 Z"
        fill="#B69488"
        stroke="#FFFDF8"
        strokeWidth="2.2"
      />
      <path
        d="M254 0 L440 0 L440 165 C398 172, 356 146, 336 116 C312 82, 266 64, 254 0 Z"
        fill="#B69488"
        stroke="#FFFDF8"
        strokeWidth="2.2"
      />
    </g>

    {/* Mid-Upper Warm Ochre Etched Tree Canopy (Left) & Cream Line-Art Canopy (Right) */}
    <g>
      <path
        d="M-15 170 C24 142, 82 146, 114 184 C146 222, 134 274, 92 292 C52 308, 12 298, -15 278 Z"
        fill="#DFB67B"
        fillOpacity="0.88"
        stroke="#FFFDF8"
        strokeWidth="2"
      />
      <path
        d="M12 296 C44 268, 52 242, 46 212 M44 276 C66 252, 84 228, 92 204 M44 282 C28 258, 14 236, 4 214"
        stroke="#8B634E"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Delicate White-Outlined Tree on Left */}
      <path
        d="M-8 232 C34 198, 96 200, 136 238 C166 266, 168 318, 136 344 C98 374, 34 366, -8 336 Z"
        fill="#FDF9F2"
        fillOpacity="0.72"
        stroke="#8C6758"
        strokeWidth="1.4"
      />
      <path
        d="M28 358 C44 328, 48 294, 40 256 M46 312 C74 286, 102 272, 126 264 M44 300 C24 278, 8 264, -4 252"
        stroke="#8C6758"
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* Right Side Ochre & White Etched Foliage */}
      <path
        d="M294 216 C322 178, 386 174, 442 202 L442 326 C388 336, 326 324, 294 288 C272 264, 276 240, 294 216 Z"
        fill="#FDF8EE"
        fillOpacity="0.82"
        stroke="#DFB67B"
        strokeWidth="1.8"
      />
      <path
        d="M276 322 C298 282, 358 268, 442 278 L442 426 C378 440, 306 426, 274 388 C252 362, 260 342, 276 322 Z"
        fill="#FFFDF8"
        fillOpacity="0.88"
        stroke="#947162"
        strokeWidth="1.6"
      />
    </g>

    {/* Center Golden-Ochre Tree Behind Joglo Roof */}
    <path
      d="M92 548 C84 472, 136 420, 215 418 C294 416, 344 470, 336 552 C332 598, 286 632, 215 632 C144 632, 98 598, 92 548 Z"
      fill="#E2B97C"
      stroke="#FFFDF8"
      strokeWidth="2.5"
    />

    {/* Lower Left & Right Sogan Brown Etched Woodlands */}
    <g>
      <path
        d="M-18 446 C26 426, 86 446, 114 494 C138 536, 128 608, 88 648 L-18 648 Z"
        fill="#9B7566"
        stroke="#FFFDF8"
        strokeWidth="2"
      />
      <path
        d="M448 446 C404 426, 344 446, 316 494 C292 536, 302 608, 342 648 L448 648 Z"
        fill="#9B7566"
        stroke="#FFFDF8"
        strokeWidth="2"
      />
    </g>
  </svg>
);

/**
 * Vintage Watercolor/Etching Joglo Pendopo House SVG (exact sec_05 - sec_16 proportions)
 */
export const JogloHouseSVG: React.FC<OrnamentProps> = ({ className = 'w-72 h-44' }) => (
  <svg
    viewBox="0 0 340 212"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Joglo Upper Pyramid Roof */}
    <path
      d="M126 30 L214 30 L254 96 L86 96 Z"
      fill="#D4BC96"
      stroke="#5C4324"
      strokeWidth="2"
    />
    {/* Shading Planes on Upper Roof */}
    <path d="M126 30 L170 30 L170 96 L86 96 Z" fill="#E3CEAB" fillOpacity="0.5" />
    <path d="M170 30 L214 30 L254 96 L170 96 Z" fill="#BD9E74" fillOpacity="0.45" />

    {/* Lower Wide Limasan Eaves */}
    <path
      d="M86 96 L254 96 L316 126 L24 126 Z"
      fill="#DFC7A0"
      stroke="#5C4324"
      strokeWidth="2"
    />
    <path d="M24 126 L316 126 L312 132 L28 132 Z" fill="#7A5B36" />

    {/* Scalloped Javanese Makutha Roof Ridge Ornaments (matching sec_10 & sec_14) */}
    <path
      d="M126 30 C131 20, 139 20, 144 30 C149 20, 157 20, 162 30 C167 20, 173 20, 178 30 C183 20, 191 20, 196 30 C201 20, 209 20, 214 30"
      stroke="#5C4324"
      strokeWidth="1.8"
      fill="#DFC7A0"
    />
    <path
      d="M126 30 C114 32, 114 42, 120 44 C108 46, 106 56, 112 58 C98 60, 96 70, 102 72 C88 74, 86 84, 92 86 C76 92, 62 104, 52 108 C42 108, 30 112, 26 120"
      stroke="#5C4324"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M214 30 C226 32, 226 42, 220 44 C232 46, 234 56, 228 58 C242 60, 244 70, 238 72 C252 74, 254 84, 248 86 C264 92, 278 104, 288 108 C298 108, 310 112, 314 120"
      stroke="#5C4324"
      strokeWidth="1.6"
      strokeLinecap="round"
    />

    {/* Vertical & Horizontal Shingle Texture Lines */}
    <path
      d="M142 30 L114 96 M156 30 L142 96 M170 30 L170 96 M184 30 L198 96 M198 30 L226 96"
      stroke="#7A5B36"
      strokeWidth="1.1"
      strokeOpacity="0.6"
    />
    <path
      d="M108 96 L72 126 M136 96 L118 126 M170 96 L170 126 M204 96 L222 126 M232 96 L268 126"
      stroke="#7A5B36"
      strokeWidth="1.1"
      strokeOpacity="0.55"
    />
    <path
      d="M114 52 L226 52 M100 74 L240 74 M60 111 L280 111"
      stroke="#7A5B36"
      strokeWidth="0.9"
      strokeOpacity="0.4"
    />

    {/* Teak Pendopo Walls & Columns */}
    <rect x="64" y="132" width="212" height="72" fill="#B99C72" stroke="#5C4324" strokeWidth="1.8" />
    {/* Decorative Carved Eave Brackets (Tumpangsari / Bahu Danyang) */}
    <path d="M44 132 L64 132 L64 148 C54 146, 48 140, 44 132 Z" fill="#DFC7A0" stroke="#5C4324" strokeWidth="1.2" />
    <path d="M296 132 L276 132 L276 148 C286 146, 292 140, 296 132 Z" fill="#DFC7A0" stroke="#5C4324" strokeWidth="1.2" />

    {/* Left & Right Wooden Shuttered Windows */}
    <rect x="82" y="142" width="38" height="36" fill="#735130" stroke="#472A1C" strokeWidth="1.5" />
    <line x1="101" y1="142" x2="101" y2="178" stroke="#472A1C" strokeWidth="1" />
    <rect x="220" y="142" width="38" height="36" fill="#735130" stroke="#472A1C" strokeWidth="1.5" />
    <line x1="239" y1="142" x2="239" y2="178" stroke="#472A1C" strokeWidth="1" />

    {/* Center Carved Double Gebyok Doors */}
    <rect x="136" y="136" width="68" height="68" fill="#E8DCC3" stroke="#5C4324" strokeWidth="2" />
    <line x1="170" y1="136" x2="170" y2="204" stroke="#5C4324" strokeWidth="1.6" />
    <path d="M138 152 C142 140, 156 140, 166 150 M202 152 C198 140, 184 140, 174 150" stroke="#8C6D46" strokeWidth="1.2" />
    <circle cx="165" cy="172" r="2" fill="#472A1C" />
    <circle cx="175" cy="172" r="2" fill="#472A1C" />

    {/* Teak Columns */}
    <rect x="60" y="132" width="8" height="72" fill="#7A5B36" />
    <rect x="124" y="132" width="8" height="72" fill="#7A5B36" />
    <rect x="208" y="132" width="8" height="72" fill="#7A5B36" />
    <rect x="272" y="132" width="8" height="72" fill="#7A5B36" />

    {/* Carved Lower Balustrade Slats */}
    <path d="M72 182 L124 182 M216 182 L268 182" stroke="#5C4324" strokeWidth="1.4" />
    <path d="M84 182 L84 202 M96 182 L96 202 M108 182 L108 202 M232 182 L232 202 M244 182 L244 202 M256 182 L256 202" stroke="#6B5032" strokeWidth="1.2" />
  </svg>
);

/**
 * Ceremonial Javanese Janur Kuning Archway (curving left/right in sec_05 - sec_16)
 */
export const JanurKuningSVG: React.FC<{ flip?: boolean; className?: string }> = ({
  flip = false,
  className = 'w-28 h-52',
}) => (
  <svg
    viewBox="0 0 130 230"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${flip ? '-scale-x-100' : ''}`}
    aria-hidden="true"
  >
    {/* Wrapped Bamboo Base */}
    <path d="M8 228 L18 176 L26 178 L18 228 Z" fill="#9E9B3B" stroke="#6E6B24" strokeWidth="1.4" />
    {/* Graceful Bamboo Penjor Arch Stem */}
    <path
      d="M18 192 C22 104, 34 36, 76 24 C98 18, 108 32, 102 52"
      stroke="#858129"
      strokeWidth="6.5"
      strokeLinecap="round"
    />
    <path
      d="M18 192 C22 104, 34 36, 76 24 C98 18, 108 32, 102 52"
      stroke="#C9C455"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    {/* Cascading Hanging Janur Ribbon Strips */}
    <path
      d="M58 32 C54 68, 52 104, 48 136 M72 25 C68 62, 66 96, 62 126 M84 25 C80 54, 78 82, 76 106"
      stroke="#DED66A"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path
      d="M58 32 C54 68, 52 104, 48 136 M72 25 C68 62, 66 96, 62 126"
      stroke="#918D2F"
      strokeWidth="0.9"
      strokeDasharray="6 6"
    />
    {/* Braided Ketupat / Janur Lantern Pendant */}
    <path
      d="M102 52 C92 66, 88 80, 96 96 L108 96 C116 80, 112 66, 102 52 Z"
      fill="#D7C85C"
      stroke="#7E7827"
      strokeWidth="1.4"
    />
    <path d="M95 66 L109 66 M93 78 L111 78 M102 52 L102 96" stroke="#7E7827" strokeWidth="1" />
  </svg>
);

/**
 * Vintage Watercolor Floral Garden Base along bottom foreground (sec_08 - sec_16)
 */
export const FloralGardenBaseSVG: React.FC<OrnamentProps> = ({
  className = 'w-full h-36',
}) => (
  <svg
    viewBox="0 0 430 140"
    preserveAspectRatio="xMidYMax slice"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Dark Sepia Foliage Underlay */}
    <g fill="#5B4433" fillOpacity="0.92">
      <ellipse cx="45" cy="122" rx="68" ry="34" />
      <ellipse cx="145" cy="132" rx="62" ry="26" />
      <ellipse cx="268" cy="132" rx="66" ry="28" />
      <ellipse cx="385" cy="122" rx="72" ry="36" />
      <path d="M0 78 C24 88, 38 112, 42 140 L0 140 Z" />
      <path d="M430 78 C406 88, 392 112, 388 140 L430 140 Z" />
    </g>

    {/* Soft Dusty Mauve Hibiscus/Peonies (Left & Right Clusters) */}
    {[
      { cx: 52, cy: 96, r: 22, c: '#C69FA9', inner: '#7B4E5C' },
      { cx: 368, cy: 102, r: 21, c: '#C69FA9', inner: '#7B4E5C' },
      { cx: 242, cy: 126, r: 16, c: '#BFA0A9', inner: '#6D4754' },
    ].map((f, idx) => (
      <g key={`mauve-${idx}`} transform={`translate(${f.cx}, ${f.cy})`}>
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy={-f.r * 0.48}
            rx={f.r * 0.42}
            ry={f.r * 0.56}
            fill={f.c}
            stroke="#7B5C5A"
            strokeWidth="0.9"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r={f.r * 0.24} fill={f.inner} />
      </g>
    ))}

    {/* Blush Pink & Coral Vintage Garden Roses */}
    {[
      { cx: 98, cy: 126, r: 25, c: '#E5A49B', stroke: '#8E524B' },
      { cx: 298, cy: 128, r: 24, c: '#E4A89F', stroke: '#8E524B' },
      { cx: 156, cy: 112, r: 14, c: '#F1B9A8', stroke: '#965F52' },
      { cx: 318, cy: 96, r: 13, c: '#F1B9A8', stroke: '#965F52' },
      { cx: 382, cy: 76, r: 14, c: '#F0B6A4', stroke: '#965F52' },
      { cx: 14, cy: 78, r: 15, c: '#EAB4A2', stroke: '#8C5B4D' },
    ].map((rose, idx) => (
      <g key={`rose-${idx}`} transform={`translate(${rose.cx}, ${rose.cy})`}>
        <circle cx="0" cy="0" r={rose.r} fill={rose.c} stroke={rose.stroke} strokeWidth="1" />
        <path
          d={`M-${rose.r * 0.55} 0 C-${rose.r * 0.4} -${rose.r * 0.6}, ${rose.r * 0.4} -${rose.r * 0.6}, ${rose.r * 0.55} 0 C${rose.r * 0.35} ${rose.r * 0.55}, -${rose.r * 0.35} ${rose.r * 0.55}, -${rose.r * 0.55} 0`}
          fill="none"
          stroke={rose.stroke}
          strokeWidth="1.1"
        />
        <circle cx="0" cy="0" r={rose.r * 0.24} fill={rose.stroke} fillOpacity="0.65" />
      </g>
    ))}

    {/* Warm Cream & Ivory Garden Roses */}
    {[
      { cx: 24, cy: 124, r: 26 },
      { cx: 184, cy: 128, r: 22 },
      { cx: 268, cy: 108, r: 16 },
      { cx: 404, cy: 124, r: 26 },
      { cx: 406, cy: 64, r: 16 },
    ].map((cRose, idx) => (
      <g key={`cream-${idx}`} transform={`translate(${cRose.cx}, ${cRose.cy})`}>
        <circle cx="0" cy="0" r={cRose.r} fill="#EDE0C9" stroke="#856B4E" strokeWidth="1" />
        <circle cx="0" cy="0" r={cRose.r * 0.62} fill="#F5ECD8" stroke="#9B7F5D" strokeWidth="0.9" />
        <circle cx="0" cy="0" r={cRose.r * 0.28} fill="#D6BA8A" />
      </g>
    ))}
  </svg>
);

/**
 * Warm Burnt-Orange Monarch Butterfly SVG
 */
export const ButterflySVG: React.FC<OrnamentProps> = ({ className = 'w-7 h-5' }) => (
  <svg
    viewBox="0 0 40 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 14 C14 4, 4 2, 2 10 C0 16, 10 20, 18 16 C10 20, 6 26, 13 26 C18 26, 19 20, 20 16 Z"
      fill="#C96B28"
      stroke="#3D1E0B"
      strokeWidth="1.5"
    />
    <path
      d="M20 14 C26 4, 36 2, 38 10 C40 16, 30 20, 22 16 C30 20, 34 26, 27 26 C22 26, 21 20, 20 16 Z"
      fill="#C96B28"
      stroke="#3D1E0B"
      strokeWidth="1.5"
    />
    <line x1="20" y1="8" x2="20" y2="23" stroke="#2D1608" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/**
 * Ornate Javanese Carved Baroque-Ukiran Archway Frame with Deep Sogan Interior (sec_14 & sec_16)
 */
export const CarvedUkiranFrameSVG: React.FC<OrnamentProps> = ({ className = 'w-full h-full' }) => (
  <svg
    viewBox="0 0 420 620"
    preserveAspectRatio="none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Deep Warm Sogan Backdrop inside the Carved Frame for crisp white & gold text */}
    <path
      d="M36 68 C78 48, 152 68, 210 92 C268 68, 342 48, 384 68 L392 220 C376 286, 392 340, 396 420 C388 492, 370 546, 366 592 L54 592 C50 546, 32 492, 24 420 C28 340, 44 286, 28 220 Z"
      fill="#5D4334"
      fillOpacity="0.93"
    />

    {/* Outer Carved Sogan Wood Border Silhouette */}
    <path
      d="M14 58 C24 14, 72 8, 108 32 C136 52, 166 28, 186 12 C200 2, 206 18, 210 34 C214 18, 220 2, 234 12 C254 28, 284 52, 312 32 C348 8, 396 14, 406 58 L402 184 C386 244, 378 300, 404 342 C416 364, 412 406, 394 426 C406 468, 404 528, 386 584 L356 584 C368 532, 372 478, 358 434 C346 396, 366 364, 372 344 C348 310, 352 246, 374 188 L378 88 C346 66, 288 86, 248 110 C226 124, 214 108, 210 94 C206 108, 194 124, 172 110 C132 86, 74 66, 42 88 L46 188 C68 246, 72 310, 48 344 C54 364, 74 396, 62 434 C48 478, 52 532, 64 584 L34 584 C16 528, 14 468, 26 426 C8 406, 4 364, 16 342 C42 300, 34 244, 18 184 Z"
      fill="#7A5F33"
      stroke="#3B2715"
      strokeWidth="2"
    />

    {/* Gold Highlight Carved Curls & Scrollwork */}
    <g stroke="#DEC389" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      {/* Top Twin Crown Volutes */}
      <path d="M206 48 C196 18, 172 12, 162 28 C154 40, 172 46, 176 36" />
      <path d="M214 48 C224 18, 248 12, 258 28 C266 40, 248 46, 244 36" />
      {/* Large Upper Corner Volutes */}
      <path d="M196 76 C168 98, 128 90, 108 62 C94 42, 114 22, 134 32 C148 38, 144 58, 128 54" />
      <path d="M224 76 C252 98, 292 90, 312 62 C326 42, 306 22, 286 32 C272 38, 276 58, 292 54" />
      {/* Top Outer Leaf Plumes */}
      <path d="M78 44 C54 18, 22 22, 20 56 M66 64 C42 52, 20 64, 24 88 M86 78 C58 84, 34 98, 28 118" />
      <path d="M342 44 C366 18, 398 22, 400 56 M354 64 C378 52, 400 64, 396 88 M334 78 C362 84, 386 98, 392 118" />
      {/* Vertical Flowing Side Rails */}
      <path d="M46 112 C28 158, 48 214, 42 262 C38 294, 16 314, 18 342" />
      <path d="M374 112 C392 158, 372 214, 378 262 C382 294, 404 314, 402 342" />
      {/* Mid-Side Clasp Rosettes */}
      <path d="M22 362 C44 344, 72 356, 66 378 C62 392, 40 390, 44 374" />
      <path d="M22 396 C46 414, 72 402, 66 382" />
      <path d="M398 362 C376 344, 348 356, 354 378 C358 392, 380 390, 376 374" />
      <path d="M398 396 C374 414, 348 402, 354 382" />
      {/* Lower Side Sweeping Scrolls */}
      <path d="M46 426 C30 478, 34 532, 54 574" />
      <path d="M374 426 C390 478, 386 532, 366 574" />
    </g>

    {/* Subtle Warm Inner Filigree Rim */}
    <path
      d="M52 94 C94 74, 158 94, 210 112 C262 94, 326 74, 368 94 L372 204 C354 264, 356 322, 378 352 C356 382, 358 432, 372 486 L362 574"
      stroke="#B39456"
      strokeWidth="1.4"
      strokeOpacity="0.8"
    />
    <path
      d="M52 94 L48 204 C66 264, 64 322, 42 352 C64 382, 62 432, 48 486 L58 574"
      stroke="#B39456"
      strokeWidth="1.4"
      strokeOpacity="0.8"
    />
  </svg>
);

/**
 * Delicate horizontal divider matching Divit ivory sections
 */
export const JavaneseDivider: React.FC<{ light?: boolean; className?: string }> = ({
  light = false,
  className = '',
}) => {
  const lineColor = light ? 'bg-[#D7BB83]/45' : 'bg-[#A38C5E]/40';
  const strokeColor = light ? '#D7BB83' : '#A38C5E';
  return (
    <div className={`flex items-center justify-center gap-3 my-4 ${className}`} aria-hidden="true">
      <div className={`h-px w-14 sm:w-20 ${lineColor}`} />
      <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
        <path
          d="M14 2 L17.5 10.5 L26 14 L17.5 17.5 L14 26 L10.5 17.5 L2 14 L10.5 10.5 Z"
          stroke={strokeColor}
          strokeWidth="1.3"
          fill={strokeColor}
          fillOpacity="0.2"
        />
        <circle cx="14" cy="14" r="2.2" fill={strokeColor} />
      </svg>
      <div className={`h-px w-14 sm:w-20 ${lineColor}`} />
    </div>
  );
};
