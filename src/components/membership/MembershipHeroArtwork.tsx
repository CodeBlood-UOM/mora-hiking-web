
"use client";

import { useId } from "react";

export default function MembershipHeroArtwork() {
  const id = useId();

  const skyId = `${id}-sky`;
  const mountainId = `${id}-mountain`;
  const fogId = `${id}-fog`;
  const pineId = `${id}-pine`;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full overflow-hidden opacity-60 md:w-[72%]"
      >
        <svg
          viewBox="0 0 1000 440"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          focusable="false"
        >
          <defs>
            <radialGradient
              id={skyId}
              cx="68%"
              cy="35%"
              r="75%"
            >
              <stop stopColor="#8DB4A5" />
              <stop offset=".45" stopColor="#0C4F40" />
              <stop offset="1" stopColor="#031511" />
            </radialGradient>

            <linearGradient
              id={mountainId}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop stopColor="#A9BDB4" />
              <stop offset="1" stopColor="#0C4F40" />
            </linearGradient>

            <linearGradient
              id={fogId}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                stopColor="#F2F7F4"
                stopOpacity="0"
              />
              <stop
                offset="1"
                stopColor="#F2F7F4"
                stopOpacity=".3"
              />
            </linearGradient>

            <path
              id={pineId}
              d="M0 -100 L-10 -75 L-5 -76 L-18 -48 L-10 -51 L-27 -15 L-8 -21 L-5 0 L5 0 L8 -21 L27 -15 L10 -51 L18 -48 L5 -76 L10 -75 Z"
            />
          </defs>

          {/* Forest night sky */}
          <rect
            width="1000"
            height="440"
            fill={`url(#${skyId})`}
          />

          {/* Stars */}
          <g fill="#F2F7F4">
            {Array.from({ length: 65 }, (_, index) => (
              <circle
                key={index}
                cx={(index * 167) % 997}
                cy={(index * index * 13 + 21) % 190}
                r={index % 9 === 0 ? 1.5 : 0.75}
                opacity={0.2 + (index % 6) / 12}
              />
            ))}
          </g>

          {/* Moon and soft glow */}
          <circle
            cx="735"
            cy="110"
            r="91"
            fill="#E6F2EC"
            opacity=".06"
          />

          <circle
            cx="735"
            cy="110"
            r="72"
            fill="#E6F2EC"
            opacity=".12"
          />

          <circle
            cx="735"
            cy="110"
            r="53"
            fill="#E6F2EC"
            opacity=".85"
          />

          {/* Distant mountain ranges */}
          <path
            d="M0 275 L100 205 L190 240 L290 155 L360 202 L455 112 L530 185 L610 150 L690 210 L800 105 L880 155 L1000 80 V440 H0 Z"
            fill={`url(#${mountainId})`}
            opacity=".75"
          />

          {/* Mountain highlights */}
          <path
            d="M455 112 L530 185 L490 161 L455 132 L422 178 Z M800 105 L880 155 L838 138 L800 122 L770 155 Z"
            fill="#E6F2EC"
            opacity=".35"
          />

          {/* Middle mountain range */}
          <path
            d="M0 260 L140 185 L250 245 L360 195 L470 265 L590 185 L710 245 L835 170 L1000 215 V440 H0 Z"
            fill="#0C4F40"
          />

          {/* Valley mist */}
          <rect
            y="220"
            width="1000"
            height="125"
            fill={`url(#${fogId})`}
          />

          {/* Near mountain range */}
          <path
            d="M0 285 L155 245 L300 315 L445 270 L590 325 L760 250 L890 285 L1000 220 V440 H0 Z"
            fill="#06382D"
          />

          {/* Distant pine forest */}
          <g fill="#06382D">
            {Array.from({ length: 28 }, (_, index) => (
              <use
                key={index}
                href={`#${pineId}`}
                transform={`translate(${index * 38} ${
                  305 + ((index * 17) % 40)
                }) scale(${0.35 + (index % 5) * 0.12})`}
              />
            ))}
          </g>

          {/* Foreground hills */}
          <path
            d="M0 345 L140 315 L270 360 L400 335 L560 390 L720 335 L860 310 L1000 275 V440 H0 Z"
            fill="#031511"
          />

          {/* Foreground pine trees */}
          <g fill="#031511">
            {Array.from({ length: 17 }, (_, index) => (
              <use
                key={index}
                href={`#${pineId}`}
                transform={`translate(${420 + index * 37} ${
                  385 - ((index * 13) % 45)
                }) scale(${0.65 + (index % 4) * 0.22})`}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Readability overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#031511] via-[#06382D]/80 to-transparent"
      />
    </>
  );
}
