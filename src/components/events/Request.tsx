"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { api, ApiError } from "@/lib/api";
import type { EventAccess } from "@/types";
import { CloudOff, LogIn, RefreshCw } from "lucide-react";
import { TrailLoader } from "./TrailUI";
import Button from "@/components/ui/Button";

export const action = "trail-button";
export const textLink = "trail-link";

export function message(err: unknown) {
  return err instanceof ApiError ? err.message : "Could not reach the club server. Please try again.";
}

export function Login({ children }: { children: ReactNode }) {
  // Send the current path to the login page so the member can return here.
  const next = usePathname();
  return <Link className={action} href={{ pathname: "/login", query: { next } }}><LogIn />{children}</Link>;
}

// Read the login token saved by the club's sign-in page.
function readToken() {
  try {
    return sessionStorage.getItem("access_token") || localStorage.getItem("access_token");
  } catch {
    return null;
  }
}

function subscribe(update: () => void) {
  // Check for login changes in another tab or when this tab gets focus again.
  window.addEventListener("storage", update);
  window.addEventListener("focus", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("focus", update);
  };
}

export function useEventToken() {
  // We return undefined while checking and null when we find no token.
  return useSyncExternalStore(subscribe, readToken, () => undefined);
}

// Ask the server which buttons to show. It checks permission again on each write.
export function Account({ guest, children }: {
  guest: ReactNode;
  children: (token: string, admin: boolean) => ReactNode;
}) {
  const token = useEventToken();
  if (token === undefined) return <p role="status">Checking account…</p>;
  if (!token) return guest;
  return (
    <Request<EventAccess> key={token} path="/events/access" token={token} signedOut={guest}>
      {access => children(token, access.can_manage)}
    </Request>
  );
}

// This component handles loading and errors. Each page decides how to show the data.
export function Request<T>({ path, token, children, signedOut }: {
  path: string;
  token?: string;
  signedOut?: ReactNode;
  children: (value: T) => ReactNode;
}) {
  const [result, setResult] = useState<{ data: T } | { error: unknown } | null>(null);
  // Clicking Try again changes this number and runs the request again.
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // Cancel the old request when the user leaves or switches to another event.
    const controller = new AbortController();
    // Ask the server for fresh data so a new application can appear right away.
    api<T>(path, { signal: controller.signal, cache: "no-store" }, token)
      .then(data => { if (!controller.signal.aborted) setResult({ data }); })
      .catch(error => { if (!controller.signal.aborted) setResult({ error }); });
    return () => controller.abort();
  }, [path, token, attempt]);

  if (!result) return <TrailLoader />;
  if ("error" in result) {
    // A 401 means the server needs a valid login before it can share this data.
    if (result.error instanceof ApiError && result.error.status === 401) {
      return signedOut ?? <Login>Log in again</Login>;
    }
    return (
      <div className="trail-error">
        <CloudOff size={32} aria-hidden="true" />
        <p role="alert">{message(result.error)}</p>
        <Button variant="outline" onClick={() => { setResult(null); setAttempt(attempt + 1); }}>
          <RefreshCw /> Try again
        </Button>
      </div>
    );
  }
  return children(result.data);
}
