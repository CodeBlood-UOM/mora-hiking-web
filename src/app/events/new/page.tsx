"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import type { HikeEvent } from "@/types";
import { AccountRequired } from "../session";
import { Back, errorMessage } from "../shared";
import styles from "../events.module.css";

export default function NewEvent() {
  return (
    <div className={styles.narrow}>
      <Back />
      <h1>Create event</h1>
      <div className={styles.panel}>
        <AccountRequired role="admin">{token => <EventForm token={token} />}</AccountRequired>
      </div>
    </div>
  );
}

function EventForm({ token }: { token: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const field = (name: string) => String(form.get(name) ?? "").trim();
    const start = new Date(`${field("date")}T${field("time")}+05:30`);

    if (!field("title") || !field("location") || !field("category")) {
      setError("Enter an event name, location and category.");
      return;
    }
    if (!(start.getTime() > Date.now())) {
      setError("Choose a future date and time in Sri Lanka.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      const created = await api<HikeEvent>("/events", {
        method: "POST",
        body: JSON.stringify({
          title: field("title"),
          location: field("location"),
          category: field("category"),
          description: field("description") || null,
          event_date: start.toISOString(),
        }),
      }, token);
      router.replace(`/events/${created.id}`);
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={submit} onChange={() => setError("")}>
      <label>Event name
        <input name="title" placeholder="Hanthana Sunrise Hike" maxLength={200} required />
      </label>
      <label>Location
        <input name="location" placeholder="Hanthana, Kandy" maxLength={200} required />
      </label>
      <label>Category
        <input name="category" list="categories" placeholder="Choose or enter a category"
          maxLength={50} required />
        <datalist id="categories">
          <option value="Hiking" />
          <option value="Nature" />
          <option value="Training" />
        </datalist>
      </label>
      <div className={styles.dates}>
        <label>Start date<input type="date" name="date" required /></label>
        <label>Time in Sri Lanka<input type="time" name="time" required /></label>
      </div>
      <label>Description (optional)
        <textarea name="description" rows={5} maxLength={5000}
          placeholder="Describe the route, meeting point and what to bring." />
      </label>
      <p>This event will appear on the public calendar immediately.</p>
      {error && <p role="alert">{error}</p>}
      <div className={styles.actions}>
        <button className={styles.primary} disabled={busy}>{busy ? "Creating…" : "Create event"}</button>
        <Link href="/events" className={styles.secondary}>Cancel</Link>
      </div>
    </form>
  );
}
