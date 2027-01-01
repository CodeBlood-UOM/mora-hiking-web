/* ============================================================================
 * MORA HIKING CLUB — ADMIN ROUTE LAYOUT (/admin/*)
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/app/admin/layout.tsx
 * Folder: 06-achievements-leaderboard-admin-tharini
 * ============================================================================ */

import type { ReactNode } from "react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <ProtectedRoute adminOnly>{children}</ProtectedRoute>;
}
