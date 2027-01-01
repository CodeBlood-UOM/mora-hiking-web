/* ============================================================================
 * MORA HIKING CLUB — WHAT WE DO SECTION
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/components/landing/WhatWeDoSection.tsx
 * Folder: 02-landing-and-media-kavindu
 *
 * Highlights MHC's core outdoor activities in clean frosted glass cards with
 * direct links to events, membership, and achievements.
 * ============================================================================ */

import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  ShieldCheck,
  Tent,
  Trees,
} from "lucide-react";
import Card from "@/components/ui/Card";

const ACTIVITIES = [
  {
    icon: Compass,
    tag: "Expeditions",
    title: "Day Hikes & Ridge Treks",
    description:
      "Weekly and monthly guided treks across Sri Lanka's mountain ranges, cloud forests, and scenic trails for both newcomers and seasoned hikers.",
    href: "/events",
    cta: "Browse events",
  },
  {
    icon: Tent,
    tag: "Overnight",
    title: "Base Camps & Starlit Stays",
    description:
      "Structured camping sessions with full itineraries, safety checklists, and team emergency contacts for unforgettable nights in the wild.",
    href: "/events",
    cta: "See upcoming camps",
  },
  {
    icon: ShieldCheck,
    tag: "Leadership",
    title: "Training & Mountaineering",
    description:
      "Hands-on workshops covering navigation, first aid, trail safety, and team leadership to prepare responsible student trail leaders.",
    href: "/achievements",
    cta: "Track milestones",
  },
  {
    icon: Trees,
    tag: "Stewardship",
    title: "Trail Conservation",
    description:
      "Leave-No-Trace initiatives, trail cleanups, and awareness drives protecting biodiversity across Sri Lanka's highland ecosystems.",
    href: "/membership",
    cta: "Join the mission",
  },
];

export default function WhatWeDoSection() {
  return (
    <section
      id="what-we-do"
      aria-labelledby="what-we-do-heading"
      className="px-4 py-14 sm:px-6 md:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brand-accent-text)]">
            Life On The Trail
          </p>
          <h2
            id="what-we-do-heading"
            className="mt-2 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            What We Do Together
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            From your very first ridge hike to overnight mountain expeditions,
            every program balances adventure, safety, and ecological care.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACTIVITIES.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.title} href={item.href} className="group block h-full">
                <Card
                  variant="glass"
                  interactive
                  className="flex h-full flex-col"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#06382D] to-[#2E641B] text-white shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--brand-accent-text)]">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-[var(--text-primary)]">
                    {item.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--brand-accent-text)] transition group-hover:gap-2">
                    <span>{item.cta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
