"use client";

import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { api, ApiError } from "@/lib/api";
import { CAMPING, type EmergencyContact, type EventSession, type HikeEvent, type MyApplication } from "@/types";
import { Account, Login, message, Request, textLink } from "./Request";
import { AddContact, AddSession } from "./Forms";
import { useNow } from "./Calendar";
import { isOpen, when } from "./time";

function Apply({ id, token, applied }: { id: number; token: string; applied: boolean }) {
  // We use applied for a saved application and sent for one just made on this page.
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [expired, setExpired] = useState(false);
  const [error, setError] = useState("");

  async function submit() {
    // Ignore extra clicks while we wait for the server.
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await api<MyApplication>(`/events/${id}/apply`, { method: "POST" }, token);
      setSent(result.event.id === id);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) setExpired(true);
      else if (err instanceof ApiError && err.status === 409) {
        // A 409 can mean the trip is full, closed or already booked by this member.
        // Check the saved applications in case the member applied in another tab.
        const rows = await api<MyApplication[]>("/applications/me", { cache: "no-store" }, token)
          .catch(() => []);
        if (rows.some(row => row.event.id === id)) setSent(true);
        else setError(err.message);
      } else setError(message(err));
    } finally {
      setBusy(false);
    }
  }

  if (expired) return <Login>Log in again</Login>;
  if (applied || sent) return (
    <div className="flex flex-wrap items-center gap-4">
      <p role="status">{sent ? "Application submitted." : "You’ve already applied for this event."}</p>
      <Link className={textLink} href="/events/applications">My applications</Link>
    </div>
  );
  return (
    <div className="grid justify-items-start gap-3">
      {error && <p role="alert" className="text-red-800">{error}</p>}
      <Button loading={busy} onClick={submit}>Apply to join</Button>
    </div>
  );
}

function Contacts({ id, token, admin }: { id: number; token: string; admin: boolean }) {
  const [editing, setEditing] = useState(false);
  // Changing this key after a save reloads just the contact list.
  const [revision, setRevision] = useState(0);
  return (
    <div className="grid gap-5">
      <h2 className="text-2xl font-bold">Emergency contacts</h2>
      <Request<EmergencyContact[]> key={revision} token={token} path={`/events/${id}/emergency-contacts`}>
        {contacts => contacts.length ? contacts.map(contact => (
          <div className="border-l-4 border-earth pl-4" key={contact.kind + contact.id}>
            <p className="text-sm text-forest">{contact.role || "Hospital"}</p>
            <h3 className="font-bold">{contact.name}</h3>
            {contact.address && <p className="text-sm">{contact.address}</p>}
            {contact.phone && <a className={textLink} href={`tel:${contact.phone}`}>{contact.phone}</a>}
          </div>
        )) : <p>No emergency contacts listed yet.</p>}
      </Request>
      {admin && <>
        <Button variant="outline" onClick={() => setEditing(!editing)}>{editing ? "Cancel" : "Add contact"}</Button>
        {editing && <AddContact id={id} token={token} saved={() => {
          setRevision(revision + 1);
          setEditing(false);
        }} />}
      </>}
    </div>
  );
}

// Everyone can see the trip plan. An admin can add a session while the trip is open.
function Itinerary({ event, adminToken }: { event: HikeEvent; adminToken?: string }) {
  const [editing, setEditing] = useState(false);
  const [revision, setRevision] = useState(0);
  return (
    <Card className="grid content-start gap-5">
      <h2 className="text-2xl font-bold">Camping &amp; sessions</h2>
      <Request<EventSession[]> key={revision} path={`/events/${event.id}/sessions`}>
        {rows => rows.length ? rows.map(row => (
          <article key={row.session_id} className="border-l-4 border-earth pl-4">
            <p className="text-xs font-semibold tracking-wider text-forest uppercase">
              {row.session_type === CAMPING ? "Camping" : "Session"}
            </p>
            <h3 className="mt-1 text-lg font-bold">{row.session_title}</h3>
            <p>{row.location}</p>
            <p className="mt-2 text-sm">{when(row.start_datetime)}</p>
            {row.end_datetime && <p className="text-sm">Until {when(row.end_datetime)}</p>}
            <p className="mt-2 whitespace-pre-wrap">{row.description}</p>
          </article>
        )) : <p>No sessions or camping stays scheduled yet.</p>}
      </Request>
      {adminToken && <>
        <Button variant="outline" onClick={() => setEditing(!editing)}>{editing ? "Cancel" : "Add session"}</Button>
        {editing && <AddSession event={event} token={adminToken} saved={() => {
          setRevision(revision + 1);
          setEditing(false);
        }} />}
      </>}
    </Card>
  );
}

function Details({ event, token, admin = false }: { event: HikeEvent; token?: string; admin?: boolean }) {
  const now = useNow();
  // Only request personal application history for a signed-in user on an open trip.
  const open = isOpen(event, now);
  return (
    <article className="grid gap-6 wrap-anywhere">
      <Card>
        <p className="text-sm font-semibold tracking-widest text-forest uppercase">{event.category || "Club event"}</p>
        <h1 className="my-4 text-4xl font-bold tracking-tight sm:text-5xl">{event.title}</h1>
        <p className="font-semibold">{event.location || "Location to be confirmed"}</p>
        <p className="mt-2">{when(event.event_date)}{event.end_datetime && " — " + when(event.end_datetime)}</p>
        <p className="mt-1 text-sm text-forest">Sri Lanka time{event.max_participants && ` · Capacity ${event.max_participants}`}</p>
        {event.description && <p className="mt-5 whitespace-pre-wrap">{event.description}</p>}
        <div className="mt-6 border-t border-forest/15 pt-5">
          {!open ? <p>Applications are closed for this event.</p> : token ? (
            <Request<MyApplication[]> path="/applications/me" token={token}>
              {rows => <Apply id={event.id} token={token} applied={rows.some(row => row.event.id === event.id)} />}
            </Request>
          ) : <Login>Log in to apply</Login>}
        </div>
      </Card>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <Itinerary event={event} adminToken={admin && open ? token : undefined} />
        <Card>
          {token ? <Contacts id={event.id} token={token} admin={admin} /> : (
            <>
              <h2 className="mb-4 text-2xl font-bold">Emergency contacts</h2>
              <Login>Log in to view contacts</Login>
            </>
          )}
        </Card>
      </div>
    </article>
  );
}

export default function EventDetails({ id }: { id: string }) {
  // A valid event link ends in a positive whole number.
  if (!/^[1-9]\d*$/.test(id)) return <p role="alert">Event not found.</p>;
  // Guests can read the event and trip plan without requesting private phone numbers.
  return (
    <Request<HikeEvent> key={id} path={`/events/${id}`}>
      {event => (
        <Account guest={<Details event={event} />}>
          {(token, admin) => <Details event={event} token={token} admin={admin} />}
        </Account>
      )}
    </Request>
  );
}
