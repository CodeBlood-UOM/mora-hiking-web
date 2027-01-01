"use client";

import { EmptyState, TrailLoader, buttonClasses } from "./TrailUI";
import Link from "next/link";
import type { MyApplication } from "@/types";
import { EventRow } from "./Calendar";
import { Login, Request, useEventToken } from "./Request";
import { when } from "./time";

export default function Applications() {
  const token = useEventToken();

  // Wait for the browser to check for a saved login before showing the sign-in link.
  if (token === undefined) return <TrailLoader />;

  if (!token) {
    return (
      <EmptyState>
        <p className="font-semibold text-[var(--text-primary)]">
          Your event application history is private.
        </p>
        <Login>Sign in to view applications</Login>
      </EmptyState>
    );
  }

  // The server uses the token to find this member's trips, newest application first.
  return (
    <Request<MyApplication[]> key={token} path="/applications/me" token={token}>
      {(records) =>
        records.length ? (
          <div className="grid gap-6 pt-14 md:grid-cols-2 lg:grid-cols-3">
            {records.map((row) => (
              <div key={row.id} className="flex flex-col gap-2">
                <p className="px-1 text-xs font-semibold text-[var(--text-muted)]">
                  Applied {when(row.created_at)} &middot; Sri Lanka
                </p>
                <div className="flex-1">
                  <EventRow event={row.event} status={row.status} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState>
            <p className="font-semibold text-[var(--text-primary)]">
              You haven&apos;t applied for any events yet.
            </p>
            <Link
              href="/events"
              className={buttonClasses({ variant: "primary", size: "sm" })}
            >
              Browse Upcoming Events
            </Link>
          </EmptyState>
        )
      }
    </Request>
  );
}
