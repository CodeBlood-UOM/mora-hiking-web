"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Moon, Sun } from "lucide-react";
import { useSyncExternalStore, type ReactNode } from "react";
import { Landscape, TrailArtwork } from "./TrailArt";

const storageKey = "mhc-theme";
const themeChange = "mhc-theme-change";
const darkMode = "(prefers-color-scheme: dark)";
let temporaryTheme: string | undefined;

function readTheme() {
  const sharedTheme = document.documentElement.dataset.theme;
  if (sharedTheme === "light" || sharedTheme === "dark") return sharedTheme;
  if (temporaryTheme) return temporaryTheme;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Storage can be unavailable in private browsing.
  }
  return window.matchMedia(darkMode).matches ? "dark" : "light";
}

function subscribe(update: () => void) {
  const preference = window.matchMedia(darkMode);
  preference.addEventListener("change", update);
  window.addEventListener("storage", update);
  window.addEventListener(themeChange, update);
  return () => {
    preference.removeEventListener("change", update);
    window.removeEventListener("storage", update);
    window.removeEventListener(themeChange, update);
  };
}

function useEventTheme() {
  return useSyncExternalStore(subscribe, readTheme, () => "light");
}

// Scope the club palette to the events routes and the two landing sections.
export function EventTheme({ children, className }: { children: ReactNode; className: string }) {
  const theme = useEventTheme();
  return (
    <div className={"mhc-events " + className} data-theme={theme}>
      {children}
    </div>
  );
}

export function ThemeToggle() {
  const dark = useEventTheme() === "dark";
  const label = dark ? "Switch to light theme" : "Switch to dark theme";
  const Icon = dark ? Sun : Moon;

  function toggle() {
    const next = dark ? "light" : "dark";
    try {
      localStorage.setItem(storageKey, next);
      temporaryTheme = undefined;
    } catch {
      temporaryTheme = next;
    }
    window.dispatchEvent(new Event(themeChange));
  }

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={toggle}
      className="event-theme-toggle inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--brand-accent-text)] backdrop-blur-md transition-colors hover:border-[var(--brand-accent)] hover:bg-[var(--glass-bg-hover)]"
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
}

export function PageHero({
  title,
  children,
  back = false,
}: {
  title: string;
  children?: ReactNode;
  back?: boolean;
}) {
  return (
    <header className="mhc-forest-hero pt-10 pb-16 sm:pt-14 sm:pb-20">
      <TrailArtwork />

      {/* Right-aligned illustrated mountain scenery */}
      <div
        aria-hidden="true"
        className="trail-scenery-mask pointer-events-none absolute inset-y-0 right-0 z-0 w-full opacity-55 md:w-[72%]"
      >
        <Landscape />
      </div>

      {/* Gradient scrim ensuring crisp white text readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#031511] via-[#06382D]/80 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={back ? "mb-5 flex items-center justify-between gap-4" : "mb-6 flex items-center justify-between gap-4"}>
          {back ? (
            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-md transition hover:border-[#7CE869] hover:bg-white/18"
            >
              <ArrowLeft className="h-4 w-4 text-[#8CE67C]" aria-hidden="true" />
              <span>Back to All Events</span>
            </Link>
          ) : (
            <Link href="/" className="inline-block py-1">
              <Image
                src="/brand/logo-white.png"
                alt="Mora Hiking Club"
                width={1928}
                height={746}
                unoptimized
                loading="eager"
                className="w-[180px] sm:w-[200px] h-auto object-contain"
              />
            </Link>
          )}
          <ThemeToggle />
        </div>

        <h1 className="max-w-2xl text-3xl font-black tracking-tight text-white sm:text-5xl">
          {title}
        </h1>

        {children && <div className="mt-4 max-w-xl">{children}</div>}
      </div>
    </header>
  );
}

// Event details, scheduling and application history share this link back to the calendar.
export default function EventShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <PageHero title={title} back />
      <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
}
