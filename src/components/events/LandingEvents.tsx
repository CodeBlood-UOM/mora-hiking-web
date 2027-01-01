"use client";

import "@/styles/events.css";
import type { HikeEvent } from "@/types";
import ActivitiesSection from "@/components/landing/ActivitiesSection";
import ExploreSection from "@/components/landing/ExploreSection";
import { EventTheme } from "./EventShell";
import { useNow } from "./Calendar";
import { Request } from "./Request";
import { TrailArtwork } from "./TrailArt";
import { TrailDivider } from "./TrailUI";
import { isOpen } from "./time";

function Sections({ events }: { events: HikeEvent[] }) {
  // Activities and Explore share one request and the same list of upcoming trips.
  const now = useNow();
  const upcoming = events.filter((event) => isOpen(event, now));

  return (
    <>
      <ActivitiesSection events={upcoming} />
      <TrailDivider />
      <ExploreSection events={upcoming} />
    </>
  );
}

export default function LandingEvents() {
  return (
    <EventTheme className="px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <TrailArtwork />
      <div className="mx-auto max-w-7xl">
        <Request<HikeEvent[]> path="/events">
          {(events) => <Sections events={events} />}
        </Request>
      </div>
    </EventTheme>
  );
}
