"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Temporary until the shared authentication is integrated.
  const user = null as { name: string } | null;
  const logout = () => {};

  function closeMenu() {
    setIsMenuOpen(false);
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
        <div className="hidden items-center gap-5 text-sm font-medium md:flex">
          {user ? (
            <>
              <Link href="/profile">Profile</Link>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </>
          )}

          <Link href="/gallery">Gallery</Link>
          <Link href="/events">Events</Link>
          <Link href="/membership">Membership</Link>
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
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-forest/20 text-forest transition hover:bg-forest/5 md:hidden"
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
        className="border-t border-forest/10 px-4 py-3 md:hidden"
      >
        <div className="flex flex-col gap-1 text-sm font-medium text-forest">
          {user ? (
            <>
              <Link
                href="/profile"
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 hover:bg-forest/5"
              >
                Profile
              </Link>

              <button
                onClick={() => {
                  logout();
                  closeMenu();
                }}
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
                className="rounded-lg px-3 py-3 hover:bg-forest/5"
              >
                Register
              </Link>
            </>
          )}

          <Link
            href="/gallery"
            onClick={closeMenu}
            className="rounded-lg px-3 py-3 hover:bg-forest/5"
          >
            Gallery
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
        </div>
      </div>
    </nav>
  );
}