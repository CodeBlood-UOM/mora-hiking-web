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
    <section id="explore" className="mt-12">
      <h2 className="mb-5 text-3xl font-bold tracking-tight">Explore destinations</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from(places, ([place, event]) => (
          <Link key={place} href={`/events/${event.id}`} className="group min-w-0">
            <Card className="h-full wrap-anywhere group-hover:border-forest">
              <h3 className="text-xl font-bold">{place}</h3>
              <p className="mt-3 text-forest group-hover:underline">{event.title} →</p>
            </Card>
          </Link>
        ))}
      </div>
      {!places.size && <p>Destinations will appear when the next trips are scheduled.</p>}
    </section>
  );
}
