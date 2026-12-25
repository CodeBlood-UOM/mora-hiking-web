"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { api, ApiError } from "@/lib/api";
import type { EventAccess } from "@/types";
import Button from "@/components/ui/Button";

export const action = "inline-flex items-center justify-center rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-white hover:bg-deep";
export const textLink = "font-semibold text-forest underline underline-offset-4";

export function message(err: unknown) {
  return err instanceof ApiError ? err.message : "Could not reach the club server. Please try again.";
}

export function Login({ children }: { children: ReactNode }) {
  // Send the current path to the login page so the member can return here.
  const next = usePathname();
  return <Link className={action} href={{ pathname: "/login", query: { next } }}>{children}</Link>;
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
    api<T>(path, { signal: controller.signal, cache: "no-store" }, token)
      .then(data => { if (!controller.signal.aborted) setResult({ data }); })
      .catch(error => { if (!controller.signal.aborted) setResult({ error }); });
    return () => controller.abort();
  }, [path, token, attempt]);

  if (!result) return <p className="py-4 text-forest" role="status">Loading…</p>;
  if ("error" in result) {
    if (result.error instanceof ApiError && result.error.status === 401) {
      return signedOut ?? <Login>Log in again</Login>;
    }
    return (
      <div className="grid justify-items-start gap-3 py-4">
        <p role="alert" className="text-red-800">{message(result.error)}</p>
        <Button variant="outline" onClick={() => { setResult(null); setAttempt(attempt + 1); }}>
          Try again
        </Button>
      </div>
    );
  }
  return children(result.data);
}
