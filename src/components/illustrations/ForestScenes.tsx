import React from 'react';

/* ==========================================================================
   1. Forest Pavilion Backdrop (Right side of Section 2 behind the clipped map)
   ========================================================================== */
export const ForestPavilionScene: React.FC = () => (
  <svg
    viewBox="0 0 640 780"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="pavBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3B4D46" />
        <stop offset="55%" stopColor="#263630" />
        <stop offset="100%" stopColor="#16231F" />
      </linearGradient>
      <linearGradient id="winGlow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#63786E" stopOpacity="0.65" />
        <stop offset="55%" stopColor="#D7B27B" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#2B3D36" stopOpacity="0.85" />
      </linearGradient>
      <linearGradient id="woodBench" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#7C5336" />
        <stop offset="50%" stopColor="#9B6C49" />
        <stop offset="100%" stopColor="#5D3D27" />
      </linearGradient>
    </defs>

    {/* Architectural Timber & Sage Facade */}
    <rect width="640" height="780" fill="url(#pavBg)" />

    {/* Subtle facade panel seams */}
    <g stroke="#1E2C27" strokeWidth="1.5" opacity="0.5">
      <line x1="0" y1="220" x2="640" y2="220" />
      <line x1="0" y1="440" x2="640" y2="440" />
      <line x1="210" y1="0" x2="210" y2="780" />
      <line x1="430" y1="0" x2="430" y2="780" />
    </g>

    {/* Upper Woodland Study Windows */}
    {[35, 195, 355, 505].map((x, idx) => (
      <g key={idx} transform={`translate(${x}, 28)`}>
        <rect x="0" y="0" width="115" height="165" fill="#182420" rx="2" />
        <rect x="6" y="6" width="103" height="153" fill="url(#winGlow)" />
        {/* Window muntins */}
        <line x1="57" y1="6" x2="57" y2="159" stroke="#182420" strokeWidth="4" />
        <line x1="6" y1="84" x2="109" y2="84" stroke="#182420" strokeWidth="4" />
      </g>
    ))}

    {/* Stone Walkway Ground */}
    <polygon points="0,565 640,515 640,780 0,780" fill="#2A3430" />
    <polygon points="0,630 640,565 640,780 0,780" fill="#202825" />

    {/* Architectural Cedar Bench */}
    <g transform="translate(20, 560)">
      <polygon points="0,12 310,-12 350,8 40,34" fill="url(#woodBench)" />
      <polygon points="40,34 350,8 350,24 40,52" fill="#4E3422" />
      <rect x="65" y="45" width="18" height="72" fill="#151D1A" />
      <rect x="290" y="20" width="18" height="78" fill="#151D1A" />
    </g>

    {/* Dark Slate Planter Boxes with Conifers & Grasses */}
    <g transform="translate(360, 535)">
      <polygon points="0,40 165,20 260,55 95,82" fill="#2B3732" />
      <polygon points="0,40 95,82 95,180 0,132" fill="#19231F" />
      <polygon points="95,82 260,55 260,152 95,180" fill="#121A17" />
      {/* Conifer shrubs */}
      <g fill="#233A2E">
        <path d="M 75 55 Q 60 -20 95 -60 Q 130 -15 118 55 Z" />
        <path d="M 135 50 Q 132 -12 165 -38 Q 192 -5 182 48 Z" fill="#1B3025" />
        <path d="M 35 45 Q 25 0 48 -28 Q 72 2 62 48 Z" fill="#2C4537" />
      </g>
    </g>

    {/* Soft Morning Haze Overlay */}
    <rect width="640" height="780" fill="rgba(18, 30, 26, 0.24)" />
  </svg>
);

/* ==========================================================================
   2. Sunlit Woodland Cabin by Misty Pond (Right side of Section 4)
   ========================================================================== */
