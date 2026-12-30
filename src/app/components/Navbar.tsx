"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function Navbar() {
  const router = useRouter();
  const { user, loading, isAdmin, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  // Clear the saved session token and return to the home page.
  function handleLogout() {
    logout();
    closeMenu();
    router.push("/");
  }

  return (
    <nav
      aria-label="Main navigation"
      className="relative w-full border-b border-forest/10 bg-cream"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          onClick={closeMenu}
          className="min-w-0 text-base font-bold text-forest sm:text-lg"
        >
          Mora Hiking Club
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-5 text-sm font-medium text-deep lg:flex">
          <Link href="/gallery" className="hover:text-forest">
            Gallery
          </Link>
          <Link href="/announcements" className="hover:text-forest">
            Announcements
          </Link>
          <Link href="/events" className="hover:text-forest">
            Events
          </Link>
          <Link href="/membership" className="hover:text-forest">
            Membership
          </Link>

          {loading ? (
            <span className="text-xs text-deep/60">Checking...</span>
          ) : user ? (
            <>
              <Link href="/membership/profile" className="hover:text-forest">
                Profile
              </Link>
              {isAdmin && (
                <Link href="/admin" className="hover:text-forest">
                  Admin
                </Link>
              )}
              <span className="max-w-32 truncate rounded-full bg-forest/10 break-all px-3 py-1 text-xs font-semibold text-forest">
                {user.full_name}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-forest/30 px-3 py-1.5 text-forest transition hover:bg-forest hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-forest">
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-forest px-3.5 py-2 text-white transition hover:bg-deep"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={
            isMenuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-forest/20 text-forest transition hover:bg-forest/5 lg:hidden"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {isMenuOpen ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </>
            ) : (
              <>
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        hidden={!isMenuOpen}
        className="border-t border-forest/10 px-4 py-3 lg:hidden"
      >
        <div className="flex flex-col gap-1 text-sm font-medium text-forest">
          <Link
            href="/gallery"
            onClick={closeMenu}
            className="rounded-lg px-3 py-3 hover:bg-forest/5"
          >
            Gallery
          </Link>

          <Link
            href="/announcements"
            onClick={closeMenu}
            className="rounded-lg px-3 py-3 hover:bg-forest/5"
          >
            Announcements
          </Link>

          <Link
            href="/events"
            onClick={closeMenu}
            className="rounded-lg px-3 py-3 hover:bg-forest/5"
          >
            Events
          </Link>

          <Link
            href="/membership"
            onClick={closeMenu}
            className="rounded-lg px-3 py-3 hover:bg-forest/5"
          >
            Membership
          </Link>

          <div className="my-1 border-t border-forest/10" />

          {loading ? (
            <span className="px-3 py-2 text-xs text-deep/60">Checking...</span>
          ) : user ? (
            <>
              <span className="break-all px-3 py-1 text-xs font-semibold text-earth">
                Signed in as {user.full_name}
              </span>
              <Link
                href="/membership/profile"
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 hover:bg-forest/5"
              >
                Profile
              </Link>
              {isAdmin && (
                <Link
                  href="/admin"
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-3 hover:bg-forest/5"
                >
                  Admin
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg px-3 py-3 text-left hover:bg-forest/5"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 hover:bg-forest/5"
              >
                Login
              </Link>

              <Link
                href="/register"
                onClick={closeMenu}
                className="rounded-lg bg-forest px-3 py-3 text-center text-white hover:bg-deep"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
