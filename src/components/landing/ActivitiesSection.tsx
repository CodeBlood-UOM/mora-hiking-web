import { ArrowRight } from "lucide-react";
import { EmptyState, SectionHeading } from "@/components/events/TrailUI";
import Link from "next/link";
import type { HikeEvent } from "@/types";
import { EventRow } from "@/components/events/Calendar";
import { textLink } from "@/components/events/Request";

export default function ActivitiesSection({ events }: { events: HikeEvent[] }) {
  // The list is already in date order, so the first three trips are the next to start.
  return (
    <section id="activities">
      <SectionHeading title="Upcoming activities">
        <Link href="/events" className={textLink}>All events <ArrowRight /></Link>
      </SectionHeading>
      <div className="trail-grid">
        {events.length ? events.slice(0, 3).map(event => <EventRow key={event.id} event={event} />)
          : <EmptyState>No upcoming activities yet. Check back for new dates.</EmptyState>}
      </div>
    </section>
  );
}
