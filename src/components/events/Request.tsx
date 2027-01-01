"use client";

import { Button, Card, TrailLoader, buttonClasses } from "./TrailUI";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { CloudOff, LogIn, RefreshCw } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import type { EventAccess } from "@/types";

export const textLink =
  "inline-flex items-center gap-1.5 text-sm font-bold text-[var(--brand-accent-text)] transition hover:underline";

export function message(err: unknown) {
  return err instanceof ApiError
    ? err.message
    : "Could not reach the club server. Please try again.";
}

export function Login({ children }: { children: ReactNode }) {
  // Send the current path to /login so the member returns straight to this event.
  const next = usePathname();
  return (
    <Link
      className={buttonClasses({ variant: "primary", size: "md" })}
      href={{ pathname: "/login", query: { next } }}
    >
      <LogIn className="h-4 w-4" aria-hidden="true" />
      <span>{children}</span>
    </Link>
  );
}

// Read the Bearer token saved by AuthProvider.
function readToken() {
  try {
    return (
      window.sessionStorage.getItem("access_token") ||
      window.localStorage.getItem("access_token")
    );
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
  // Returns undefined during SSR / initial mount, null when signed out, or the token.
  return useSyncExternalStore(subscribe, readToken, () => undefined);
}

// Ask the server which buttons to show. It checks permission again on each write.
export function Account({
  guest,
  children,
}: {
  guest: ReactNode;
  children: (token: string, admin: boolean) => ReactNode;
}) {
  const token = useEventToken();
  if (token === undefined) {
    return (
      <p role="status" className="text-xs font-medium opacity-80">
        Checking account...
      </p>
    );
  }
  if (!token) return guest;
  return (
    <Request<EventAccess>
      key={token}
      path="/events/access"
      token={token}
      signedOut={guest}
    >
      {(access) => children(token, access.can_manage)}
    </Request>
  );
}

// This component handles loading and errors. Each page decides how to show the data.
export function Request<T>({
  path,
  token,
  children,
  signedOut,
}: {
  path: string;
  token?: string;
  signedOut?: ReactNode;
  children: (value: T) => ReactNode;
}) {
  const [result, setResult] = useState<{ data: T } | { error: unknown } | null>(
    null
  );
  // Clicking Try Again changes this number and runs the request again.
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // Cancel the old request when the user leaves or switches to another event.
    const controller = new AbortController();
    api<T>(path, { signal: controller.signal, cache: "no-store" }, token)
      .then((data) => {
        if (!controller.signal.aborted) setResult({ data });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ error });
      });
    return () => controller.abort();
  }, [path, token, attempt]);

  if (!result) return <TrailLoader />;

  if ("error" in result) {
    if (result.error instanceof ApiError && result.error.status === 401) {
      return signedOut ?? <Login>Sign in again</Login>;
    }
    return (
      <Card
        variant="strong"
        className="flex flex-col items-center gap-4 px-6 py-12 text-center"
      >
        <CloudOff
          className="h-9 w-9 text-[var(--event-danger)]"
          aria-hidden="true"
        />
        <p role="alert" className="text-sm font-semibold text-[var(--text-primary)]">
          {message(result.error)}
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setResult(null);
            setAttempt((n) => n + 1);
          }}
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Try Again
        </Button>
      </Card>
    );
  }

  return children(result.data);
}
