"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { HikeEvent, User } from "@/types";
import { EventRow, Icon, Load, useCurrentTime } from "./shared";
import { useEventToken } from "./session";
import styles from "./events.module.css";

export default function EventsPage() {
  const token = useEventToken();
  return (
    <>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <h1>Club events</h1>
          <p>Explore upcoming hikes, nature walks and training days.</p>
          {token && <AccountLinks key={token} token={token} />}
        </div>
      </header>
      <div className={styles.wrap}>
        <Load<HikeEvent[]> path="/events">{events => <Calendar events={events} />}</Load>
      </div>
    </>
  );
}

function AccountLinks({ token }: { token: string }) {
  const [admin, setAdmin] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    api<User>("/auth/me", { signal: controller.signal }, token)
      .then(user => setAdmin(user.role === "admin" && user.status === "active"))
      .catch(() => setAdmin(false));
    return () => controller.abort();
  }, [token]);
  return (
    <div className={styles.actions}>
      {admin && (
        <Link className={styles.primary} href="/events/new">
          <Icon name="plus" />Create event
        </Link>
      )}
      <Link className={styles.secondary} href="/events/applications">My applications</Link>
    </div>
  );
}

function Calendar({ events }: { events: HikeEvent[] }) {
  const [past, setPast] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const now = useCurrentTime();

  const categories = [...new Set(events.map(event => event.category).filter(Boolean))].sort();
  const matches = events.filter(event =>
    (Date.parse(event.event_date) <= now) === past &&
    (!category || event.category === category) &&
    [event.title, event.location].some(text => text?.toLowerCase().includes(query.trim().toLowerCase()))
  );
  if (past) matches.reverse();

  return (
    <>
      <div className={styles.tools}>
        <div className={styles.tabs} role="group" aria-label="Event dates">
          <button aria-pressed={!past} onClick={() => setPast(false)}>Upcoming</button>
          <button aria-pressed={past} onClick={() => setPast(true)}>Past events</button>
        </div>
        <label className={styles.search}>
          <Icon name="search" />
          <input type="search" placeholder="Search by name or place" aria-label="Search by name or place"
            value={query} onChange={event => setQuery(event.target.value)} />
        </label>
        <select aria-label="Category" value={category} onChange={event => setCategory(event.target.value)}>
          <option value="">All categories</option>
          {categories.map(value => <option key={value}>{value}</option>)}
        </select>
      </div>
      <div className={styles.count}>
        <span aria-live="polite">{matches.length} {matches.length === 1 ? "event" : "events"}</span>
        <span>All times in Sri Lanka</span>
      </div>
      {matches.length > 0 ? (
        <ul className={styles.list}>
          {matches.map(event => <EventRow key={event.id} event={event} />)}
        </ul>
      ) : (
        <div className={styles.notice}>
          {query || category ? (
            <>
              <h2>No matching events</h2>
              <button className={styles.secondary} onClick={() => { setQuery(""); setCategory(""); }}>
                Clear filters
              </button>
            </>
          ) : (
            <h2>{past ? "No past events yet" : "No upcoming events yet"}</h2>
          )}
        </div>
      )}
    </>
  );
}
