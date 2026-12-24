"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { useAuth } from "@/hooks/useAuth";

// Allow only safe in-app redirect paths after login.
function getSafeNextPath(nextParam: string | null): string {
  if (!nextParam || !nextParam.startsWith("/") || nextParam.startsWith("//")) {
    return "/membership/profile";
  }
  return nextParam;
}

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading: authLoading, login, logout } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const justRegistered = searchParams.get("registered") === "1";
  const nextPath = getSafeNextPath(searchParams.get("next"));

  // Validate required inputs before sending a network request.
  function validate(): boolean {
    const errors: { email?: string; password?: string } = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      errors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Enter a valid email address.";
    }

    if (!password) {
      errors.password = "Password is required.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    if (!validate()) return;

    setSubmitting(true);
    try {
      await login({ email: email.trim(), password });
      router.push(nextPath);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to sign in. Please try again.";
      setServerError(message);
    } finally {
      setSubmitting(false);
    }
  }

  if (authLoading) {
    return (
      <Card className="mx-auto w-full max-w-md text-center">
        <p role="status" className="text-sm text-deep/70">
          Checking your session...
        </p>
      </Card>
    );
  }

  if (user) {
    return (
      <Card className="mx-auto w-full max-w-md space-y-5">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-deep">You are signed in</h1>
          <p className="text-sm text-deep/70">
            Signed in as <span className="font-semibold text-deep">{user.full_name}</span> ({user.email}).
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={nextPath} className="flex-1">
            <Button className="w-full">Continue</Button>
          </Link>
          <Button variant="outline" onClick={logout}>
            Log out
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="mx-auto w-full max-w-md space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-earth">
          Mora Hiking Club
        </p>
        <h1 className="text-2xl font-bold text-deep">Welcome back</h1>
        <p className="text-sm text-deep/70">
          Sign in to manage your profile, events, and club activities.
        </p>
      </div>

      {justRegistered && (
        <div
          role="status"
          className="rounded-xl border border-forest/30 bg-forest/10 px-4 py-3 text-sm text-deep"
        >
          Account created successfully. Please sign in with your email and password.
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          id="login-email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors.email}
          disabled={submitting}
          required
        />

        <Input
          id="login-password"
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          disabled={submitting}
          required
        />

        <Button type="submit" loading={submitting} className="w-full">
          Sign in
        </Button>
      </form>

      <p className="text-center text-sm text-deep/75">
        New to Mora Hiking Club?{" "}
        <Link href="/register" className="font-semibold text-forest hover:underline">
          Create an account
        </Link>
      </p>
    </Card>
  );
}
