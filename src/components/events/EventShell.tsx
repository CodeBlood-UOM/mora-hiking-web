import Link from "next/link";

// Event details, scheduling and application history share this link back to the calendar.
export default function EventShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-10">
      <Link className="mb-7 inline-block font-semibold text-forest hover:underline" href="/events">← All events</Link>
      {children}
    </main>
  );
}
