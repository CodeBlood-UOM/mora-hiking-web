"use client";

import "@/styles/events.css";
import { TrailDivider } from "./TrailUI";
import { TrailArtwork } from "./TrailArt";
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
      <TrailDivider />
      <ExploreSection events={upcoming} />
    </>
  );
}

export default function LandingEvents() {
  // Load this part of the home page separately so the rest can appear while we wait.
  return (
    <div className="night-trail trail-home">
      <TrailArtwork />
      <div className="trail-wrap">
        <Request<HikeEvent[]> path="/events">{events => <Sections events={events} />}</Request>
      </div>
    </div>
  );
}
