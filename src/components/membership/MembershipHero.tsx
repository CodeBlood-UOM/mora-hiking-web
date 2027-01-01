
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

import MembershipHeroArtwork from "@/components/membership/MembershipHeroArtwork";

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
    <header className="mhc-forest-hero relative isolate overflow-hidden text-white">
      <MembershipHeroArtwork />

      <div
        className={`relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          compact
            ? "py-10 sm:py-12"
            : "py-12 sm:py-16"
        }`}
      >
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-5"
          >
            <ol className="flex flex-wrap items-center gap-2 text-xs text-[#A8C6BA]">
              {breadcrumbs.map((item, index) => {
                const isLast =
                  index === breadcrumbs.length - 1;

                return (
                  <li
                    key={`${item.label}-${index}`}
                    className="flex items-center gap-2"
                  >
                    {index > 0 && (
                      <ChevronRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    )}

                    {item.href && !isLast ? (
                      <Link
                        href={item.href}
                        className="transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={
                          isLast ? "page" : undefined
                        }
                        className={
                          isLast
                            ? "font-bold text-[#8CE67C]"
                            : undefined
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

        <div className="mhc-fade-up flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Link href="/" className="mb-5 inline-block">
              <Image
                src="/brand/logo-white.png"
                alt="Mora Hiking Club"
                width={1928}
                height={746}
                unoptimized
                loading="eager"
                className={`h-auto object-contain ${
                  compact
                    ? "w-[140px] sm:w-[170px]"
                    : "w-[160px] sm:w-[200px]"
                }`}
              />
            </Link>

            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#8CE67C]">
              Mora Hiking Club &middot; MHC
            </p>

            <h1
              className={`font-black tracking-tight text-white ${
                compact
                  ? "text-3xl sm:text-4xl"
                  : "text-4xl sm:text-5xl"
              }`}
            >
              {title}
            </h1>

            {description && (
              <p className="mt-3 text-sm leading-relaxed text-[#D0E2DA] sm:text-base">
                {description}
              </p>
            )}
          </div>

          {children && (
            <div className="flex flex-wrap items-center gap-3">
              {children}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
