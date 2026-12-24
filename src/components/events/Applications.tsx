"use client";

import Card from "@/components/ui/Card";
import type { MyApplication } from "@/types";
import { EventRow } from "./Calendar";
import { Login, Request, useEventToken } from "./Request";
import { when } from "./time";

export default function Applications() {
  const token = useEventToken();
  if (token === undefined) return <p role="status">Checking account…</p>;
  if (!token) return <Login>Log in to view applications</Login>;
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
