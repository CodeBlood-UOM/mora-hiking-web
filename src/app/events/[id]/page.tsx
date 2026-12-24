"use client";

import Link from "next/link";
import { Suspense, use, useState } from "react";
import { api } from "@/lib/api";
import type { HikeEvent } from "@/types";
import { AccountRequired } from "../session";
import { Back, errorMessage, Icon, Load, useCurrentTime, When, type Application } from "../shared";
import styles from "../events.module.css";

type Props = { params: Promise<{ id: string }> };

export default function EventPage({ params }: Props) {
  return (
    <div className={styles.narrow}>
      <Back />
      <Suspense fallback={<p>Loading event…</p>}>
        <EventDetails params={params} />
      </Suspense>
    </div>
  );
}

function EventDetails({ params }: Props) {
  const { id } = use(params);
  if (!/^[1-9]\d*$/.test(id)) return <p role="alert">Event not found.</p>;
  return (
    <Load<HikeEvent> key={id} path={`/events/${id}`}>
      {event => <Details event={event} />}
    </Load>
  );
}

function Details({ event }: { event: HikeEvent }) {
  const [applying, setApplying] = useState(false);
  const now = useCurrentTime();
  const closed = Date.parse(event.event_date) <= now;
  return (
    <article className={styles.panel}>
      <div className={styles.tags}><span>{event.category || "Club event"}</span></div>
      <h1>{event.title}</h1>
      <div className={styles.meta}>
        <span><Icon name="location" />{event.location || "Location to be confirmed"}</span>
        <span><Icon name="clock" /><When value={event.event_date} /> (Sri Lanka)</span>
      </div>
      {event.description && <p className={styles.description}>{event.description}</p>}
      <div className={styles.apply}>
        {closed ? <p>Applications are closed for this event.</p> : applying ? (
          <AccountRequired role="member">
            {token => (
              <Load<Application[]> path="/events/applications/me" token={token}>
                {records => <Apply token={token} id={event.id}
                  applied={records.some(record => record.event.id === event.id)} />}
              </Load>
            )}
          </AccountRequired>
        ) : (
          <button className={styles.primary} onClick={() => setApplying(true)}>Apply to join</button>
        )}
      </div>
    </article>
  );
}

function Apply({ id, token, applied }: { id: number; token: string; applied: boolean }) {
  const [sent, setSent] = useState(applied);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function apply() {
    setBusy(true);
    setError("");
    try {
      await api<Application>(`/events/${id}/apply`, { method: "POST" }, token);
      setSent(true);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return sent ? (
    <div className={styles.actions}>
      <p role="status">Application submitted.</p>
      <Link href="/events/applications" className={styles.textButton}>View my applications</Link>
    </div>
  ) : (
    <>
      {error && <p role="alert">{error}</p>}
      <button className={styles.primary} onClick={apply} disabled={busy}>
        {busy ? "Submitting…" : "Confirm application"}
      </button>
    </>
  );
}
