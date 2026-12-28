"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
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
      const search = typeof window !== "undefined" ? window.location.search : "";
      const target = pathname ? `${pathname}${search}` : null;
      router.replace(buildAuthHref("/login", { next: target }));
    }
  }, [loading, user, pathname, router]);

  // Show a loading card while checking the saved session token.
  if (loading || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-cream px-4 py-12">
        <Card className="w-full max-w-md text-center">
          <p role="status" className="text-sm text-deep/70">
            {loading ? "Checking your session..." : "Redirecting to sign in..."}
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
      <div className="flex min-h-[60vh] items-center justify-center bg-cream px-4 py-12">
        <Card className="w-full max-w-md space-y-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-earth">
            Access Restricted
          </p>
          <h1 className="text-2xl font-bold text-deep">Permission required</h1>
          <p className="text-sm text-deep/75">
            {adminOnly
              ? "This page is only available to club administrators."
              : "Your account does not have permission to view this page."}
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link href="/">
              <Button variant="outline">Back to home</Button>
            </Link>
            <Link href="/membership/profile">
              <Button>My profile</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}
