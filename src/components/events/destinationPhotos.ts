import type { HikeEvent } from "@/types";

// Destination views, not photos of the club outing. Match the whole location to
// avoid showing a photo of one trail for another in the same region.
const photos = new Map([
  ["Little Adam's Peak, Ella", {
    src: "/events/little-adams-peak.jpg",
    alt: "A narrow trail crosses the green ridge of Little Adam's Peak above Ella.",
    author: "Gayan Perera",
    source: "https://commons.wikimedia.org/wiki/File:Little_adams_peak,_Ella_Sri_Lanka.jpg",
    position: "center 52%",
  }],
  ["Baker's Falls, Horton Plains", {
    src: "/events/bakers-falls.jpg",
    alt: "Baker's Falls tumbles over dark rock ledges in Horton Plains.",
    author: "Dananjani Hapuarachchi",
    source: "https://commons.wikimedia.org/wiki/File:Baker%27s_fall_Hortain_plains.jpg",
    position: "center 42%",
  }],
  ["Pidurangala Rock, Sigiriya", {
    src: "/events/pidurangala.jpg",
    alt: "A hiker on Pidurangala looks across the forest toward Sigiriya Rock.",
    author: "Tharuka shyaman",
    source: "https://commons.wikimedia.org/wiki/File:Sigiriya_at_pirurangala.jpg",
    position: "center 93%",
  }],
]);

export function destinationPhoto(event: Pick<HikeEvent, "location" | "event_status">) {
  if (event.event_status === "COMPLETED" && event.location) {
    return photos.get(event.location.trim());
  }
}
