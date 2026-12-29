
import Image from "next/image";
import type { ReactNode } from "react";

type AchievementHeroProps = {
  title: string;
  description: string;
  variant?: "light" | "dark";
  children?: ReactNode;
};

export default function AchievementHero({
  title,
  description,
  variant = "light",
  children,
}: AchievementHeroProps) {
  const dark = variant === "dark";

  return (
    <header
      className={`relative isolate overflow-hidden ${
        dark
          ? "bg-deep text-white"
          : "bg-cream text-deep"
      }`}
    >
      <Image
        src={
          dark
            ? "/event-ridges.svg"
            : "/images/membership-ridges.svg"
        }
        alt=""
        fill
        unoptimized
        className="object-cover object-right"
      />

      <div
        className={`absolute inset-0 ${
          dark
            ? "bg-gradient-to-r from-deep via-deep/80 to-transparent"
            : "bg-gradient-to-r from-cream via-cream/80 to-transparent"
        }`}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:px-8">
        <div className="max-w-xl">
          <Image
            src={
              dark
                ? "/brand/logo-white.png"
                : "/brand/logo-color.png"
            }
            alt="Mora Hiking Club"
            width={160}
            height={80}
            className="mb-6 h-16 w-auto object-contain"
          />

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h1>

          <p
            className={`mt-4 max-w-md text-sm leading-relaxed sm:text-base ${
              dark ? "text-white/85" : "text-deep/80"
            }`}
          >
            {description}
          </p>

          {children && (
            <div className="mt-6 flex flex-wrap gap-3">
              {children}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
