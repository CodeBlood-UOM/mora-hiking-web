// Reuse one pine tree path. `count` sets how many trees appear and `height` sets scale.
function Pines({ count, height }: { count: number; height: number }) {
  return Array.from({ length: count }, (_, index) => {
    const size = height * (0.42 + ((index * 29) % 31) / 52);
    return (
      <use
        key={index}
        href="#pine"
        transform={`translate(${index * 12} 0) scale(${size / 100})`}
      />
    );
  });
}

// Render SVG <defs> once per page so headers and event cards can reference scenes by ID.
export function TrailArtwork() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      className="trail-defs"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="sky" cx="60%" cy="58%" r="63%">
          <stop stopColor="#E6F2EC" />
          <stop offset=".25" stopColor="#8DB4A5" />
          <stop offset=".56" stopColor="#0C4F40" />
          <stop offset="1" stopColor="#031511" />
        </radialGradient>
        <linearGradient id="crag" x2=".28" y2="1">
          <stop stopColor="#06382D" />
          <stop offset="1" stopColor="#0C4F40" stopOpacity=".24" />
        </linearGradient>
        <linearGradient id="fog" x2="0" y2="1">
          <stop stopColor="#F2F7F4" stopOpacity="0" />
          <stop offset="1" stopColor="#F2F7F4" stopOpacity=".55" />
        </linearGradient>
        <path
          id="pine"
          d="M0 -100 -5 -80 -2 -81 -9 -69 -5 -70 -13 -56 -8 -58 -17 -43 -10 -46 -20 -30 -13 -33 -24 -15 -15 -20 -25 -6 -4 -10 -3 2 3 2 4 -10 25 -6 15 -18 23 -15 12 -33 20 -30 10 -46 16 -44 8 -59 13 -56 5 -70 9 -68 2 -81 5 -79Z"
        />
        <g
          id="walker"
          fill="#031511"
          stroke="#031511"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M-8 -81q-3 -10 6 -11l6 1 6 4 -5 1 1 5 -2 5 -6 -1 -1 7 -7 -3Z" />
          <path d="M-13 -71q8 -8 15 -2l4 11 -3 13 3 11 -22 1 -1 -12 -5 -5Z" />
          <path d="M-14 -69q-15 -6 -16 3l-1 21 12 3 6 -16Z" />
          <path d="M-22 -66 -23 -48M-1 -68 4 -55 15 -57" strokeWidth="5" fill="none" />
          <path d="M-9 -40 -8 -24 -17 -6 -19 -3 -12 -2M0 -41 8 -27 11 -5 17 -3" strokeWidth="7" fill="none" />
          <path d="M16 -61 21 0M-15 -60 -23 -55 -31 -5" strokeWidth="1.8" fill="none" />
        </g>
        <g id="trail-ranges">
          <path fill="url(#sky)" d="M0 0h1000v440H0z" />
          <g fill="#F2F7F4">
            {Array.from({ length: 86 }, (_, i) => (
              <circle
                key={i}
                cx={(i * 167) % 997}
                cy={(i * i * 13 + 21) % 207}
                r={i % 11 ? 0.75 : 1.5}
                opacity={0.28 + (i % 7) / 12}
              />
            ))}
            <circle cx="611" cy="159" r="91" opacity=".06" />
            <circle cx="611" cy="159" r="77" opacity=".1" />
            <circle cx="611" cy="159" r="64" opacity=".92" />
            <path
              opacity=".32"
              d="M445 154 569 150 589 148 709 146 561 155Zm116 13 49 -3 31 2 105 1 -110 4Zm-325 18 198 -6 -44 6Zm411 -65 65 -5 51 3Z"
            />
          </g>
          <g fill="none" stroke="#031511" strokeWidth="2" strokeLinecap="round">
            <path d="M649 91q10 -2 14 5 4 -9 15 -10M697 107q7 -3 11 2 3 -7 12 -8M687 72q7 0 10 4 4 -7 12 -7" />
          </g>
          <path
            fill="#06382D"
            opacity=".32"
            d="M0 256 107 151 203 205 284 143 356 192 418 153 525 222 559 196 576 201 615 171 629 178 650 163 676 183 735 127 818 184 891 135 1000 160V440H0Z"
          />
          <path
            fill="url(#crag)"
            d="M0 262 99 220 173 135 219 166 262 154 300 178 346 158 364 161 392 130 407 134 449 89 464 112 479 119 503 150 516 151 550 193 564 198 617 243 661 216 696 211 755 161 770 175 810 135 825 147 857 110 899 128 943 175 1000 146V440H0Z"
          />
          <path
            fill="#F2F7F4"
            opacity=".35"
            d="M449 89 464 112 479 119 503 150 516 151 550 193 507 164 549 217 489 157 479 159 466 141 491 193 456 140 462 163 443 129 434 149ZM407 134 434 105 399 160 390 158 355 186 392 130ZM755 161 694 230 744 194 760 183 773 185ZM857 110 838 154 822 159 800 188 827 141Z"
          />
          <path
            fill="#06382D"
            opacity=".72"
            d="M0 135 116 149 189 209 241 181 319 231 415 165 407 181 425 177 384 218 432 202 470 214 523 254 612 280 676 258 705 249 833 165 876 191 965 128 1000 154V440H0Z"
          />
          <path d="M0 211h1000v112H0z" fill="url(#fog)" />
          <g fill="#0C4F40">
            <path d="M0 170 246 197 465 283 581 311 743 243 1000 155V440H0Z" />
            <g transform="translate(210 190) skewY(21)">
              <Pines count={24} height={32} />
            </g>
            <g transform="translate(570 318) skewY(-22)">
              <Pines count={39} height={43} />
            </g>
          </g>
          <path fill="url(#fog)" d="M0 246h1000v135H0z" />
          <g fill="#06382D">
            <path d="M0 215 286 251 583 381 746 368 941 235 1000 209V440H0Z" />
            <g transform="translate(195 225) skewY(23)">
              <Pines count={33} height={62} />
            </g>
            <g transform="translate(700 376) skewY(-30)">
              <Pines count={26} height={107} />
            </g>
          </g>
        </g>
        <g id="trail-landscape">
          <use href="#trail-ranges" />
          <g fill="#031511">
            <path d="M0 228 221 278 279 310 325 320 374 352 458 369 529 365 590 346 601 334 635 326 653 301 701 295 727 289 739 276 797 270 844 280 896 248 1000 209V440H0Z" />
            <use href="#walker" transform="translate(689 298) scale(-.88 .88)" />
            <use href="#walker" transform="translate(759 275) scale(-1.12 1.12)" />
            <g transform="translate(23 239) skewY(22)">
              <Pines count={30} height={104} />
            </g>
            <g transform="translate(831 290) skewY(-18)">
              <Pines count={16} height={178} />
            </g>
            <use href="#pine" transform="translate(965 241) scale(2.46)" />
            <use href="#pine" transform="translate(894 280) scale(2.04)" />
            <use href="#pine" transform="translate(838 293) scale(.84)" />
          </g>
          <path
            fill="#06382D"
            opacity=".72"
            d="M653 301 696 296 651 313 635 326ZM739 276 797 270 743 285 724 304ZM601 334 633 326 589 359 563 355Z"
          />
        </g>
        <g id="trail-lake">
          <use href="#trail-ranges" />
          <path fill="#A9BDB4" d="M0 282H1000V440H0Z" />
          <path
            fill="#F2F7F4"
            d="M531 282h160l-77 7 92 5-138 7 63 2-102 4 41-10-53-5 70-3Z"
          />
          <path
            fill="#0C4F40"
            d="M0 226 362 249 411 278 515 296 476 306 513 320 352 331 728 340 0 401ZM1000 225 824 250 707 284 809 303 676 309 867 327 1000 324Z"
          />
          <path
            fill="#031511"
            d="M0 299 270 276 401 313 224 325 557 369 688 359 738 339 1000 329V440H0Z"
          />
          <g fill="#031511" transform="translate(838 341) skewY(-18)">
            <Pines count={15} height={170} />
          </g>
          <g fill="#06382D" transform="translate(700 286) skewY(-12)">
            <Pines count={23} height={35} />
          </g>
        </g>
        <g id="trail-camp">
          <use href="#trail-ranges" />
          <path
            fill="#031511"
            d="M0 294 364 315 455 295 593 304 1000 263V440H0Z"
          />
          <g fill="#031511">
            <use href="#pine" transform="translate(353 332) scale(1.4)" />
            <use href="#pine" transform="translate(381 320) scale(.98)" />
            <use href="#pine" transform="translate(326 336) scale(1.88)" />
          </g>
          <path fill="#2E641B" d="m417 306 73 -88 74 5 59 83 -81 12Z" />
          <path fill="#45AC32" d="m490 218 74 5 59 83 -81 12Z" />
          <path fill="#A9BDB4" d="m424 306 66 -86 45 96Z" />
          <path fill="#06382D" d="m451 308 39 -88 -12 90Z" />
          <path stroke="#A9BDB4" strokeWidth="1.5" d="m384 315 105 -96m75 5 93 87" />
        </g>
      </defs>
    </svg>
  );
}

const COVERS = [
  ["trail-landscape", "302 58 328 182"],
  ["trail-landscape", "555 116 365 202"],
  ["trail-lake", "237 79 701 372"],
  ["trail-camp", "246 106 480 268"],
  ["trail-landscape", "110 142 378 210"],
];

export function Landscape({ eventId }: { eventId?: number }) {
  const [scene, view] = eventId
    ? COVERS[(eventId - 1) % COVERS.length]
    : ["trail-landscape", "0 0 1000 440"];

  return (
    <svg
      className="trail-landscape"
      viewBox={view}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <use href={`#${scene}`} />
    </svg>
  );
}
