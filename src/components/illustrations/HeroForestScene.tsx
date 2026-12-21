import React from 'react';

interface TreeDef {
  x: number;
  baseY: number;
  h: number;
  w: number;
  tiers: number;
}

function buildPinePath(x: number, baseY: number, h: number, w: number, tiers: number): string {
  const topY = baseY - h;
  const parts: string[] = [`M ${x.toFixed(1)} ${topY.toFixed(1)}`];

  // Right silhouette edge going down in natural asymmetric boughs
  for (let i = 1; i <= tiers; i++) {
    const t = i / tiers;
    const tierBottomY = topY + h * t;
    const spread = w * (0.28 + 0.72 * Math.pow(t, 0.92));
    const sway = ((Math.sin(x * 0.13 + i * 2.1) * 0.14) + 1) * spread;
    const tuck = sway * (i === tiers ? 0.2 : 0.48);
    const tuckY = tierBottomY - h / (tiers * 3.1);
    parts.push(`L ${(x + sway).toFixed(1)} ${tierBottomY.toFixed(1)}`);
    if (i < tiers) {
      parts.push(`L ${(x + tuck).toFixed(1)} ${tuckY.toFixed(1)}`);
    }
  }

  parts.push(`L ${(x + w * 0.11).toFixed(1)} ${(baseY + 24).toFixed(1)}`);
  parts.push(`L ${(x - w * 0.11).toFixed(1)} ${(baseY + 24).toFixed(1)}`);

  // Left silhouette edge going up
  for (let i = tiers; i >= 1; i--) {
    const t = i / tiers;
    const tierBottomY = topY + h * t;
    const spread = w * (0.28 + 0.72 * Math.pow(t, 0.92));
    const sway = ((Math.cos(x * 0.17 + i * 1.9) * 0.14) + 1) * spread;
    const tuck = sway * 0.48;
    const tuckY = tierBottomY - h / (tiers * 3.1);
    if (i < tiers) {
      parts.push(`L ${(x - tuck).toFixed(1)} ${tuckY.toFixed(1)}`);
    }
    parts.push(`L ${(x - sway).toFixed(1)} ${tierBottomY.toFixed(1)}`);
  }

  parts.push('Z');
  return parts.join(' ');
}

const FAR_TREES: TreeDef[] = [
  { x: 40, baseY: 575, h: 170, w: 32, tiers: 6 },
  { x: 110, baseY: 572, h: 210, w: 36, tiers: 7 },
  { x: 185, baseY: 568, h: 185, w: 34, tiers: 6 },
  { x: 255, baseY: 565, h: 230, w: 38, tiers: 7 },
  { x: 335, baseY: 562, h: 195, w: 35, tiers: 6 },
  { x: 420, baseY: 560, h: 245, w: 40, tiers: 7 },
  { x: 515, baseY: 562, h: 190, w: 32, tiers: 6 },
  { x: 605, baseY: 564, h: 220, w: 36, tiers: 7 },
  { x: 695, baseY: 566, h: 165, w: 30, tiers: 6 },
  { x: 895, baseY: 566, h: 175, w: 31, tiers: 6 },
  { x: 985, baseY: 564, h: 235, w: 38, tiers: 7 },
  { x: 1075, baseY: 562, h: 200, w: 35, tiers: 6 },
  { x: 1165, baseY: 562, h: 250, w: 41, tiers: 7 },
  { x: 1255, baseY: 565, h: 190, w: 34, tiers: 6 },
  { x: 1345, baseY: 568, h: 240, w: 39, tiers: 7 },
  { x: 1435, baseY: 572, h: 205, w: 36, tiers: 6 },
  { x: 1525, baseY: 575, h: 230, w: 40, tiers: 7 },
];

