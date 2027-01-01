/* ============================================================================
 * MORA HIKING CLUB — ABOUT & BRAND VALUES SECTION
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/components/landing/AboutSection.tsx
 * Folder: 02-landing-and-media-kavindu
 *
 * Brand Guide Reference:
 * - Section 1: Brand Overview (pp. 5-8)
 * - Features official club introduction, Vision quote, and the 4 Core Values:
 *   1. Empowering Excellence
 *   2. Exploring Diversity
 *   3. Conserving along the trail
 *   4. Walking sustainably
 * ============================================================================ */

import { Footprints, Handshake, Leaf, MountainSnow } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const CORE_VALUES = [
  {
    icon: MountainSnow,
    title: "Empowering Excellence",
    description:
      "We step into challenging environments creating opportunities for moral and character development within our hiking culture, inspiring individuals to achieve excellence.",
  },
  {
    icon: Handshake,
    title: "Exploring Diversity",
    description:
      "We explore and embrace different ways of life represented in our multicultural university community, respecting distinct identities on a unified hiking culture.",
  },
  {
    icon: Leaf,
    title: "Conserving Along the Trail",
    description:
      "We aspire to be sensitive and responsible toward the ecosystems we engage with, taking leadership in environmental conservation while minimizing our ecological footprint.",
  },
  {
    icon: Footprints,
    title: "Walking Sustainably",
    description:
      "Every step we take forward leads us towards sustainability—following responsible outdoor best practices to safeguard nature for present and future generations.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        {/* Top Row: Story + Official Vision Glass Card */}
        <div className="grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Card variant="glass" className="flex flex-col justify-center space-y-4 p-7 sm:p-9">
            <Badge tone="brand" className="w-fit uppercase tracking-widest">
              Who We Are
            </Badge>

            <h2
              id="about-heading"
              className="text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              A Haven for Youth to Explore Responsibly
            </h2>

            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              Mora Hiking Club is the officially recognized dedicated body in the
              University of Moratuwa for Hiking, Trekking, Mountaineering, and
              other outdoor recreational activities. Born from a group of
              adventure seekers looking to rise above academic stress, we build
              resilient, nature-conscious explorers.
            </p>
          </Card>

          <Card
            variant="strong"
            className="flex flex-col justify-between p-7 sm:p-9"
          >
            <div className="relative z-10 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brand-accent-text)]">
                Our Vision
              </p>
              <blockquote className="text-xl font-bold leading-snug italic text-[var(--text-primary)] sm:text-2xl">
                &ldquo;Establishing, promoting and preserving a highly valued,
                adaptive and interactive culture for hiking empowered with
                diversity, sustainability, and ecological well-being.&rdquo;
              </blockquote>
            </div>

            <div className="relative z-10 mt-8 flex items-center justify-between border-t border-[var(--glass-border)] pt-4 text-xs text-[var(--text-secondary)]">
              <span>University of Moratuwa</span>
              <span className="font-bold italic text-[var(--brand-accent-text)]">
                The Trail Never Ends
              </span>
            </div>
          </Card>
        </div>

        {/* Bottom Row: Four Official MHC Values */}
        <div>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brand-accent-text)]">
                Our Core Values
              </p>
              <h3 className="mt-1.5 text-2xl font-black tracking-tight text-[var(--text-primary)] sm:text-3xl">
                What Guides Every Step
              </h3>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={value.title}
                  variant="glass"
                  interactive
                  className="flex h-full flex-col"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#06382D]/10 text-[#06382D] dark:bg-[#45AC32]/15 dark:text-[#7CE869]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-extrabold tracking-widest text-[var(--text-muted)]">
                      0{index + 1}
                    </span>
                  </div>

                  <h4 className="mt-5 text-lg font-extrabold text-[var(--text-primary)]">
                    {value.title}
                  </h4>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
