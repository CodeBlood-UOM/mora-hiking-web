/* ============================================================================
 * MORA HIKING CLUB — ACHIEVEMENTS & ADMIN HERO BANNER
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/components/achievements/AchievementHero.tsx
 * Folder: 06-achievements-leaderboard-admin-tharini
 *
 * Brand Guide Compliance:
 * - Uses official White Logo (/brand/logo-white.png) on the dark forest hero
 *   with zero shadows, zero opacity alteration, and clean clear space.
 * ============================================================================ */

import Image from "next/image";
import type { ReactNode } from "react";

type AchievementHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  variant?: "light" | "dark";
  children?: ReactNode;
};

export default function AchievementHero({
  eyebrow = "Mora Hiking Club",
  title,
  description,
  children,
}: AchievementHeroProps) {
  return (
    <header className="mhc-forest-hero relative px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
      {/* Subtle decorative emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-8 h-80 w-80 rounded-full bg-[#45AC32]/20 blur-3xl"
      />

      {/* Mountain silhouette accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full opacity-30 sm:h-40"
      >
        <path
          fill="#0B4A3C"
          d="M0,192L160,128L340,170L540,86L760,154L960,64L1180,144L1440,98L1440,240L0,240Z"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="max-w-2xl space-y-4">
          {/* Official White Logo on Dark Forest Background */}
          <div className="py-1">
            <Image
              src="/brand/logo-white.png"
              alt="Mora Hiking Club"
              width={1928}
              height={746}
              unoptimized
              className="w-[170px] sm:w-[200px] h-auto object-contain"
            />
          </div>

          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#8CE67C]">
            {eyebrow}
          </p>

          <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
            {title}
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-[#D0E2DA] sm:text-base">
            {description}
          </p>

          {children && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {children}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
