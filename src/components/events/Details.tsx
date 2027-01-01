"use client";

import { Badge, Button, Card } from "./TrailUI";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  MapPin,
  PhoneCall,
  Plus,
  TentTree,
  UsersRound,
} from "lucide-react";
import { api, ApiError } from "@/lib/api";
import {
  CAMPING,
  type EmergencyContact,
  type EventSession,
  type HikeEvent,
  type MyApplication,
} from "@/types";
import { useNow } from "./Calendar";
import { destinationPhoto } from "./destinationPhotos";
import { sampleTrips, type SampleTrip } from "./sampleTrips";
import { AddContact, AddSession } from "./Forms";
import { Account, Login, message, Request, textLink } from "./Request";
import { isOpen, when } from "./time";

function Apply({
  id,
  token,
  applied,
}: {
  id: number;
  token: string;
  applied: boolean;
}) {
  // applied comes from the member's history. sent tracks a submission on this page.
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
      const result = await api<MyApplication>(
        `/events/${id}/apply`,
        { method: "POST" },
        token
      );
      setSent(result.event.id === id);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setExpired(true);
      } else if (err instanceof ApiError && err.status === 409) {
        // A trip can be full or closed. Check whether the member applied in another tab
        // before showing the conflict as an error.
        const rows = await api<MyApplication[]>(
          "/applications/me",
          { cache: "no-store" },
          token
        ).catch(() => []);
        if (rows.some((row) => row.event.id === id)) setSent(true);
        else setError(err.message);
      } else {
        setError(message(err));
      }
    } finally {
      setBusy(false);
    }
  }

  if (expired) return <Login>Sign in again</Login>;

  if (applied || sent) {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <p
          role="status"
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/12 px-4 py-2.5 text-sm font-bold text-[var(--event-success)]"
        >
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-[#45AC32]"
            aria-hidden="true"
          />
          <span>
            {sent
              ? "Application submitted successfully!"
              : "You have already applied for this event."}
          </span>
        </p>
        <Link className={textLink} href="/events/applications">
          View my applications &rarr;
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/12 px-4 py-3 text-sm font-medium text-[var(--event-danger)]"
        >
          {error}
        </p>
      )}
      <Button
        loading={busy}
        loadingText="Submitting application..."
        onClick={submit}
      >
        Apply to Join Event
      </Button>
    </div>
  );
}

