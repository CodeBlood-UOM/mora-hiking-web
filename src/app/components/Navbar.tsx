/* ============================================================================
 * MORA HIKING CLUB â€” STANDARDIZED FROSTED GLASS NAVIGATION BAR
 * ----------------------------------------------------------------------------
 *
 * Brand Guide Compliance:
 * - Light mode uses the official Color Logo (/brand/logo-color.png).
 * - Dark mode uses the official White Logo (/brand/logo-white.png).
 * - Zero shadows, glows, rotations, or opacity changes on the logo.
 * - Standardized buttons (buttonClasses), active route highlights, Light/Dark
 *   theme toggle, and responsive mobile drawer.
 * ============================================================================ */

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import {
  Award,
  LogOut,
  Menu,
  ShieldCheck,
  User as UserIcon,
  X,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { buttonClasses } from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";

/** Top-level public navigation links shown in the navbar. */
const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/membership", label: "Membership" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/gallery", label: "Gallery" },
];

/** Helper to check if a navigation item matches the current route. */
function isRouteActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Navigation links list that highlights the active page using usePathname().
 * Isolated inside <Suspense> so Next.js 16 Cache Components can prerender
 * dynamic routes (such as /events/[id]) without blocking.
 */
function NavLinkItems({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <>
      {NAV_LINKS.map((item) => {
        const active = isRouteActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={
              mobile
                ? `flex min-h-11 items-center rounded-xl px-4 text-sm font-semibold transition ${
                    active
                      ? "bg-[#06382D] text-white dark:bg-[#45AC32]/20 dark:text-[#7CE869]"
                      : "text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                  }`
                : `rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                    active
                      ? "bg-[#06382D] text-white shadow-sm dark:bg-[#45AC32]/20 dark:text-[#7CE869]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                  }`
            }
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

/** Static fallback links rendered during initial prerender before hydration. */
function StaticNavLinkItems({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <>
      {NAV_LINKS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className={
            mobile
              ? "flex min-h-11 items-center rounded-xl px-4 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
              : "rounded-xl px-3.5 py-2 text-sm font-semibold text-[var(--text-secondary)] transition-all duration-200 hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          }
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}

export default function Navbar() {
  const router = useRouter();
  const { user, loading, isAdmin, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  // Clear the saved session token and return to the landing page.
  function handleLogout() {
    logout();
    closeMenu();
    router.push("/");
  }

  // First letter of the user's name for the compact avatar badge.
  const userInitial = user?.full_name?.trim().charAt(0).toUpperCase() || "M";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--glass-border)] mhc-glass-strong">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Official MHC Horizontal Logo (Color on Light, White on Dark) */}
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="Mora Hiking Club Home"
          className="flex shrink-0 items-center py-2"
        >
          <Image
            src="/brand/logo-color.png"
            alt="Mora Hiking Club"
            width={1928}
            height={746}
            unoptimized
            priority
            className="h-9 w-auto object-contain sm:h-10 dark:hidden"
          />
          <Image
            src="/brand/logo-white.png"
            alt="Mora Hiking Club"
            width={1928}
            height={746}
            unoptimized
            priority
            className="hidden h-9 w-auto object-contain sm:h-10 dark:block"
          />
        </Link>

        {/* Desktop Center Navigation Links */}
        <div className="hidden items-center gap-1 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-1 lg:flex">
          <Suspense fallback={<StaticNavLinkItems />}>
            <NavLinkItems />
          </Suspense>
        </div>

        {/* Desktop Right Actions: Theme Switch + Auth Controls */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />

          {loading ? (
            <span className="px-3 text-xs font-medium text-[var(--text-muted)]">
              Checking...
            </span>
          ) : user ? (
            <>
              <Link
                href="/achievements"
                className={buttonClasses({ variant: "ghost", size: "sm" })}
              >
                <Award className="h-4 w-4 text-[#45AC32]" aria-hidden="true" />
                <span>My Milestones</span>
              </Link>

              {isAdmin && (
                <Link
                  href="/admin"
                  className={buttonClasses({
                    variant: "secondary",
                    size: "sm",
                  })}
                >
                  <ShieldCheck
                    className="h-4 w-4 text-[#45AC32]"
                    aria-hidden="true"
                  />
                  <span>Admin</span>
                </Link>
              )}

              {/* Signed-in Member Pill linking to Member Profile */}
              <Link
                href="/membership/profile"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] pl-1.5 pr-3 text-xs font-bold text-[var(--text-primary)] transition hover:border-[var(--glass-border-hover)]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#06382D] text-xs font-bold text-white dark:bg-[#2E641B]">
                  {userInitial}
                </span>
                <span className="max-w-[120px] truncate">{user.full_name}</span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className={buttonClasses({ variant: "outline", size: "sm" })}
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={buttonClasses({ variant: "ghost", size: "sm" })}
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className={buttonClasses({ variant: "primary", size: "sm" })}
              >
                Join Club
              </Link>
            </>
          )}
        </div>

        {/* Mobile Right Actions: Theme Switch + Drawer Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />

          <button
            type="button"
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--text-primary)] transition hover:border-[var(--glass-border-hover)] cursor-pointer"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Frosted Glass Drawer */}
      <div
        id="mobile-navigation"
        hidden={!isMenuOpen}
        className="border-t border-[var(--glass-border)] bg-[var(--glass-bg-strong)] px-4 py-4 backdrop-blur-2xl lg:hidden"
      >
        <div className="mx-auto flex max-w-lg flex-col gap-1.5">
          <Suspense
            fallback={<StaticNavLinkItems mobile onNavigate={closeMenu} />}
          >
            <NavLinkItems mobile onNavigate={closeMenu} />
          </Suspense>

          <div className="my-2 border-t border-[var(--glass-border)]" />

          {loading ? (
            <p className="px-4 py-2 text-xs text-[var(--text-muted)]">
              Checking your session...
            </p>
          ) : user ? (
            <>
              <div className="mb-1 flex items-center gap-3 rounded-xl bg-[var(--bg-subtle)] px-4 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#06382D] text-sm font-bold text-white dark:bg-[#2E641B]">
                  {userInitial}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[var(--text-primary)]">
                    {user.full_name}
                  </p>
                  <p className="truncate text-xs text-[var(--text-muted)]">
                    {user.email}
                  </p>
                </div>
              </div>

              <Link
                href="/membership/profile"
                onClick={closeMenu}
                className="flex min-h-11 items-center gap-2.5 rounded-xl px-4 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                <UserIcon className="h-4 w-4 text-[#45AC32]" aria-hidden="true" />
                My Profile
              </Link>

              <Link
                href="/achievements"
                onClick={closeMenu}
                className="flex min-h-11 items-center gap-2.5 rounded-xl px-4 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                <Award className="h-4 w-4 text-[#45AC32]" aria-hidden="true" />
                My Achievements
              </Link>

              {isAdmin && (
                <Link
                  href="/admin"
                  onClick={closeMenu}
                  className="flex min-h-11 items-center gap-2.5 rounded-xl px-4 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                >
                  <ShieldCheck
                    className="h-4 w-4 text-[#45AC32]"
                    aria-hidden="true"
                  />
                  Admin Dashboard
                </Link>
              )}

              <button
                type="button"
                onClick={handleLogout}
                className={`mt-2 w-full ${buttonClasses({
                  variant: "danger",
                  size: "md",
                })}`}
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign Out
              </button>
            </>
          ) : (
            <div className="mt-1 grid grid-cols-2 gap-2.5">
              <Link
                href="/login"
                onClick={closeMenu}
                className={buttonClasses({ variant: "outline", size: "md" })}
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={closeMenu}
                className={buttonClasses({ variant: "primary", size: "md" })}
              >
                Join Club
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
