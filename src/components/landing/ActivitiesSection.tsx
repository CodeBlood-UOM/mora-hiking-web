import Link from "next/link";
import type { HikeEvent } from "@/types";
import { EventRow } from "@/components/events/Calendar";
import { textLink } from "@/components/events/Request";

export default function ActivitiesSection({ events }: { events: HikeEvent[] }) {
  // The list is already in date order, so the first three trips are the next to start.
  return (
    <section id="activities">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-3xl font-bold tracking-tight">Upcoming activities</h2>
        <Link href="/events" className={textLink}>All events →</Link>
      </div>
      <div className="grid gap-3">
        {events.length ? events.slice(0, 3).map(event => <EventRow key={event.id} event={event} />)
          : <p>No upcoming activities yet. Check back for new dates.</p>}
      </div>
    </section>
  );
}
