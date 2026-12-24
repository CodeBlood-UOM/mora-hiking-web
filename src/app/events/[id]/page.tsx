"use client";

import { Suspense, use } from "react";
import type { HikeEvent } from "@/types";
import { Applications, Apply } from "../application-status";
import { Back, Icon, Load, useCurrentTime, When } from "../shared";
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
        {closed ? <p>Applications are closed for this event.</p> : (
          <Applications next={`/events/${event.id}`}>
            {(records, token) => (
              <Apply id={event.id} token={token}
                applied={records.some(record => record.event.id === event.id)} />
            )}
          </Applications>
        )}
      </div>
    </article>
  );
}
