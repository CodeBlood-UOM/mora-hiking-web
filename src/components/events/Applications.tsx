"use client";

import { EmptyState, TrailLoader } from "./TrailUI";
import type { MyApplication } from "@/types";
import { EventRow } from "./Calendar";
import { Login, Request, useEventToken } from "./Request";
import { when } from "./time";

export default function Applications() {
  const token = useEventToken();
  // Wait for the browser to check for a saved login before showing the sign-in link.
  if (token === undefined) return <TrailLoader />;
  if (!token) return (
    <EmptyState>
      <p>Your application history is private.</p>
      <Login>Log in to view applications</Login>
    </EmptyState>
  );
  // The server uses the token to find this member's trips, newest application first.
  return (
    <Request<MyApplication[]> key={token} path="/applications/me" token={token}>
      {records => records.length ? (
        <div className="trail-grid">
          {records.map(row => (
            <div key={row.id}>
              <p className="event-applied">Applied {when(row.created_at)} · Sri Lanka</p>
              <EventRow event={row.event} status={row.status} />
            </div>
          ))}
        </div>
      ) : <EmptyState>You haven’t applied for any events yet.</EmptyState>}
    </Request>
  );
}
