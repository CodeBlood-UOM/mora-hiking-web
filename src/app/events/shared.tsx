"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { api } from "@/lib/api";
import type { HikeEvent } from "@/types";
import styles from "./events.module.css";

export type Application = { id: number; status: string; event: HikeEvent; created_at: string };

export function useCurrentTime() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

export function errorMessage(error: unknown) {
  if (error instanceof TypeError) return "Could not reach the club server. Check your connection and try again.";
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

export function Load<T>({ path, token, children }: {
  path: string;
  token?: string;
  children: (data: T) => ReactNode;
}) {
  const [attempt, setAttempt] = useState(0);
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    api<T>(path, { signal: controller.signal, cache: "no-store" }, token)
      .then((value) => { if (!controller.signal.aborted) setData(value); })
      .catch((err) => { if (!controller.signal.aborted) setError(errorMessage(err)); });
    return () => controller.abort();
  }, [path, token, attempt]);

  if (error) {
    return (
      <div className={styles.notice}>
        <p role="alert">{error}</p>
        <button className={styles.secondary} onClick={() => {
          setError("");
          setAttempt(attempt + 1);
        }}>Try again</button>
      </div>
    );
  }
  if (data === null) return <p className={styles.notice} role="status">Loading…</p>;
  return children(data);
}

const zone = "Asia/Colombo";
const date = new Intl.DateTimeFormat("en-GB", { timeZone: zone, day: "2-digit", month: "short", year: "numeric" });
const time = new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "numeric", minute: "2-digit", hour12: true });
const weekday = new Intl.DateTimeFormat("en-GB", { timeZone: zone, weekday: "long" });

export function When({ value }: { value: string }) {
  const start = new Date(value);
  return <time dateTime={value}>{weekday.format(start)}, {date.format(start)} · {time.format(start)}</time>;
}

export function Back() {
  return <Link className={styles.back} href="/events">← All events</Link>;
}

const icons = {
  location: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0Z",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  plus: "M5 12h14M12 5v14",
};

export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

export function EventRow({ event, status }: { event: HikeEvent; status?: string }) {
  const start = new Date(event.event_date);
  const [day, month, year] = date.format(start).split(" ");
  return (
    <li>
      <Link className={styles.row} href={`/events/${event.id}`}>
        <time dateTime={event.event_date} className={styles.date}>
          {month}<strong>{day}</strong>{year}
        </time>
        <div className={styles.summary}>
          <div className={styles.tags}>
            <span>{event.category || "Club event"}</span>
            {status && <span>{status}</span>}
          </div>
          <h2>{event.title}</h2>
          <div className={styles.meta}>
            <span><Icon name="location" />{event.location || "Location to be confirmed"}</span>
            <span><Icon name="clock" />{weekday.format(start)} · {time.format(start)}</span>
          </div>
        </div>
        <span className={styles.arrow}><Icon name="arrow" /></span>
      </Link>
    </li>
  );
}
