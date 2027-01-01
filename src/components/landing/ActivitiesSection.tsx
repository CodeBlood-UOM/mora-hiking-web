import { EmptyState, SectionHeading, buttonClasses } from "@/components/events/TrailUI";
import { ThemeToggle } from "@/components/events/EventShell";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EventRow } from "@/components/events/Calendar";
import type { HikeEvent } from "@/types";

export default function ActivitiesSection({ events }: { events: HikeEvent[] }) {
  // The list is already in date order, so the first three trips are the next to start.
  return (
    <section id="activities" aria-label="Upcoming activities">
      <SectionHeading eyebrow="On The Calendar" title="Upcoming Activities">
        <ThemeToggle />
        <Link
          href="/events"
          className={buttonClasses({ variant: "outline", size: "sm" })}
        >
          <span>All Events</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </SectionHeading>

      {events.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((event) => (
            <EventRow key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <EmptyState>
          <p>No upcoming activities yet. Check back soon for new trail dates.</p>
        </EmptyState>
      )}
    </section>
  );
}
