"use client";

import Link from "next/link";
import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import type { User } from "@/types";
import { Load } from "./shared";
import styles from "./events.module.css";

// Read the club's bearer token without managing passwords or writing to storage.
// Replace this adapter with the team's useAuth hook when it is available on main.
function readToken() {
  try {
    return sessionStorage.getItem("access_token") || localStorage.getItem("access_token") || null;
  } catch {
    return null;
  }
}

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("focus", update);
  window.addEventListener("pageshow", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("focus", update);
    window.removeEventListener("pageshow", update);
  };
}

const Token = createContext<string | null | undefined>(undefined);

export function EventSession({ children }: { children: ReactNode }) {
  const token = useSyncExternalStore(subscribe, readToken, () => undefined);
  return <Token.Provider value={token}>{children}</Token.Provider>;
}

export function useEventToken() {
  return useContext(Token);
}

export function LoginLink({ next, children }: { next: string; children: ReactNode }) {
  return (
    <Link className={styles.primary} href={{ pathname: "/login", query: { next } }}>
      {children}
    </Link>
  );
}

export function AdminRequired({ children }: { children: (token: string) => ReactNode }) {
  const token = useEventToken();
  if (token === undefined) return <p role="status">Checking account…</p>;
  if (!token) return <LoginLink next="/events/new">Sign in as admin</LoginLink>;
  return (
    <Load<User> key={token} path="/auth/me" token={token}>
      {user => user.status === "active" && user.role === "admin" ? children(token) : (
        <p role="alert">Only active admins can create events.</p>
      )}
    </Load>
  );
}