function Contacts({
  id,
  token,
  admin,
}: {
  id: number;
  token: string;
  admin: boolean;
}) {
  const [editing, setEditing] = useState(false);
  // Changing this key after a save reloads just the contact list.
  const [revision, setRevision] = useState(0);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2.5">
        <PhoneCall className="h-5 w-5 text-[#45AC32]" aria-hidden="true" />
        <h2 className="text-xl font-black text-[var(--text-primary)]">
          Emergency Contacts
        </h2>
      </div>

      <Request<EmergencyContact[]>
        key={revision}
        token={token}
        path={`/events/${id}/emergency-contacts`}
      >
        {(contacts) =>
          contacts.length ? (
            <div className="space-y-4">
              {contacts.map((contact) => (
                <div
                  key={`${contact.kind}-${contact.id}`}
                  className="border-l-2 border-[#45AC32] pl-4"
                >
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-accent-text)]">
                    {contact.role || "Hospital"}
                  </p>
                  <h3 className="mt-0.5 text-base font-bold text-[var(--text-primary)]">
                    {contact.name}
                  </h3>
                  {contact.address && (
                    <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                      {contact.address}
                    </p>
                  )}
                  {contact.phone && (
                    <a
                      className={`${textLink} mt-1`}
                      href={`tel:${contact.phone}`}
                    >
                      {contact.phone}
                    </a>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[var(--text-secondary)]">
              No emergency contacts listed yet.
            </p>
          )
        }
      </Request>

      {admin && (
        <div className="space-y-4 border-t border-[var(--glass-border)] pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setEditing((prev) => !prev)}
          >
            {!editing && <Plus className="h-4 w-4" aria-hidden="true" />}
            <span>{editing ? "Cancel" : "Add Contact"}</span>
          </Button>

          {editing && (
            <AddContact
              id={id}
              token={token}
              saved={() => {
                setRevision((prev) => prev + 1);
                setEditing(false);
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}

// Everyone can see the trip plan. An admin can add a session while the trip is open.
function Itinerary({
  event,
  adminToken,
}: {
  event: HikeEvent;
  adminToken?: string;
}) {
  const [editing, setEditing] = useState(false);
  const [revision, setRevision] = useState(0);

  return (
    <Card variant="glass" className="space-y-5 p-6 sm:p-7">
      <div className="flex items-center gap-2.5">
        <TentTree className="h-5 w-5 text-[#45AC32]" aria-hidden="true" />
        <h2 className="text-xl font-black text-[var(--text-primary)]">
          Camping &amp; Sessions
        </h2>
      </div>

      <Request<EventSession[]>
        key={revision}
        path={`/events/${event.id}/sessions`}
      >
        {(rows) =>
          rows.length ? (
            <div className="space-y-5">
              {rows.map((row) => (
                <article
                  key={row.session_id}
                  className="border-l-2 border-[#45AC32] pl-4"
                >
                  <Badge tone={row.session_type === CAMPING ? "earth" : "brand"}>
                    {row.session_type === CAMPING ? "Camping" : "Session"}
                  </Badge>
                  <h3 className="mt-2 text-base font-extrabold text-[var(--text-primary)]">
                    {row.session_title}
                  </h3>
                  {row.location && (
                    <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                      {row.location}
                    </p>
                  )}
                  <p className="mt-1 text-xs font-semibold text-[var(--text-muted)]">
                    {when(row.start_datetime)}
                    {row.end_datetime ? ` — ${when(row.end_datetime)}` : ""}
                  </p>
                  {row.description && (
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--text-secondary)]">
                      {row.description}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[var(--text-secondary)]">
              No sessions or camping stays scheduled yet.
            </p>
          )
        }
      </Request>

      {adminToken && (
        <div className="space-y-4 border-t border-[var(--glass-border)] pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setEditing((prev) => !prev)}
          >
            {!editing && <Plus className="h-4 w-4" aria-hidden="true" />}
            <span>{editing ? "Cancel" : "Add Session"}</span>
          </Button>

          {editing && (
            <AddSession
              event={event}
              token={adminToken}
              saved={() => {
                setRevision((prev) => prev + 1);
                setEditing(false);
              }}
            />
          )}
        </div>
      )}
    </Card>
  );
}

function Details({
  event,
  token,
  admin = false,
}: {
  event: HikeEvent | SampleTrip;
  token?: string;
  admin?: boolean;
}) {
  const now = useNow();
  // Only request personal application history for a signed-in user on an open trip.
  const open = !("stops" in event) && isOpen(event, now);
  const photo = destinationPhoto(event);

  return (
    <article className="space-y-6">
      {/* Main Event Overview Glass Card */}
      <Card variant="strong" className="space-y-6 p-6 sm:p-9">
        <div className="space-y-3">
          <Badge tone="brand">{event.category || "Club Event"}</Badge>
          <h2 className="text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {event.title}
          </h2>
        </div>

        {photo && (
          <figure className="space-y-2">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl sm:aspect-[5/2]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading="eager"
                sizes="(min-width: 1280px) 1120px, 94vw"
                className="object-cover"
                style={{ objectPosition: photo.position }}
              />
            </div>
            <figcaption className="text-xs leading-relaxed text-[var(--text-muted)]">
              Destination photo by{" "}
              <a className="underline" href={photo.source}>{photo.author}</a>
              {" · Wikimedia Commons · "}
              <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">
                CC BY-SA 4.0
              </a>
              {" · Cropped to fit"}
            </figcaption>
          </figure>
        )}

        {/* Key Logistics Grid */}
        <div className={event.max_participants ? "grid gap-4 sm:grid-cols-3" : "grid gap-4 sm:grid-cols-2"}>
          <div className="flex items-start gap-3 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)]/70 p-4">
            <MapPin
              className="mt-0.5 h-5 w-5 shrink-0 text-[#45AC32]"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Location
              </p>
              <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                {event.location || "To be confirmed"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)]/70 p-4">
            <CalendarDays
              className="mt-0.5 h-5 w-5 shrink-0 text-[#45AC32]"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Sri Lanka Time
              </p>
              <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                {when(event.event_date)}
                {event.end_datetime ? ` — ${when(event.end_datetime)}` : ""}
              </p>
            </div>
          </div>

          {event.max_participants && (
            <div className="flex items-start gap-3 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)]/70 p-4">
              <UsersRound
                className="mt-0.5 h-5 w-5 shrink-0 text-[#45AC32]"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Capacity
                </p>
                <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                  {event.max_participants} participants
                </p>
              </div>
            </div>
          )}
        </div>

        {event.description && (
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {event.description}
          </p>
        )}

        {/* Application Action Footer */}
        <div className="border-t border-[var(--glass-border)] pt-6">
          {"stops" in event || !open ? (
            <p className="text-sm font-semibold text-[var(--text-muted)]">
              Applications are closed for this event.
            </p>
          ) : token ? (
            <Request<MyApplication[]> path="/applications/me" token={token}>
              {(rows) => (
                <Apply
                  id={event.id}
                  token={token}
                  applied={rows.some((row) => row.event.id === event.id)}
                />
              )}
            </Request>
          ) : (
            <Login>Sign in to apply</Login>
          )}
        </div>
      </Card>

      {"stops" in event ? (
        <Card variant="glass" className="space-y-4 p-6">
          <h2 className="text-xl font-black">Sample itinerary</h2>
          {event.stops.map((stop, index) => (
            <div key={stop} className="border-l-2 border-[#45AC32] pl-4">
              <h3 className="font-bold">{stop}</h3>
              <p className="text-sm text-[var(--text-muted)]">
                {when(index === 0 ? event.event_date : event.midpoint)}
              </p>
            </div>
          ))}
          <Link href="/events?tab=past" className={textLink}>Back to Past Events</Link>
        </Card>
      ) : (
        <div className="grid items-start gap-6 md:grid-cols-2">
          <Itinerary event={event} adminToken={admin && open ? token : undefined} />

          <Card variant="glass" className="p-6 sm:p-7">
            {token ? (
              <Contacts id={event.id} token={token} admin={admin} />
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <PhoneCall
                    className="h-5 w-5 text-[#45AC32]"
                    aria-hidden="true"
                  />
                  <h2 className="text-xl font-black text-[var(--text-primary)]">
                    Emergency Contacts
                  </h2>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">
                  For member privacy, sign in to view trail leader and hospital
                  contact numbers.
                </p>
                <Login>Sign in to view contacts</Login>
              </div>
            )}
          </Card>
        </div>
      )}
    </article>
  );
}

export default function EventDetails({ id }: { id: string }) {
  const sample = sampleTrips.find((trip) => trip.id === id);
  if (sample) return <Details event={sample} />;

  // A valid event link ends in a positive whole number.
  if (!/^[1-9]\d*$/.test(id)) {
    return (
      <Card variant="strong" className="py-10 text-center">
        <p role="alert" className="text-sm font-semibold text-[var(--event-danger)]">
          Event not found.
        </p>
      </Card>
    );
  }

  // Guests can read the event and trip plan without requesting private phone numbers.
  return (
    <Request<HikeEvent> key={id} path={`/events/${id}`}>
      {(event) => (
        <Account guest={<Details event={event} />}>
          {(token, admin) => (
            <Details event={event} token={token} admin={admin} />
          )}
        </Account>
      )}
    </Request>
  );
}
