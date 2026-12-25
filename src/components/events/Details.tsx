"use client";

import { CalendarDays, CheckCircle2, MapPin, PhoneCall, Plus, TentTree, UsersRound } from "lucide-react";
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
      // The URL tells the server which trip to join. The login token tells it who is applying.
      const result = await api<MyApplication>(`/events/${id}/apply`, { method: "POST" }, token);
      // Show success only after the server confirms this trip's ID.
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
      <p className="trip-meta" role="status"><CheckCircle2 />{sent ? "Application submitted." : "You’ve already applied for this event."}</p>
      <Link className={textLink} href="/events/applications">My applications</Link>
    </div>
  );
  return (
    <div className="grid justify-items-start gap-3">
      {error && <p role="alert" className="trip-warning">{error}</p>}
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
      <h2><PhoneCall />Emergency contacts</h2>
      <Request<EmergencyContact[]> key={revision} token={token} path={`/events/${id}/emergency-contacts`}>
        {contacts => contacts.length ? contacts.map(contact => (
          <div className="trip-stop" key={contact.kind + contact.id}>
            <p className="trip-label">{contact.role || "Hospital"}</p>
            <h3 className="font-bold">{contact.name}</h3>
            {contact.address && <p className="trip-note">{contact.address}</p>}
            {contact.phone && <a className={textLink} href={`tel:${contact.phone}`}>{contact.phone}</a>}
          </div>
        )) : <p>No emergency contacts listed yet.</p>}
      </Request>
      {admin && <>
        <Button variant="outline" onClick={() => setEditing(!editing)}>{!editing && <Plus />}{editing ? "Cancel" : "Add contact"}</Button>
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
  // After a save, a new key makes Request fetch the updated trip plan.
  const [revision, setRevision] = useState(0);
  return (
    <Card className="trip-panel grid content-start gap-5">
      <h2><TentTree />Camping &amp; sessions</h2>
      <Request<EventSession[]> key={revision} path={`/events/${event.id}/sessions`}>
        {rows => rows.length ? rows.map(row => (
          <article key={row.session_id} className="trip-stop">
            <p className="trip-label">
              {row.session_type === CAMPING ? "Camping" : "Session"}
            </p>
            <h3 className="mt-1 text-lg font-bold">{row.session_title}</h3>
            <p>{row.location}</p>
            <p className="trip-note">{when(row.start_datetime)}</p>
            {row.end_datetime && <p className="trip-note">Until {when(row.end_datetime)}</p>}
            <p className="mt-2 whitespace-pre-wrap">{row.description}</p>
          </article>
        )) : <p>No sessions or camping stays scheduled yet.</p>}
      </Request>
      {adminToken && <>
        <Button variant="outline" onClick={() => setEditing(!editing)}>{!editing && <Plus />}{editing ? "Cancel" : "Add session"}</Button>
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
    <article className="trip-detail">
      <Card className="trip-panel">
        <p className="trail-kicker">{event.category || "Club event"}</p>
        <h2 className="trip-name">{event.title}</h2>
        <div className="trip-facts">
          <div><MapPin /><p><span>Location</span>{event.location || "Location to be confirmed"}</p></div>
          <div><CalendarDays /><p><span>Sri Lanka time</span>{when(event.event_date)}{event.end_datetime && " — " + when(event.end_datetime)}</p></div>
          {event.max_participants && <div><UsersRound /><p><span>Capacity</span>{event.max_participants}</p></div>}
        </div>
        {event.description && <p className="mt-5 whitespace-pre-wrap">{event.description}</p>}
        <div className="trip-apply">
          {!open ? <p>Applications are closed for this event.</p> : token ? (
            <Request<MyApplication[]> path="/applications/me" token={token}>
              {rows => <Apply id={event.id} token={token} applied={rows.some(row => row.event.id === event.id)} />}
            </Request>
          ) : <Login>Log in to apply</Login>}
        </div>
      </Card>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <Itinerary event={event} adminToken={admin && open ? token : undefined} />
        <Card className="trip-panel">
          {token ? <Contacts id={event.id} token={token} admin={admin} /> : (
            <>
              <h2 className="mb-4"><PhoneCall />Emergency contacts</h2>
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
