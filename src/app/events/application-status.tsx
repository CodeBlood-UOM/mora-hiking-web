"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { LoginLink, useEventToken } from "./session";
import { errorMessage, type Application } from "./shared";
import styles from "./events.module.css";

const origin = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

// The shared API helper discards status codes. These requests distinguish
// missing sessions (401) from an existing application or a closed event (409).
function request(path: string, token: string, options: RequestInit) {
  return fetch(`${origin}/api/v1${path}`, {
    ...options,
    cache: "no-store",
    headers: { Authorization: `Bearer ${token}` },
  });
}

type Props = {
  next: string;
  children: (records: Application[], token: string) => ReactNode;
};

export function Applications({ next, children }: Props) {
  const token = useEventToken();
  if (token === undefined) return <p role="status">Checking your account…</p>;
  if (!token) {
    return <LoginLink next={next}>{next === "/events/applications" ? "Log in to view applications" : "Log in to apply"}</LoginLink>;
  }
  return <History key={token} next={next} token={token}>{children}</History>;
}

function History({ next, token, children }: Props & { token: string }) {
  const [records, setRecords] = useState<Application[] | null>(null);
  const [expired, setExpired] = useState(false);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const response = await request("/applications/me", token, { signal: controller.signal });
      if (response.status === 401) {
        if (!controller.signal.aborted) setExpired(true);
        return;
      }
      if (!response.ok) throw new Error("Could not load your applications.");
      const data: Application[] = await response.json();
      if (!controller.signal.aborted) setRecords(data);
    }
    load().catch(err => {
      if (!controller.signal.aborted) setError(errorMessage(err));
    });
    return () => controller.abort();
  }, [token, attempt]);

  if (expired) return <LoginLink next={next}>Log in again</LoginLink>;
  if (error) return (
    <div className={styles.actions}>
      <p role="alert">{error}</p>
      <button className={styles.secondary} onClick={() => {
        setError("");
        setAttempt(attempt + 1);
      }}>Try again</button>
    </div>
  );
  if (!records) return <p role="status">Checking your applications…</p>;
  return children(records, token);
}

export function Apply({ id, token, applied }: { id: number; token: string; applied: boolean }) {
  const [state, setState] = useState<"ready" | "sending" | "sent" | "duplicate" | "expired" | "closed">("ready");
  const [error, setError] = useState("");

  async function apply() {
    if (state !== "ready") return;
    setState("sending");
    setError("");
    try {
      const result = await request(`/events/${id}/apply`, token, { method: "POST" });
      if (result.status === 401) return setState("expired");
      if (result.status === 409) {
        // Another tab may have applied after this page loaded.
        const latest = await request("/applications/me", token, {});
        if (latest.status === 401) return setState("expired");
        if (!latest.ok) throw new Error("Could not check your application. Please try again.");
        const records: Application[] = await latest.json();
        return setState(records.some(record => record.event.id === id) ? "duplicate" : "closed");
      }
      if (!result.ok) throw new Error("Could not submit your application. Please try again.");
      setState("sent");
    } catch (err) {
      setError(errorMessage(err));
      setState("ready");
    }
  }

  if (state === "expired") return <LoginLink next={`/events/${id}`}>Log in again</LoginLink>;
  if (state === "closed") return <p role="status">Applications are closed for this event.</p>;
  if (applied || state === "sent" || state === "duplicate") {
    return (
      <div className={styles.actions}>
        <p role="status">{state === "sent" ? "Application submitted." : "You’ve already applied for this event."}</p>
        <Link href="/events/applications" className={styles.textButton}>View my applications</Link>
      </div>
    );
  }
  return (
    <>
      {error && <p role="alert">{error}</p>}
      <button className={styles.primary} onClick={apply} disabled={state === "sending"}>
        {state === "sending" ? "Submitting…" : "Apply to join"}
      </button>
    </>
  );
}
