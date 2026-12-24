"use client";
import Link from "next/link";

export default function Navbar() {
  // TEMPORARY: Dumindu's useAuth ready unama replace karanawa
  const user = null as { name: string } | null;
  const logout = () => {};

  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b">
      <Link href="/" className="font-bold text-lg">Mora Hiking Club</Link>

      <div className="flex flex-wrap items-center gap-3 text-sm sm:gap-4 sm:text-base">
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
    </nav>
  );
}