const MID_TREES: TreeDef[] = [
  { x: -10, baseY: 605, h: 360, w: 66, tiers: 8 },
  { x: 78, baseY: 600, h: 420, w: 72, tiers: 9 },
  { x: 175, baseY: 598, h: 350, w: 62, tiers: 8 },
  { x: 280, baseY: 594, h: 405, w: 68, tiers: 9 },
  { x: 385, baseY: 590, h: 310, w: 56, tiers: 7 },
  { x: 478, baseY: 590, h: 375, w: 62, tiers: 8 },
  { x: 582, baseY: 590, h: 280, w: 50, tiers: 7 },
  { x: 1030, baseY: 592, h: 305, w: 54, tiers: 7 },
  { x: 1130, baseY: 594, h: 390, w: 66, tiers: 8 },
  { x: 1235, baseY: 596, h: 335, w: 58, tiers: 8 },
  { x: 1335, baseY: 598, h: 430, w: 72, tiers: 9 },
  { x: 1445, baseY: 602, h: 375, w: 66, tiers: 8 },
  { x: 1555, baseY: 606, h: 445, w: 76, tiers: 9 },
];

const NEAR_TREES: TreeDef[] = [
  { x: 25, baseY: 650, h: 520, w: 94, tiers: 9 },
  { x: 148, baseY: 645, h: 460, w: 84, tiers: 9 },
  { x: 268, baseY: 632, h: 355, w: 68, tiers: 8 },
  { x: 1315, baseY: 635, h: 375, w: 72, tiers: 8 },
  { x: 1435, baseY: 646, h: 485, w: 88, tiers: 9 },
  { x: 1565, baseY: 655, h: 545, w: 98, tiers: 9 },
];

