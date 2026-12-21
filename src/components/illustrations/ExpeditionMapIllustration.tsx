import React from 'react';
import { CATEGORIES } from '../../data/prompts';
import type { CategoryId } from '../../types/prompt';

interface ExpeditionMapProps {
  activeCategory: CategoryId | 'all' | 'saved' | 'custom';
  onSelectCategory: (cat: CategoryId) => void;
}

export const PaperclipSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 36 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M12 24V13C12 7.5 16.5 3 22 3C27.5 3 32 7.5 32 13V49C32 57.3 25.3 64 17 64C8.7 64 2 57.3 2 49V19C2 14.8 5.4 11.4 9.6 11.4C13.8 11.4 17.2 14.8 17.2 19V46C17.2 49.2 19.8 51.8 23 51.8C26.2 51.8 28.8 49.2 28.8 46V16"
      stroke="#555A57"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M12 24V13C12 7.5 16.5 3 22 3C27.5 3 32 7.5 32 13V49C32 57.3 25.3 64 17 64C8.7 64 2 57.3 2 49V19C2 14.8 5.4 11.4 9.6 11.4C13.8 11.4 17.2 14.8 17.2 19V46C17.2 49.2 19.8 51.8 23 51.8C26.2 51.8 28.8 49.2 28.8 46V16"
      stroke="#DCE0DC"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeDasharray="10 6"
      opacity="0.7"
    />
  </svg>
);

