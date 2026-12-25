"use client";

import type { HikeEvent } from "@/types";
import { Request } from "./Request";
import { useNow } from "./Calendar";
import { isOpen } from "./time";
import ActivitiesSection from "@/components/landing/ActivitiesSection";
import ExploreSection from "@/components/landing/ExploreSection";

function Sections({ events }: { events: HikeEvent[] }) {
  const now = useNow();
  // Activities and Explore share one request and the same list of upcoming trips.
  const upcoming = events.filter(event => isOpen(event, now));
  return (
    <>
      <ActivitiesSection events={upcoming} />
      <ExploreSection events={upcoming} />
    </>
  );
}

export default function LandingEvents() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      <Request<HikeEvent[]> path="/events">{events => <Sections events={events} />}</Request>
    </div>
  );
}
