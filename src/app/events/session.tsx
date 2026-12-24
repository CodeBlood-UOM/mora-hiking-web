"use client";

import { createContext, useContext, useState, type FormEvent, type ReactNode } from "react";
import { api } from "@/lib/api";
import type { User } from "@/types";
import { errorMessage } from "./shared";
import styles from "./events.module.css";

type Session = { token: string; user: User };
const SessionContext = createContext<{
  session: Session | null;
  setSession: (next: Session | null) => void;
} | null>(null);

// Keep the login only in memory across event pages until the shared auth provider lands.
export function EventSession({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  return (
    <SessionContext.Provider value={{ session, setSession }}>
      {session && (
        <div className={styles.account}>
          <span>{session.user.full_name}</span>
          <button type="button" onClick={() => setSession(null)}>Sign out</button>
        </div>
      )}
      {children}
    </SessionContext.Provider>
  );
}

export function AccountRequired({
  role, children,
}: {
  role: User["role"];
  children: (token: string) => ReactNode;
}) {
  const { session, setSession } = useContext(SessionContext)!;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (session) {
    if (session.user.status !== "active" || session.user.role !== role) {
      return (
        <p role="alert">
          An active {role} account is required.{" "}
          <button type="button" className={styles.textButton} onClick={() => setSession(null)}>
            Switch account
          </button>
        </p>
      );
    }
    return children(session.token);
  }

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const result = await api<{ access_token: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
      });
      const user = await api<User>("/auth/me", {}, result.access_token);
      setSession({ token: result.access_token, user });
    } catch (err) {
      setError(err instanceof Error && err.message === "Not Found"
        ? "Club sign-in is unavailable. The server needs the club authentication routes."
        : errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={signIn}>
      <h2>{role === "admin" ? "Admin sign-in" : "Member sign-in"}</h2>
      <label>Email address
        <input type="email" name="email" autoComplete="username" required />
      </label>
      <label>Password
        <input type="password" name="password" autoComplete="current-password" required />
      </label>
      {error && <p role="alert">{error}</p>}
      <button className={styles.primary} disabled={busy}>
        {busy ? "Signing in…" : "Sign in to continue"}
      </button>
    </form>
  );
}