export const ExpeditionMapIllustration: React.FC<ExpeditionMapProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <svg
      viewBox="0 0 540 380"
      role="img"
      aria-label="Peta interaktif rute prompt Rimba Prompt"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <defs>
        <radialGradient id="parchmentBase" cx="48%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#F4DFB4" />
          <stop offset="58%" stopColor="#E4BF80" />
          <stop offset="100%" stopColor="#C8934D" />
        </radialGradient>

        <filter id="parchmentGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" />
          <feColorMatrix
            type="matrix"
            values="0.3 0 0 0 0.55
                    0 0.25 0 0 0.42
                    0 0 0.15 0 0.22
                    0 0 0 0.16 0"
          />
        </filter>

        <linearGradient id="riverStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5D776F" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#3B554D" stopOpacity="0.44" />
        </linearGradient>
      </defs>

      {/* Aged Parchment Base */}
      <rect width="540" height="380" fill="url(#parchmentBase)" />
      <rect width="540" height="380" filter="url(#parchmentGrain)" opacity="0.85" />

      {/* Subtle Old Map Border Frame */}
      <rect
        x="14"
        y="14"
        width="512"
        height="352"
        fill="none"
        stroke="#7D5128"
        strokeWidth="1"
        strokeDasharray="4 3"
        opacity="0.45"
      />

      {/* Subtle Latitude / Longitude Cartography Grid */}
      <g stroke="#8A5E31" strokeWidth="0.6" opacity="0.22">
        <line x1="120" y1="14" x2="120" y2="366" />
        <line x1="270" y1="14" x2="270" y2="366" />
        <line x1="420" y1="14" x2="420" y2="366" />
        <line x1="14" y1="125" x2="526" y2="125" />
        <line x1="14" y1="250" x2="526" y2="250" />
      </g>

      {/* Topographic Contour Lines */}
      <g fill="none" stroke="#8F5F30" strokeWidth="1" opacity="0.32">
        <path d="M 35 90 C 90 55, 165 65, 200 105 C 235 145, 175 180, 120 170 C 65 160, 20 125, 35 90 Z" />
        <path d="M 55 98 C 95 72, 152 80, 178 108 C 202 135, 158 158, 118 150 C 78 142, 42 118, 55 98 Z" />
        <path d="M 335 55 C 405 32, 485 52, 505 112 C 520 165, 455 198, 392 184 C 330 170, 298 92, 335 55 Z" />
        <path d="M 365 76 C 415 60, 466 74, 480 112 C 492 146, 444 166, 404 156 C 362 146, 338 98, 365 76 Z" />
        <path d="M 215 245 C 280 218, 368 232, 390 288 C 408 334, 332 355, 265 344 C 202 332, 180 278, 215 245 Z" />
      </g>

      {/* Winding River of Logic */}
      <path
        d="M -10 210 C 65 200, 115 255, 190 240 C 265 225, 290 150, 360 158 C 430 166, 470 220, 550 205"
        fill="none"
        stroke="url(#riverStroke)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M -10 210 C 65 200, 115 255, 190 240 C 265 225, 290 150, 360 158 C 430 166, 470 220, 550 205"
        fill="none"
        stroke="#F6E9C9"
        strokeWidth="1.5"
        strokeDasharray="14 10"
        opacity="0.55"
      />

      {/* Miniature Hand-Drawn Pine Tree Clusters */}
      <g fill="#4E604C" opacity="0.58">
        {[
          [66, 152], [80, 160], [54, 164],
          [245, 74], [259, 82], [234, 86],
          [462, 146], [476, 154], [449, 158],
          [165, 312], [180, 318], [154, 324],
          [432, 305], [447, 312],
        ].map(([cx, cy], idx) => (
          <g key={idx} transform={`translate(${cx}, ${cy})`}>
            <polygon points="0,-13 6,-2 -6,-2" />
            <polygon points="0,-7 8,5 -8,5" />
            <rect x="-1.2" y="5" width="2.4" height="4" fill="#6D4B28" />
          </g>
        ))}
      </g>

      {/* Miniature Mountain Ridge Glyphs */}
      <g fill="none" stroke="#7A4F25" strokeWidth="1.3" opacity="0.52">
        <polyline points="370,108 386,84 401,108" />
        <polyline points="392,108 408,88 424,108" />
        <polyline points="382,108 394,95 405,108" />
      </g>

      {/* Cartographic Compass Rose (Bottom Left) */}
      <g transform="translate(66, 314)" opacity="0.82">
        <circle cx="0" cy="0" r="24" fill="none" stroke="#6E441F" strokeWidth="1.1" />
        <circle cx="0" cy="0" r="19" fill="none" stroke="#6E441F" strokeWidth="0.6" strokeDasharray="2 2" />
        <polygon points="0,-28 5,-5 0,-8 -5,-5" fill="#9E4B23" />
        <polygon points="0,28 5,5 0,8 -5,5" fill="#465950" />
        <polygon points="28,0 5,5 8,0 5,-5" fill="#6E441F" />
        <polygon points="-28,0 -5,5 -8,0 -5,-5" fill="#6E441F" />
        <circle cx="0" cy="0" r="3" fill="#F4DFB4" stroke="#6E441F" strokeWidth="1.2" />
        <text
          x="0"
          y="-31"
          textAnchor="middle"
          fill="#6E441F"
          fontSize="9"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          U
        </text>
      </g>

      {/* Expedition Route Connecting All 8 Categories */}
      <path
        d="M 92 96 C 142 84, 182 84, 226 88 C 280 92, 324 84, 374 92 C 424 102, 464 134, 452 174 C 440 212, 374 186, 312 182 C 254 178, 205 186, 158 188 C 118 192, 134 256, 224 274 C 288 286, 342 284, 392 282"
        fill="none"
        stroke="#B65D2D"
        strokeWidth="3"
        strokeDasharray="7 5"
        strokeLinecap="round"
      />

      {/* Map Distance / Title Engraving */}
      <text
        x="270"
        y="46"
        textAnchor="middle"
        fill="#4E3317"
        fontSize="16"
        fontStyle="italic"
        fontWeight="600"
        fontFamily="Cormorant Garamond, Georgia, serif"
        letterSpacing="0.04em"
      >
        Peta Ekspedisi · 8 Pos Prompt
      </text>

      {/* Interactive Category Waypoints */}
      {CATEGORIES.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <g
            key={cat.id}
            transform={`translate(${cat.mapCoords.x}, ${cat.mapCoords.y})`}
            onClick={() => onSelectCategory(cat.id)}
            style={{ cursor: 'pointer' }}
            role="button"
            tabIndex={0}
            aria-label={`Pilih kategori ${cat.label}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectCategory(cat.id);
              }
            }}
          >
            {isActive && (
              <circle cx="0" cy="0" r="18" fill="#B66436" opacity="0.28">
                <animate attributeName="r" values="12;20;12" dur="2.2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.38;0.1;0.38" dur="2.2s" repeatCount="indefinite" />
              </circle>
            )}
            <circle
              cx="0"
              cy="0"
              r={isActive ? 10 : 8}
              fill={isActive ? '#1D312C' : '#B65D2D'}
              stroke="#FAF3E2"
              strokeWidth="2.2"
            />
            <circle cx="0" cy="0" r="2.8" fill="#FAF3E2" />

            {/* Cartographic Pill Label */}
            <g transform="translate(0, 21)">
              <rect
                x="-52"
                y="-9.5"
                width="104"
                height="19"
                rx="9.5"
                fill={isActive ? '#1D312C' : 'rgba(250, 244, 232, 0.94)'}
                stroke={isActive ? '#1D312C' : '#8A5D2E'}
                strokeWidth="0.9"
              />
              <text
                x="0"
                y="3.3"
                textAnchor="middle"
                fill={isActive ? '#FAF6EE' : '#2C2218'}
                fontSize="9"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {cat.shortLabel}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
};
