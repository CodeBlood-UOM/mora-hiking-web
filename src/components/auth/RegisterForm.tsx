"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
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
      errors.phone = "Enter a valid phone number (7–30 digits/symbols).";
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
      router.push(buildAuthHref("/login", { registered: true, next: validNext }));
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
    <Card className="mx-auto w-full max-w-md space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-earth">
          Mora Hiking Club
        </p>
        <h1 className="text-2xl font-bold text-deep">Create your account</h1>
        <p className="text-sm text-deep/70">
          Register as a member to join hikes, track applications, and earn achievements.
        </p>
      </div>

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
          id="register-full-name"
          label="Full name"
          type="text"
          autoComplete="name"
          placeholder="Kasun Perera"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={fieldErrors.fullName}
          disabled={submitting}
          required
        />

        <Input
          id="register-email"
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
          id="register-phone"
          label="Phone number (optional)"
          type="tel"
          autoComplete="tel"
          placeholder="077 123 4567"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={fieldErrors.phone}
          disabled={submitting}
        />

        <Input
          id="register-password"
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          disabled={submitting}
          required
        />

        <Input
          id="register-confirm-password"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={fieldErrors.confirmPassword}
          disabled={submitting}
          required
        />

        <Button type="submit" loading={submitting} className="w-full">
          Register
        </Button>
      </form>

      <p className="text-center text-sm text-deep/75">
        Already have an account?{" "}
        <Link href={loginHref} className="font-semibold text-forest hover:underline">
          Sign in
        </Link>
      </p>
    </Card>
  );
}
