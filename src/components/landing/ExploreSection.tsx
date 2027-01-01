import { Card, EmptyState, SectionHeading } from "@/components/events/TrailUI";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { HikeEvent } from "@/types";

export default function ExploreSection({ events }: { events: HikeEvent[] }) {
  // Keep the first trip for each place so each destination links to its next event.
  const places = new Map<string, HikeEvent>();
  for (const event of events) {
    if (event.location && !places.has(event.location)) {
      places.set(event.location, event);
    }
  }

  return (
    <section id="explore" aria-label="Explore destinations">
      <SectionHeading
        eyebrow="Sri Lanka Trails"
        title="Explore Destinations"
      />

      {places.size > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from(places, ([place, event]) => (
            <Link
              key={place}
              href={`/events/${event.id}`}
              className="group block h-full"
            >
              <Card
                variant="glass"
                interactive
                className="flex h-full items-center gap-4 p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--event-icon-bg)] text-[var(--brand-accent-text)]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-base font-black text-[var(--text-primary)]">
                    {place}
                  </h3>
                  <p className="mt-0.5 truncate text-sm text-[var(--text-secondary)]">
                    {event.title}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-[var(--brand-accent-text)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState>
          <p>Destinations will appear here once upcoming trips are scheduled.</p>
        </EmptyState>
      )}
    </section>
  );
}
