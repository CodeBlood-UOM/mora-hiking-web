import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface MembershipHeroProps {
  title: string;
  description?: string;
  breadcrumbs?: Breadcrumb[];
  children?: ReactNode;
  compact?: boolean;
}

export default function MembershipHero({
  title,
  description,
  breadcrumbs = [],
  children,
  compact = false,
}: MembershipHeroProps) {
  return (
    <header
      className={`membership-hero ${
        compact ? "membership-hero-compact" : ""
      }`}
    >
      {/* Decorative mountain landscape */}
      <div
        className="membership-hero-art"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1000 440"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Moon */}
          <circle
            cx="755"
            cy="110"
            r="76"
            fill="var(--mhc-mist)"
            opacity=".04"
          />

          <circle
            cx="755"
            cy="110"
            r="58"
            fill="var(--mhc-mist)"
            opacity=".08"
          />

          <circle
            cx="755"
            cy="110"
            r="40"
            fill="var(--mhc-stone)"
            opacity=".7"
          />

          {/* Stars */}
          {Array.from({ length: 45 }, (_, index) => (
            <circle
              key={index}
              cx={400 + ((index * 137) % 590)}
              cy={12 + ((index * 29) % 170)}
              r={index % 7 === 0 ? 1.6 : 0.8}
              fill="var(--mhc-snow)"
              opacity={0.2 + (index % 5) * 0.12}
            />
          ))}

          {/* Distant mountain range */}
          <path
            d="M0 440V270L120 200L230 250L370 130
               L450 205L570 85L660 180L790 65
               L880 160L1000 100V440Z"
            fill="var(--mhc-forest-2)"
          />

          {/* Mountain highlights */}
          <path
            d="M520 135L570 85L620 138L575 118
               L560 145L548 125Z
               M745 110L790 65L840 118L795 95
               L780 120L768 100Z"
            fill="var(--mhc-stone)"
            opacity=".3"
          />

          {/* Middle mountain range */}
          <path
            d="M0 440V310L160 220L290 285L430 200
               L560 300L720 190L860 265L1000 180V440Z"
            fill="var(--mhc-forest)"
          />

          {/* Foreground */}
          <path
            d="M0 440V350L180 300L350 370L510 290
               L670 360L820 275L1000 320V440Z"
            fill="var(--mhc-night)"
          />

          {/* Pine trees */}
          {Array.from({ length: 14 }, (_, index) => {
            const x = 620 + index * 29;
            const y = 370 + (index % 3) * 15;
            const height = 45 + (index % 5) * 12;

            return (
              <g
                key={index}
                transform={`translate(${x} ${y})`}
                fill="var(--mhc-night)"
              >
                <path
                  d={`M0 ${-height}
                      L${-height * 0.25} ${-height * 0.45}
                      L${-height * 0.15} ${-height * 0.48}
                      L${-height * 0.35} 0
                      L${height * 0.35} 0
                      L${height * 0.15} ${-height * 0.48}
                      L${height * 0.25} ${-height * 0.45}Z`}
                />
                <rect x="-3" y="0" width="6" height="12" />
              </g>
            );
          })}

          {/* Dotted hiking trail */}
          <path
            className="membership-hero-trail"
            d="M420 430C510 370 570 430 650 365
               S790 390 875 305"
            fill="none"
            stroke="var(--mhc-summit)"
            strokeWidth="2"
            strokeDasharray="5 9"
            strokeLinecap="round"
          />

          <circle
            cx="420"
            cy="430"
            r="5"
            fill="var(--mhc-summit)"
          />

          <circle
            cx="875"
            cy="305"
            r="5"
            fill="var(--mhc-neon)"
          />
        </svg>
      </div>

      <div className="membership-container membership-hero-content">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="membership-breadcrumb"
          >
            <ol>
              {breadcrumbs.map((item, index) => {
                const isLast =
                  index === breadcrumbs.length - 1;

                return (
                  <li key={`${item.label}-${index}`}>
                    {index > 0 && (
                      <ChevronRight
                        size={14}
                        aria-hidden="true"
                      />
                    )}

                    {item.href && !isLast ? (
                      <Link href={item.href}>
                        {item.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={
                          isLast ? "page" : undefined
                        }
                      >
                        {item.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="membership-hero-copy mhc-fade-up">
          <div className="membership-hero-brand">
            <Image
              src="/brand/logo-color.png"
              alt="Mora Hiking Club"
              width={160}
              height={80}
              className="membership-hero-logo membership-hero-logo-light"
            />

            <Image
              src="/brand/logo-white.png"
              alt="Mora Hiking Club"
              width={160}
              height={80}
              className="membership-hero-logo membership-hero-logo-dark"
            />
          </div>

          <h1>{title}</h1>

          {description && (
            <p className="membership-hero-description">
              {description}
            </p>
          )}

          {children && (
            <div className="membership-hero-actions">
              {children}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}