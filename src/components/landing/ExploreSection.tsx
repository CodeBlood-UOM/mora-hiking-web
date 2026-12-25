import { ArrowUpRight, MapPin } from "lucide-react";
import { EmptyState, SectionHeading } from "@/components/events/TrailUI";
import Link from "next/link";
import Card from "@/components/ui/Card";
import type { HikeEvent } from "@/types";

export default function ExploreSection({ events }: { events: HikeEvent[] }) {
  // Keep the first trip for each place so each destination links to its next event.
  const places = new Map<string, HikeEvent>();
  for (const event of events) {
    if (event.location && !places.has(event.location)) places.set(event.location, event);
  }
  return (
    <section id="explore">
      <SectionHeading title="Explore destinations" />
      <div className="trail-grid">
        {Array.from(places, ([place, event]) => (
          <Link key={place} href={`/events/${event.id}`} className="event-card">
            <Card className="trip-panel trip-place">
              <MapPin aria-hidden="true" />
              <div><h3>{place}</h3><p>{event.title}</p></div>
              <ArrowUpRight aria-hidden="true" />
            </Card>
          </Link>
        ))}
      </div>
      {!places.size && <EmptyState>Destinations will appear when the next trips are scheduled.</EmptyState>}
    </section>
  );
}
