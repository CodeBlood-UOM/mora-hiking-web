/* ============================================================================
 * MORA HIKING CLUB â€” STANDARDIZED GLASS REGISTRATION FORM
 * ----------------------------------------------------------------------------
 *
 * Features:
 * - Validates full name, email, optional phone, password (>= 8 chars), and
 *   confirm password before calling POST /api/v1/auth/register.
 * - Preserves validated internal ?next= path when redirecting to /login.
 * - Uses official MHC logo (Color in Light mode / White in Dark mode).
 * - Uses standardized <Input />, <Button />, and <Card variant="strong" />.
 * ============================================================================ */

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  User as UserIcon,
  UserPlus,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { useAuth } from "@/hooks/useAuth";
import { buildAuthHref, getValidNextPath } from "@/lib/auth-redirect";

interface RegisterErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
}

export default function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { register } = useAuth();

  // Keep any validated internal "next" path when moving between register and login.
  const validNext = getValidNextPath(searchParams.get("next"));
  const loginHref = buildAuthHref("/login", { next: validNext });

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<RegisterErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Check every field before calling POST /api/v1/auth/register.
  function validate(): boolean {
    const errors: RegisterErrors = {};
    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 2) {
      errors.fullName = "Full name must be at least 2 characters.";
    }

    if (!cleanEmail) {
      errors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      errors.email = "Enter a valid email address.";
    }

    if (cleanPhone && !/^[0-9+\-\s()]{7,30}$/.test(cleanPhone)) {
      errors.phone = "Enter a valid phone number (7â€“30 digits/symbols).";
    }

    if (password.length < 8) {
      errors.password = "Password must be at least 8 characters.";
    }

    if (confirmPassword !== password) {
      errors.confirmPassword = "Passwords do not match.";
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
      await register({
        full_name: fullName.trim(),
        email: email.trim(),
        password,
        phone: phone.trim() || null,
      });
      router.push(
        buildAuthHref("/login", { registered: true, next: validNext })
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to create your account. Please try again.";
      setServerError(message);
    } finally {
      setSubmitting(false);
    }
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
            Join Mora Hiking Club
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Register as a member to join hikes, track applications, and earn
            verified trail points.
          </p>
        </div>
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/12 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300"
        >
          {serverError}
        </div>
      )}

      {/* Standardized Registration Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          id="register-full-name"
          label="Full Name"
          type="text"
          autoComplete="name"
          placeholder="Kasun Perera"
          icon={<UserIcon className="h-4 w-4" />}
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          error={fieldErrors.fullName}
          disabled={submitting}
          required
        />

        <Input
          id="register-email"
          label="Email Address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          icon={<Mail className="h-4 w-4" />}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={fieldErrors.email}
          disabled={submitting}
          required
        />

        <Input
          id="register-phone"
          label="Phone Number (Optional)"
          type="tel"
          autoComplete="tel"
          placeholder="+94 77 123 4567"
          icon={<Phone className="h-4 w-4" />}
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          error={fieldErrors.phone}
          disabled={submitting}
        />

        <Input
          id="register-password"
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="At least 8 characters"
          helperText="Use 8 or more characters for a strong account password."
          icon={<Lock className="h-4 w-4" />}
          rightSlot={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide passwords" : "Show passwords"}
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
          onChange={(event) => setPassword(event.target.value)}
          error={fieldErrors.password}
          disabled={submitting}
          required
        />

        <Input
          id="register-confirm-password"
          label="Confirm Password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Re-enter your password"
          icon={<Lock className="h-4 w-4" />}
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          error={fieldErrors.confirmPassword}
          disabled={submitting}
          required
        />

        <Button
          type="submit"
          loading={submitting}
          loadingText="Creating account..."
          className="mt-2 w-full"
          size="lg"
        >
          <UserPlus className="h-4 w-4" aria-hidden="true" />
          <span>Create Account</span>
        </Button>
      </form>

      <p className="border-t border-[var(--glass-border)] pt-5 text-center text-sm text-[var(--text-secondary)]">
        Already have an account?{" "}
        <Link
          href={loginHref}
          className="font-bold text-[var(--brand-accent-text)] hover:underline"
        >
          Sign in
        </Link>
      </p>
    </Card>
  );
}