export const WoodlandCabinScene: React.FC = () => (
  <svg
    viewBox="0 0 640 820"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="cabinSky" x1="0" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stopColor="#9DA195" />
        <stop offset="32%" stopColor="#5D6B62" />
        <stop offset="68%" stopColor="#26352F" />
        <stop offset="100%" stopColor="#131E1A" />
      </linearGradient>

      <linearGradient id="cabinRays" x1="0" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stopColor="#FFF2D6" stopOpacity="0.46" />
        <stop offset="52%" stopColor="#EBC996" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#EBC996" stopOpacity="0" />
      </linearGradient>

      <linearGradient id="pondDark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#293630" />
        <stop offset="55%" stopColor="#16221E" />
        <stop offset="100%" stopColor="#0D1613" />
      </linearGradient>

      <radialGradient id="cabinWindowLight" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#FFE1A3" stopOpacity="1" />
        <stop offset="48%" stopColor="#D67E3F" stopOpacity="0.52" />
        <stop offset="100%" stopColor="#D67E3F" stopOpacity="0" />
      </radialGradient>

      <filter id="cabinRayBlur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="16" />
      </filter>
    </defs>

    <rect width="640" height="820" fill="url(#cabinSky)" />

    {/* Tall Backlit Pine Silhouettes */}
    <g fill="#23332C" opacity="0.72">
      <polygon points="75,50 135,510 15,510" />
      <polygon points="180,25 255,510 105,510" />
      <polygon points="315,70 385,510 245,510" />
      <polygon points="445,40 520,510 370,510" />
      <polygon points="565,60 645,510 485,510" />
    </g>

    {/* Deeper Layered Spruce Branches */}
    <g fill="#192722">
      {[40, 140, 260, 495, 595].map((cx, i) => (
        <g key={i} transform={`translate(${cx}, ${130 + (i % 2) * 45})`}>
          <polygon points="0,0 44,95 -44,95" />
          <polygon points="0,65 56,175 -56,175" />
          <polygon points="0,145 68,275 -68,275" />
          <polygon points="0,235 80,385 -80,385" />
        </g>
      ))}
    </g>

    {/* Forest Mist Over Shoreline */}
    <ellipse cx="320" cy="495" rx="340" ry="48" fill="#DED4BF" opacity="0.22" filter="url(#cabinRayBlur)" />

    {/* Calm Woodland Pond */}
    <rect x="0" y="510" width="640" height="310" fill="url(#pondDark)" />

    {/* Mossy Shore Mound */}
    <path d="M 140 512 Q 335 478 525 516 L 640 522 L 640 545 L 110 540 Z" fill="#1B2822" />

    {/* Rustic Dark-Timber Explorer's Cabin */}
    <g transform="translate(228, 392)">
      {/* Cabin Shadow Base */}
      <rect x="18" y="52" width="142" height="72" fill="#231D18" />
      {/* Side wall slightly lit by dawn */}
      <rect x="18" y="52" width="64" height="72" fill="#372B21" />
      {/* Roof */}
      <polygon points="0,58 92,4 176,58" fill="#1C1916" />
      <polygon points="92,4 176,58 188,54 98,-2" fill="#46382B" opacity="0.7" />
      {/* Chimney */}
      <rect x="128" y="10" width="14" height="34" fill="#1D1916" />
      {/* Porch beams */}
      <rect x="26" y="56" width="5" height="68" fill="#1A1512" />
      <rect x="74" y="56" width="5" height="68" fill="#1A1512" />
      {/* Glowing Cabin Window */}
      <circle cx="116" cy="86" r="46" fill="url(#cabinWindowLight)" />
      <rect x="98" y="72" width="36" height="28" fill="#F8C87A" rx="1" />
      <line x1="116" y1="72" x2="116" y2="100" stroke="#362417" strokeWidth="2.5" />
      <line x1="98" y1="86" x2="134" y2="86" stroke="#362417" strokeWidth="2.5" />
      {/* Cabin Door */}
      <rect x="42" y="76" width="22" height="48" fill="#221912" />
      <rect x="47" y="82" width="12" height="14" fill="#D4954E" opacity="0.7" />
    </g>

    {/* Warm Lantern Water Reflection */}
    <g opacity="0.45" filter="url(#cabinRayBlur)">
      <ellipse cx="344" cy="595" rx="22" ry="62" fill="#E4964E" />
      <ellipse cx="282" cy="585" rx="10" ry="34" fill="#C97F40" opacity="0.55" />
    </g>

    {/* Water Shimmer Lines */}
    <g stroke="#E9D6B5" strokeWidth="1" opacity="0.25">
      <line x1="295" y1="560" x2="395" y2="560" />
      <line x1="315" y1="590" x2="375" y2="590" />
      <line x1="280" y1="628" x2="405" y2="628" />
      <line x1="322" y1="665" x2="365" y2="665" />
    </g>

    {/* Dramatic Diagonal Golden Dawn Sunbeams */}
    <g filter="url(#cabinRayBlur)">
      <polygon points="-40,-20 120,-20 560,640 360,640" fill="url(#cabinRays)" />
      <polygon points="90,-20 205,-20 650,560 510,560" fill="url(#cabinRays)" opacity="0.7" />
      <polygon points="-80,80 35,80 390,670 250,670" fill="url(#cabinRays)" opacity="0.55" />
    </g>
  </svg>
);

