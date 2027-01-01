import { Suspense } from "react";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-cream px-4 py-12">
      <Suspense
        fallback={
          <p role="status" className="text-sm text-deep/70">
            Loading registration form...
          </p>
        }
      >
        <RegisterForm />
      </Suspense>
    </main>
  );
}
