"use client";
import { useAuth } from "@/hooks/useAuth";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Footprints,
  Mountain,
  Trees,
} from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";

/** Three quick brand pillars shown in frosted glass cards along the hero base. */
const HERO_PILLARS = [
  {
    icon: Mountain,
    title: "Guided Expeditions",
    subtitle: "Curated hikes, treks, and summit camps across Sri Lanka.",
  },
  {
    icon: Trees,
    title: "Eco-Responsible Culture",
    subtitle: "Conserving every ecosystem we walk through sustainably.",
  },
  {
    icon: Footprints,
    title: "Verified Milestones",
    subtitle: "Track hike achievements, earn points, and grow with peers.",
  },
];

export default function HeroSection() {
  const {user} = useAuth();
  return (
    <section
      aria-labelledby="mhc-hero-heading"
      className="summit-banner summit-home relative px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8"
    >
      {/* Decorative Ambient Emerald Glows behind the glass cards */}
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Left Column: Brand Identity, Headline & Primary Actions */}
          <div className="space-y-6">
            {/* University Pill Badge */}
            <div className="mhc-fade-up inline-flex items-center gap-2.5 rounded-full border border-[var(--glass-border)] bg-[var(--bg-subtle)] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-accent-text)] backdrop-blur-md">
              <span
                className="summit-dot h-2 w-2 rounded-full"
                aria-hidden="true"
              />
              University of Moratuwa
            </div>

            {/* Official MHC logo (200px width, clean clear space) */}
            <div className="mhc-fade-up py-2">
              <Image
                src="/brand/logo-color.png"
                alt="Mora Hiking Club"
                width={1928}
                height={746}
                unoptimized
                priority
                className="summit-day w-[200px] sm:w-[230px] h-auto object-contain"
              /><Image
                src="/brand/logo-white.png"
                alt="Mora Hiking Club"
                width={1928}
                height={746}
                unoptimized
                
                className="summit-night w-[200px] sm:w-[230px] h-auto object-contain"
              />
            </div>

            <h1
              id="mhc-hero-heading"
              className="mhc-fade-up-1 max-w-2xl text-4xl font-black leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
            >
              Step Beyond the Campus.{" "}
              <span className="summit-highlight">
                Discover Wild Trails.
              </span>
            </h1>

            <p className="mhc-fade-up-2 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              The official outdoor adventure community at the University of
              Moratuwa—uniting hikers, trekkers, and nature stewards across
              Sri Lanka&apos;s finest ridges and rainforests.
            </p>

            {/* Official MHC Tagline — Strictly Italic, Each Word Capitalized */}
            <p className="mhc-fade-up-2 flex items-center gap-2.5 text-base font-bold italic text-[var(--brand-accent-text)]">
              <Compass className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>&ldquo;The Trail Never Ends&rdquo;</span>
            </p>

            {/* Standardized Primary & Secondary Hero Buttons */}
            <div className="mhc-fade-up-3 flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/events"
                className={buttonClasses({ variant: "primary", size: "lg" })}
              >
                <span>Explore Upcoming Hikes</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/membership"
                className={buttonClasses({
                  variant: "outline",
                  size: "lg",
                  className:
                    "summit-outline",
                })}
              >
                View Membership Plans
              </Link>
            </div>
          </div>

          {/* Right Column: Frosted Glass Brand Compass Spotlight Card */}
          <div className="mhc-fade-up-2 hidden lg:block">
            <div className="summit-panel relative rounded-3xl p-7">
              <div className="flex items-center justify-between border-b border-[var(--glass-border)] pb-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--brand-accent-text)]">
                    Official Club Ethos
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-[var(--text-primary)]">
                    Adaptive &amp; Responsible
                  </h2>
                </div>
                {/* Official White Icon inside clean clear space */}
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-2.5">
                  <Image
                    src="/brand/icon-color.png"
                    alt=""
                    width={100}
                    height={100}
                    unoptimized
                    className="summit-day h-full w-full object-contain"
                  /><Image
                    src="/brand/icon-white.png"
                    alt=""
                    width={100}
                    height={100}
                    unoptimized
                    className="summit-night h-full w-full object-contain"
                  />
                </div>
              </div>

              <blockquote className="mt-5 text-sm leading-relaxed italic text-[var(--text-secondary)]">
                &ldquo;Establishing, promoting and preserving a highly valued,
                adaptive and interactive culture for hiking empowered with
                diversity, sustainability, and ecological well-being.&rdquo;
              </blockquote>

              {/* Signature MHC Dashed Route Graphic */}
              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)]">
                <span className="h-2.5 w-2.5 rounded-full border-2 border-[#7CE869]" />
                <span className="flex-1 border-t-2 border-dashed border-[var(--glass-border)]" />
                <span>Moratuwa &rarr; Knuckles &rarr; Horton Plains</span>
                <span className="flex-1 border-t-2 border-dashed border-[var(--glass-border)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#45AC32]" />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Link
                  href={user?"/membership/profile":"/register"}
                  className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] px-4 py-3 text-center text-xs font-bold text-[var(--text-primary)] transition hover:border-[var(--glass-border-hover)] hover:bg-[var(--glass-bg-hover)]"
                >
                  {user?"My profile":"Become a Member"} &rarr;
                </Link>
                <Link
                  href="/leaderboard"
                  className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] px-4 py-3 text-center text-xs font-bold text-[var(--text-primary)] transition hover:border-[var(--glass-border-hover)] hover:bg-[var(--glass-bg-hover)]"
                >
                  Leaderboard &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Glass Feature Strip */}
        <div className="mhc-fade-up-3 mt-12 grid gap-4 sm:grid-cols-3">
          {HERO_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="summit-panel flex items-start gap-4 rounded-2xl p-5 transition duration-300 hover:border-[var(--glass-border-hover)]/45"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--brand-accent-text)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