/* ==========================================================================
   3. Mentorship Along Sunlit Pine Path (Left Card of Section 4)
   ========================================================================== */
export const MentorshipIllustration: React.FC = () => (
  <svg
    viewBox="0 0 520 390"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="mentSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#DCE2DC" />
        <stop offset="55%" stopColor="#EFE8DA" />
        <stop offset="100%" stopColor="#C8C4B5" />
      </linearGradient>
      <linearGradient id="mentPath" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#CFC6B7" />
        <stop offset="100%" stopColor="#A9A091" />
      </linearGradient>
    </defs>

    {/* Soft Daylight Background */}
    <rect width="520" height="390" fill="url(#mentSky)" />

    {/* Softly Blurred Background Forest Pavilion */}
    <g opacity="0.55">
      <rect x="265" y="42" width="235" height="190" fill="#D5CEC0" />
      {[285, 340, 395, 450].map((wx, i) => (
        <g key={i}>
          <rect x={wx} y="68" width="38" height="44" fill="#6F8079" rx="2" />
          <rect x={wx} y="132" width="38" height="44" fill="#6F8079" rx="2" />
        </g>
      ))}
    </g>

    {/* Lush Pine Trees & Woodland Meadow */}
    <g fill="#3E5649" opacity="0.78">
      <circle cx="65" cy="105" r="78" />
      <circle cx="150" cy="90" r="64" fill="#4F685A" />
      <circle cx="220" cy="128" r="56" fill="#354B3F" />
    </g>
    <rect x="0" y="218" width="520" height="72" fill="#6B7E68" opacity="0.45" />

    {/* Forest Walkway */}
    <polygon points="0,275 520,248 520,390 0,390" fill="url(#mentPath)" />

    {/* Wooden Park Bench */}
    <g transform="translate(88, 224)">
      <rect x="0" y="22" width="318" height="15" rx="3" fill="#8D6142" />
      <rect x="0" y="42" width="318" height="15" rx="3" fill="#7B5337" />
      <rect x="-8" y="68" width="334" height="18" rx="3" fill="#9A6C4A" />
      <rect x="18" y="86" width="12" height="58" fill="#2A3430" />
      <rect x="288" y="86" width="12" height="58" fill="#2A3430" />
    </g>

    {/* Mentor Figure (Left, Warm Sage Coat) */}
    <g transform="translate(154, 152)">
      {/* Torso */}
      <path d="M 18 68 C 12 44, 58 40, 68 68 L 76 138 L 10 138 Z" fill="#465D53" />
      {/* Warm cream scarf */}
      <path d="M 28 54 Q 44 68 58 54 L 54 78 Q 42 84 30 76 Z" fill="#EFE4D1" />
      {/* Head */}
      <circle cx="43" cy="30" r="19" fill="#DDB89A" />
      <path d="M 24 27 C 24 10, 62 10, 62 26 C 56 17, 30 18, 24 27 Z" fill="#4E4A45" />
      {/* Legs */}
      <path d="M 18 134 L 46 134 L 56 205 L 34 205 Z" fill="#2B3935" />
      <path d="M 46 134 L 74 134 L 84 205 L 62 205 Z" fill="#222E2B" />
      {/* Arm pointing gently at journal */}
      <path d="M 54 78 L 96 98 L 92 110 L 48 94 Z" fill="#465D53" />
    </g>

    {/* Learner Figure (Right, Warm Terracotta Knit) */}
    <g transform="translate(262, 160)">
      {/* Torso */}
      <path d="M 18 64 C 24 40, 68 42, 74 68 L 80 132 L 10 132 Z" fill="#B86B3E" />
      {/* Head */}
      <circle cx="46" cy="28" r="18" fill="#E3C1A4" />
      <path d="M 28 24 C 30 8, 66 10, 64 29 C 56 18, 36 18, 28 24 Z" fill="#2A2420" />
      {/* Legs */}
      <path d="M 16 128 L 44 128 L 36 196 L 14 196 Z" fill="#3B4542" />
      <path d="M 44 128 L 72 128 L 66 196 L 44 196 Z" fill="#2E3633" />
      {/* Arm holding open field notebook */}
      <path d="M 22 76 L -12 96 L -6 108 L 28 90 Z" fill="#A55C32" />
    </g>

    {/* Shared Open Leather Field Journal & Subtle Compass Spark */}
    <g transform="translate(226, 244)">
      <path d="M 0 12 L 26 4 L 52 12 L 52 34 L 26 26 L 0 34 Z" fill="#FAF4E6" stroke="#6E4927" strokeWidth="1.5" />
      <line x1="26" y1="4" x2="26" y2="26" stroke="#9C7A54" strokeWidth="1" />
      <line x1="6" y1="16" x2="21" y2="12" stroke="#B66436" strokeWidth="1.5" />
      <line x1="31" y1="12" x2="46" y2="16" stroke="#485B53" strokeWidth="1.5" />
      <line x1="6" y1="22" x2="20" y2="19" stroke="#9E9382" strokeWidth="1.2" />
      <line x1="32" y1="19" x2="45" y2="22" stroke="#9E9382" strokeWidth="1.2" />
    </g>

    {/* Dappled Golden Sunbeam */}
    <polygon points="0,0 240,0 410,390 130,390" fill="#FFF4D8" opacity="0.16" />
  </svg>
);

