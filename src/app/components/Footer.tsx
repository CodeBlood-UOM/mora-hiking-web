/* ============================================================================
 * MORA HIKING CLUB â€” BRAND-COMPLIANT GLASS FOOTER
 * ----------------------------------------------------------------------------
 *
 * Brand Guide Compliance:
 * - Official MHC logo at 200px width (Brand Guide p. 13 minimum digital width)
 *   with Color logo in Light mode and White logo in Dark mode.
 * - Official tagline "The Trail Never Ends" in Italic with Each Word Capitalized.
 * - Official University of Moratuwa address & morahikingclub@gmail.com (p. 34).
 * ============================================================================ */

import Image from "next/image";
import Link from "next/link";
import { Compass, Mail, MapPin } from "lucide-react";

const EXPLORE_LINKS = [
  { href: "/events", label: "Club Events" },
  { href: "/membership", label: "Membership Plans" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/gallery", label: "Photo Gallery" },
  { href: "/announcements", label: "Winner Announcements" },
];

const MEMBER_LINKS = [
  { href: "/register", label: "Join Mora Hiking Club" },
  { href: "/login", label: "Member Sign In" },
  { href: "/membership/profile", label: "My Membership ID" },
  { href: "/achievements", label: "My Achievements" },
  { href: "/events/applications", label: "My Event Applications" },
];

export default function Footer() {
  return (
    <footer className="relative mt-auto border-t border-[var(--glass-border)] mhc-glass-strong">
      {/* Subtle brand accent top hairline */}
      <div
        aria-hidden="true"
        className="h-0.5 w-full bg-gradient-to-r from-[#06382D] via-[#45AC32] to-[#2E641B]"
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Official Logo, Tagline & Brand Summary */}
          <div className="space-y-4">
            <Link href="/" className="inline-block py-1">
              <Image
                src="/brand/logo-color.png"
                alt="Mora Hiking Club"
                width={1928}
                height={746}
                unoptimized
                className="w-[200px] h-auto object-contain dark:hidden"
              />
              <Image
                src="/brand/logo-white.png"
                alt="Mora Hiking Club"
                width={1928}
                height={746}
                unoptimized
                className="hidden w-[200px] h-auto object-contain dark:block"
              />
            </Link>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              The officially recognized dedicated body in the University of
              Moratuwa for Hiking, Trekking, Mountaineering, and outdoor
              recreational activities.
            </p>

            {/* Official Tagline: Always Italic, Each Word Capitalized */}
            <p className="inline-flex items-center gap-2 text-sm font-bold italic text-[var(--brand-accent-text)]">
              <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>&ldquo;The Trail Never Ends&rdquo;</span>
            </p>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand-accent-text)]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[var(--text-secondary)] transition hover:text-[var(--brand-accent-text)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Member Portal */}
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand-accent-text)]">
              Member Portal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {MEMBER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[var(--text-secondary)] transition hover:text-[var(--brand-accent-text)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Official Contact Details (MHC Brand Guide p. 34) */}
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand-accent-text)]">
              Contact Us
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--text-secondary)]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#45AC32]"
                  aria-hidden="true"
                />
                <span>
                  University of Moratuwa,
                  <br />
                  Bandaranayake Mawatha,
                  <br />
                  Moratuwa 10400, Sri Lanka.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#45AC32]"
                  aria-hidden="true"
                />
                <a
                  href="mailto:morahikingclub@gmail.com"
                  className="transition hover:text-[var(--brand-accent-text)] hover:underline"
                >
                  morahikingclub@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--glass-border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>
            &copy; 2026 Mora Hiking Club, University of Moratuwa. All rights
            reserved.
          </p>
          <p className="italic">The Trail Never Ends</p>
        </div>
      </div>
    </footer>
  );
}