export const HeroForestScene: React.FC = () => {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5D726A" />
          <stop offset="28%" stopColor="#94A196" />
          <stop offset="56%" stopColor="#D8D4C5" />
          <stop offset="72%" stopColor="#ECE3CE" />
          <stop offset="100%" stopColor="#1B302B" />
        </linearGradient>

        <radialGradient id="sunGlow" cx="53%" cy="24%" r="48%">
          <stop offset="0%" stopColor="#FFF7E2" stopOpacity="0.95" />
          <stop offset="26%" stopColor="#F0E2C2" stopOpacity="0.65" />
          <stop offset="60%" stopColor="#B8C2B5" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#263B35" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="sunRayGrad" x1="0.45" y1="0" x2="0.55" y2="1">
          <stop offset="0%" stopColor="#FFF8E6" stopOpacity="0.38" />
          <stop offset="48%" stopColor="#F5E5C3" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F5E5C3" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="lakeWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#50625B" />
          <stop offset="22%" stopColor="#354A44" />
          <stop offset="58%" stopColor="#1F332E" />
          <stop offset="100%" stopColor="#13221E" />
        </linearGradient>

        <radialGradient id="lakeSunShimmer" cx="51%" cy="67%" r="36%">
          <stop offset="0%" stopColor="#F4E4C3" stopOpacity="0.45" />
          <stop offset="45%" stopColor="#9CA89C" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#192B26" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="mistBand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EDE6D6" stopOpacity="0" />
          <stop offset="45%" stopColor="#EFE8D9" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#C9CEC5" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFCA7A" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#D78042" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#D78042" stopOpacity="0" />
        </radialGradient>

        <filter id="softBlur" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="14" />
        </filter>

        <filter id="rayBlur" x="-20%" y="-10%" width="140%" height="130%">
          <feGaussianBlur stdDeviation="20" />
        </filter>

        <filter id="waterReflectBlur" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>

        <filter id="filmGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.065" />
          </feComponentTransfer>
        </filter>
      </defs>

      {/* Atmospheric Sky */}
      <rect width="1600" height="630" fill="url(#heroSky)" />
      <rect width="1600" height="680" fill="url(#sunGlow)" />

      {/* Distant Misty Ridge */}
      <path
        d="M 0 530 Q 220 430 430 475 T 840 468 T 1240 442 T 1600 495 L 1600 620 L 0 620 Z"
        fill="#5D7068"
        opacity="0.46"
        filter="url(#softBlur)"
      />
      <path
        d="M 0 560 Q 300 485 590 520 T 1120 495 T 1600 540 L 1600 620 L 0 620 Z"
        fill="#445A52"
        opacity="0.52"
      />

      {/* Far Pine Layer */}
      <g fill="#425850" opacity="0.62">
        {FAR_TREES.map((t, idx) => (
          <path key={`far-${idx}`} d={buildPinePath(t.x, t.baseY, t.h, t.w, t.tiers)} />
        ))}
      </g>

      {/* Low Valley Mist Layer 1 */}
      <rect x="0" y="455" width="1600" height="170" fill="url(#mistBand)" filter="url(#softBlur)" />

      {/* Midground Tall Conifer Layer */}
      <g fill="#293F39" opacity="0.86">
        {MID_TREES.map((t, idx) => (
          <path key={`mid-${idx}`} d={buildPinePath(t.x, t.baseY, t.h, t.w, t.tiers)} />
        ))}
      </g>

      {/* Volumetric Sunbeams Piercing the Forest Gap */}
      <g filter="url(#rayBlur)" opacity="0.92">
        <polygon points="735,-40 895,-40 1160,645 925,645" fill="url(#sunRayGrad)" />
        <polygon points="690,-40 815,-40 760,650 565,650" fill="url(#sunRayGrad)" />
        <polygon points="790,-40 875,-40 960,640 810,640" fill="url(#sunRayGrad)" />
        <polygon points="640,-40 715,-40 490,635 375,635" fill="url(#sunRayGrad)" opacity="0.6" />
      </g>

      {/* Low Lake Mist */}
      <ellipse cx="810" cy="592" rx="680" ry="52" fill="#EDE4D2" opacity="0.34" filter="url(#softBlur)" />

      {/* Calm Mirror Woodland Lake */}
      <rect x="0" y="592" width="1600" height="308" fill="url(#lakeWater)" />
      <rect x="0" y="592" width="1600" height="308" fill="url(#lakeSunShimmer)" />

      {/* Inverted Pine Reflections on Water */}
      <g
        transform="translate(0, 1185) scale(1, -0.45)"
        fill="#162823"
        opacity="0.46"
        filter="url(#waterReflectBlur)"
      >
        {MID_TREES.map((t, idx) => (
          <path key={`ref-${idx}`} d={buildPinePath(t.x, t.baseY, t.h, t.w, t.tiers)} />
        ))}
      </g>

      {/* Soft Horizontal Water Ripples */}
      <g stroke="#E6DAC2" strokeLinecap="round" opacity="0.22">
        <line x1="650" y1="628" x2="960" y2="628" strokeWidth="1.4" />
        <line x1="710" y1="652" x2="890" y2="652" strokeWidth="1.2" />
        <line x1="590" y1="684" x2="995" y2="684" strokeWidth="1" />
        <line x1="680" y1="716" x2="915" y2="716" strokeWidth="1.2" />
        <line x1="540" y1="752" x2="1040" y2="752" strokeWidth="0.9" opacity="0.7" />
        <line x1="690" y1="794" x2="885" y2="794" strokeWidth="0.8" opacity="0.55" />
      </g>

      {/* Subtle Explorer's Wooden Pier & Warm Lantern Glow on Far Shore */}
      <g opacity="0.88">
        <rect x="1155" y="608" width="96" height="5" fill="#182722" />
        <rect x="1164" y="612" width="4" height="20" fill="#13201C" />
        <rect x="1198" y="612" width="4" height="22" fill="#13201C" />
        <rect x="1238" y="612" width="4" height="24" fill="#13201C" />
        {/* Tiny lantern post */}
        <rect x="1244" y="582" width="3" height="28" fill="#192924" />
        <circle cx="1245" cy="582" r="24" fill="url(#lanternGlow)" />
        <circle cx="1245" cy="582" r="3" fill="#FFF2D2" />
        {/* Lantern water reflection */}
        <ellipse cx="1245" cy="642" rx="14" ry="4" fill="#DF8E4F" opacity="0.34" filter="url(#waterReflectBlur)" />
      </g>

      {/* Foreground Dark Framing Pines */}
      <g fill="#162723">
        {NEAR_TREES.map((t, idx) => (
          <path key={`near-${idx}`} d={buildPinePath(t.x, t.baseY, t.h, t.w, t.tiers)} />
        ))}
      </g>

      {/* Subtle Mossy Foreground Shore Corners */}
      <path d="M 0 605 Q 190 595 360 638 L 0 680 Z" fill="#14231F" opacity="0.92" />
      <path d="M 1600 605 Q 1400 595 1235 636 L 1600 676 Z" fill="#14231F" opacity="0.92" />

      {/* Subtle Editorial Film Grain Overlay */}
      <rect width="1600" height="900" filter="url(#filmGrain)" opacity="0.7" />
    </svg>
  );
};
