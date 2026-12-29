/* ============================================================================
 * MORA HIKING CLUB â€” ROUTE GUARD (PROTECTED ROUTE)
 * ----------------------------------------------------------------------------
 *
 * Redirects signed-out visitors to /login?next=<currentPath> and displays a
 * glassy permission screen if a non-admin visits an admin-only route.
 * ============================================================================ */

"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Loader2, ShieldAlert } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { useAuth } from "@/hooks/useAuth";
import { buildAuthHref } from "@/lib/auth-redirect";

interface ProtectedRouteProps {
  children: ReactNode;
  /** Restrict access to users with the ADMIN role. */
  adminOnly?: boolean;
  /** Optional list of allowed role names (e.g. ["ADMIN", "SUBADMIN"]). */
  allowedRoles?: string[];
}

export default function ProtectedRoute({
  children,
  adminOnly = false,
  allowedRoles,
}: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading, isAdmin } = useAuth();

  // Redirect signed-out visitors to /login and preserve both pathname and query string.
  useEffect(() => {
    if (!loading && !user) {
      const search =
        typeof window !== "undefined" ? window.location.search : "";
      const target = pathname ? `${pathname}${search}` : null;
      router.replace(buildAuthHref("/login", { next: target }));
    }
  }, [loading, user, pathname, router]);

  // Show a frosted glass loading card while checking the saved session token.
  if (loading || !user) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center px-4 py-12">
        <Card
          variant="strong"
          className="flex w-full max-w-md flex-col items-center gap-3 py-10 text-center"
        >
          <Loader2
            className="h-6 w-6 animate-spin text-[#45AC32]"
            aria-hidden="true"
          />
          <p role="status" className="text-sm font-medium text-[var(--text-secondary)]">
            {loading
              ? "Checking your session..."
              : "Redirecting to sign in..."}
          </p>
        </Card>
      </div>
    );
  }

  // Check admin or custom role permissions before rendering protected content.
  const userRoles = user.roles.map((role) => role.toUpperCase());
  const lacksAdmin = adminOnly && !isAdmin;
  const lacksRole =
    allowedRoles &&
    allowedRoles.length > 0 &&
    !allowedRoles.some((role) => userRoles.includes(role.toUpperCase()));

  if (lacksAdmin || lacksRole) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center px-4 py-12">
        <Card
          variant="strong"
          className="w-full max-w-md space-y-5 p-8 text-center"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-300">
            <ShieldAlert className="h-7 w-7" aria-hidden="true" />
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand-earth-text)]">
              Access Restricted
            </p>
            <h1 className="text-2xl font-black text-[var(--text-primary)]">
              Permission Required
            </h1>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {adminOnly
                ? "This page is only available to Mora Hiking Club administrators."
                : "Your account does not have permission to view this page."}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <Link
              href="/"
              className={buttonClasses({ variant: "outline", size: "md" })}
            >
              Back to Home
            </Link>
            <Link
              href="/membership/profile"
              className={buttonClasses({ variant: "primary", size: "md" })}
            >
              My Profile
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}
