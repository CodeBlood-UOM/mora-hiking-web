/* ============================================================================
 * MORA HIKING CLUB â€” STANDARDIZED GLASS LOGIN FORM
 * ----------------------------------------------------------------------------
 *
 * Features:
 * - Preserves validated internal ?next= redirect & ?registered=1 notice.
 * - Uses official MHC logo (Color in Light mode / White in Dark mode).
 * - Uses standardized <Input />, <Button />, and <Card variant="strong" />.
 * - Includes show/hide password toggle for better usability.
 * ============================================================================ */

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  Mail,
} from "lucide-react";
import Button, { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { useAuth } from "@/hooks/useAuth";
import {
  buildAuthHref,
  getSafeNextPath,
  getValidNextPath,
} from "@/lib/auth-redirect";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading: authLoading, login, logout } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const justRegistered = searchParams.get("registered") === "1";
  const validNext = getValidNextPath(searchParams.get("next"));
  const nextPath = getSafeNextPath(validNext);
  const registerHref = buildAuthHref("/register", { next: validNext });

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
        error instanceof Error
          ? error.message
          : "Unable to sign in. Please try again.";
      setServerError(message);
    } finally {
      setSubmitting(false);
    }
  }

  // Session loading state
  if (authLoading) {
    return (
      <Card
        variant="strong"
        className="mhc-fade-up flex items-center justify-center gap-3 py-12 text-center"
      >
        <Loader2
          className="h-5 w-5 animate-spin text-[#45AC32]"
          aria-hidden="true"
        />
        <p role="status" className="text-sm text-[var(--text-secondary)]">
          Checking your session...
        </p>
      </Card>
    );
  }

  // Already signed-in view
  if (user) {
    return (
      <Card variant="strong" className="mhc-fade-up space-y-6 p-6 sm:p-8">
        <div className="space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand-accent-text)]">
            Active Session
          </p>
          <h1 className="text-2xl font-black text-[var(--text-primary)]">
            You are signed in
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Signed in as{" "}
            <span className="font-bold text-[var(--text-primary)]">
              {user.full_name}
            </span>{" "}
            ({user.email}).
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={nextPath}
            className={`flex-1 ${buttonClasses({ variant: "primary" })}`}
          >
            Continue
          </Link>
          <Button variant="outline" onClick={logout}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign Out
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card variant="strong" className="mhc-fade-up space-y-6 p-6 sm:p-8">
      {/* Brand Header */}
      <div className="space-y-3 text-center">
        <div className="flex justify-center py-1">
          <Image
            src="/brand/logo-color.png"
            alt="Mora Hiking Club"
            width={1928}
            height={746}
            unoptimized
            className="h-11 w-auto object-contain dark:hidden"
          />
          <Image
            src="/brand/logo-white.png"
            alt="Mora Hiking Club"
            width={1928}
            height={746}
            unoptimized
            className="hidden h-11 w-auto object-contain dark:block"
          />
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-black tracking-tight text-[var(--text-primary)]">
            Welcome Back
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Sign in to manage your profile, events, and trail milestones.
          </p>
        </div>
      </div>

      {/* Registration Success Notice */}
      {justRegistered && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/12 px-4 py-3 text-sm text-emerald-900 dark:text-emerald-200"
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-[#45AC32]"
            aria-hidden="true"
          />
          <span>
            Account created successfully. Please sign in with your email and
            password.
          </span>
        </div>
      )}

      {/* Server Error Alert */}
      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/12 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300"
        >
          {serverError}
        </div>
      )}

      {/* Standardized Login Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          id="login-email"
          label="Email Address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          icon={<Mail className="h-4 w-4" />}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (fieldErrors.email) {
              setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }
          }}
          error={fieldErrors.email}
          disabled={submitting}
          required
        />

        <Input
          id="login-password"
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          placeholder="Enter your password"
          icon={<Lock className="h-4 w-4" />}
          rightSlot={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:text-[var(--text-primary)] cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          }
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            if (fieldErrors.password) {
              setFieldErrors((prev) => ({ ...prev, password: undefined }));
            }
          }}
          error={fieldErrors.password}
          disabled={submitting}
          required
        />

        <Button
          type="submit"
          loading={submitting}
          loadingText="Signing in..."
          className="mt-2 w-full"
          size="lg"
        >
          <LogIn className="h-4 w-4" aria-hidden="true" />
          <span>Sign In</span>
        </Button>
      </form>

      {/* Switch to Register */}
      <p className="border-t border-[var(--glass-border)] pt-5 text-center text-sm text-[var(--text-secondary)]">
        New to Mora Hiking Club?{" "}
        <Link
          href={registerHref}
          className="font-bold text-[var(--brand-accent-text)] hover:underline"
        >
          Create an account
        </Link>
      </p>
    </Card>
  );
}