/* ==========================================================================
   4. Explorer's Field Desk & Brass Compass (Tilted Torn-Paper Card Section 4)
   ========================================================================== */
export const FieldDeskIllustration: React.FC = () => (
  <svg
    viewBox="0 0 520 390"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="deskWall" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#EFE9DC" />
        <stop offset="100%" stopColor="#DDD5C5" />
      </linearGradient>
      <linearGradient id="deskWood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#B98E62" />
        <stop offset="100%" stopColor="#8E643E" />
      </linearGradient>
      <linearGradient id="outsidePines" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#C8D3CB" />
        <stop offset="100%" stopColor="#586F65" />
      </linearGradient>
    </defs>

    {/* Clean Cream Room Wall */}
    <rect width="520" height="390" fill="url(#deskWall)" />

    {/* Tall Sunlit Window Overlooking Misty Pines */}
    <g transform="translate(275, 22)">
      <rect x="0" y="0" width="215" height="225" fill="#F8F5EE" stroke="#BEB4A1" strokeWidth="6" />
      <rect x="8" y="8" width="199" height="209" fill="url(#outsidePines)" />
      {/* Pine silhouettes through window */}
      <polygon points="56,75 94,217 18,217" fill="#324B42" opacity="0.72" />
      <polygon points="122,52 168,217 76,217" fill="#243931" opacity="0.82" />
      <polygon points="182,88 214,217 148,217" fill="#3C564C" opacity="0.68" />
      {/* Window panes */}
      <line x1="107" y1="0" x2="107" y2="225" stroke="#EFEAE0" strokeWidth="6" />
      <line x1="0" y1="112" x2="215" y2="112" stroke="#EFEAE0" strokeWidth="6" />
    </g>

    {/* Warm Oak Study Desk */}
    <polygon points="0,248 520,238 520,390 0,390" fill="url(#deskWood)" />
    <rect x="0" y="246" width="520" height="5" fill="#C9A276" opacity="0.65" />

    {/* Sleek Minimalist Laptop (Right) */}
    <g transform="translate(310, 178)">
      <polygon points="24,0 164,0 176,84 12,84" fill="#23312C" rx="4" />
      <polygon points="30,8 158,8 168,78 20,78" fill="#182520" />
      {/* Soft prompt blocks glow on screen */}
      <rect x="40" y="22" width="66" height="5" rx="2" fill="#C67847" opacity="0.9" />
      <rect x="40" y="34" width="98" height="4" rx="2" fill="#89A197" opacity="0.6" />
      <rect x="40" y="44" width="84" height="4" rx="2" fill="#89A197" opacity="0.45" />
      <rect x="40" y="56" width="52" height="9" rx="3" fill="#C67847" opacity="0.45" />
      {/* Laptop base */}
      <polygon points="8,84 180,84 198,104 -10,104" fill="#46524E" />
      <polygon points="-10,104 198,104 194,110 -6,110" fill="#27312E" />
    </g>

    {/* Open Structured Field Journal (Left-Center) */}
    <g transform="translate(48, 258) rotate(-4)">
      <rect x="0" y="0" width="208" height="106" rx="4" fill="#5D422C" />
      <rect x="6" y="4" width="96" height="96" fill="#FAF6EC" />
      <rect x="104" y="4" width="98" height="96" fill="#F4EDE0" />
      <line x1="103" y1="4" x2="103" y2="100" stroke="#CBBCA5" strokeWidth="2" />
      {/* Journal schematic lines */}
      <rect x="18" y="18" width="52" height="4" rx="2" fill="#B66436" />
      <rect x="18" y="30" width="72" height="3" rx="1.5" fill="#9E9484" />
      <rect x="18" y="40" width="64" height="3" rx="1.5" fill="#9E9484" />
      <rect x="18" y="50" width="70" height="3" rx="1.5" fill="#9E9484" />
      <rect x="18" y="66" width="44" height="20" rx="2" fill="#EAE0CE" stroke="#C8B9A1" strokeWidth="1" />
      {/* Right page compass diagram */}
      <circle cx="152" cy="48" r="24" fill="none" stroke="#4D625A" strokeWidth="1.2" strokeDasharray="3 2" />
      <polygon points="152,29 156,48 152,67 148,48" fill="#B66436" />
      <rect x="118" y="82" width="68" height="3" rx="1.5" fill="#9E9484" />
    </g>

    {/* Brass Pocket Compass on Desk */}
    <g transform="translate(278, 326)">
      <circle cx="0" cy="0" r="24" fill="#C99449" stroke="#8C5F24" strokeWidth="2.5" />
      <circle cx="0" cy="0" r="18" fill="#FAF4E6" />
      <polygon points="0,-14 4,0 0,3 -4,0" fill="#B65D2D" />
      <polygon points="0,14 4,0 0,-3 -4,0" fill="#1D312C" />
      <circle cx="0" cy="0" r="2.2" fill="#C99449" />
    </g>

    {/* Ceramic Cup of Warm Tea */}
    <g transform="translate(88, 206)">
      <path d="M 38 14 C 50 14, 50 32, 38 32" fill="none" stroke="#E8DFCF" strokeWidth="4" />
      <rect x="4" y="6" width="36" height="36" rx="6" fill="#F4EDE0" stroke="#CFC4B2" strokeWidth="1.5" />
      <ellipse cx="22" cy="8" rx="16" ry="4" fill="#A56A3F" />
      {/* Gentle steam */}
      <path d="M 16 -4 Q 12 -14 18 -24" fill="none" stroke="#FAF6EE" strokeWidth="2" opacity="0.65" strokeLinecap="round" />
      <path d="M 27 -6 Q 32 -16 26 -28" fill="none" stroke="#FAF6EE" strokeWidth="2" opacity="0.55" strokeLinecap="round" />
    </g>

    {/* Matte Fountain Pen */}
    <g transform="translate(224, 344) rotate(-22)">
      <rect x="0" y="-3" width="84" height="6" rx="3" fill="#1D312C" />
      <polygon points="84,-3 98,0 84,3" fill="#C99449" />
      <rect x="16" y="-3.5" width="4" height="7" fill="#C99449" />
    </g>

    {/* Soft Diagonal Morning Light Beam */}
    <polygon points="275,22 490,22 320,390 70,390" fill="#FFF7E4" opacity="0.16" />
  </svg>
);
