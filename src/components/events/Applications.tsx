"use client";

import Card from "@/components/ui/Card";
import type { MyApplication } from "@/types";
import { EventRow } from "./Calendar";
import { Login, Request, useEventToken } from "./Request";
import { when } from "./time";

export default function Applications() {
  const token = useEventToken();
  // Wait for the browser to check for a saved login before showing the sign-in link.
  if (token === undefined) return <p role="status">Checking account…</p>;
  if (!token) return <Login>Log in to view applications</Login>;
  // The server uses the token to find this member's trips, newest application first.
  return (
    <Request<MyApplication[]> key={token} path="/applications/me" token={token}>
      {records => records.length ? (
        <div className="grid gap-6">
          {records.map(row => (
            <div key={row.id}>
              <p className="mb-2 text-sm text-forest">Applied {when(row.created_at)} · Sri Lanka</p>
              <EventRow event={row.event} status={row.status} />
            </div>
          ))}
        </div>
      ) : <Card>You haven’t applied for any events yet.</Card>}
    </Request>
  );
}
