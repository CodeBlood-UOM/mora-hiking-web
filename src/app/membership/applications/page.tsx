
import Link from "next/link";
import { SAMPLE_APPLICATIONS } from "@/lib/applications-data";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-LK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

function formatDateTime(date: string) {
  return new Intl.DateTimeFormat("en-LK", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(date));
}

export default function MyApplicationsPage() {
  return (
    <main className="min-h-screen bg-[#F7F8F6] px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-gray-500">
          <Link
            href="/membership"
            className="transition hover:text-[#0D6B43]"
          >
            Membership
          </Link>
          <span>/</span>
          <Link
            href="/membership/profile"
            className="transition hover:text-[#0D6B43]"
          >
            My Profile
          </Link>
          <span>/</span>
          <span className="font-medium text-[#24382E]">
            My Applications
          </span>
        </div>

        {/* Page heading */}
        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#0D6B43]">
            Your hiking journey
          </p>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-bold text-[#24382E] sm:text-4xl">
                My Applications
              </h1>
              <p className="mt-3 max-w-xl text-gray-600">
                Keep track of the hiking events you have applied to and
                stay updated on your upcoming adventures.
              </p>
            </div>

            <Link
              href="/membership/profile"
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#DCE4DD] bg-white px-5 py-3 text-sm font-semibold text-[#24382E] transition hover:border-[#0D6B43] hover:text-[#0D6B43]"
            >
              <span aria-hidden="true">←</span>
              Back to Profile
            </Link>
          </div>
        </div>

        {/* Application summary */}
        <div className="mb-8 rounded-2xl border border-[#E3E9E3] bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-500">
                Total applications
              </p>
              <p className="mt-1 text-3xl font-bold text-[#24382E]">
                {SAMPLE_APPLICATIONS.length}
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF2EC] text-xl text-[#0D6B43]">
              ✓
            </div>
          </div>
        </div>

        {/* Applications list */}
        <section aria-labelledby="applications-heading">
          <div className="mb-5 flex items-center justify-between">
            <h2
              id="applications-heading"
              className="text-xl font-bold text-[#24382E]"
            >
              Your event applications
            </h2>

            <span className="text-sm text-gray-500">
              {SAMPLE_APPLICATIONS.length}{" "}
              {SAMPLE_APPLICATIONS.length === 1
                ? "application"
                : "applications"}
            </span>
          </div>

          {SAMPLE_APPLICATIONS.length > 0 ? (
            <div className="space-y-5">
              {SAMPLE_APPLICATIONS.map((application) => (
                <article
                  key={application.id}
                  className="rounded-2xl border border-[#E3E9E3] bg-white p-6 shadow-sm transition hover:shadow-md sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-[#EAF2EC] px-3 py-1 text-xs font-semibold text-[#0D6B43]">
                          {application.event.category ?? "Hiking"}
                        </span>

                        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                          Applied
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-[#24382E]">
                        {application.event.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-gray-600">
                        {application.event.description}
                      </p>

                      <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Location
                          </p>
                          <p className="mt-1 font-medium text-gray-700">
                            {application.event.location ?? "Not specified"}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Event date
                          </p>
                          <p className="mt-1 font-medium text-gray-700">
                            {formatDate(application.event.event_date)}
                          </p>
                        </div>

                        <div className="sm:col-span-2">
                          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Application submitted
                          </p>
                          <p className="mt-1 font-medium text-gray-700">
                            {formatDateTime(application.created_at)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#CBD8CD] bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF2EC] text-2xl text-[#0D6B43]">
                ↗
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#24382E]">
                No applications yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                You haven&apos;t applied to any hiking events yet.
                Explore upcoming events and start your next adventure!
              </p>

              <Link
                href="/events"
                className="mt-6 inline-flex rounded-lg bg-[#0D6B43] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#095536]"
              >
                Explore Events
              </Link>
            </div>
          )}
        </section>

        {/* Information note */}
        <div className="mt-8 rounded-xl border border-[#E3E9E3] bg-[#EEF3EE] p-5">
          <p className="text-sm leading-6 text-[#43584A]">
            <span className="font-semibold">Note:</span>{" "}
            Your application status will be updated when the club&apos;s
            application management process is connected.
          </p>
        </div>

      </div>
    </main>
  );
}
