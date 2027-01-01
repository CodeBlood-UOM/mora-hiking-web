import type { HikeEvent } from "@/types";

// These read-only examples travel with the site. Their links never use database IDs.
export type SampleTrip = Omit<HikeEvent, "id"> & {
  id: `sample-${string}`;
  stops: [string, string];
  midpoint: string;
};

export const sampleTrips: SampleTrip[] = [
  {
    id: "sample-pidurangala",
    title: "Pidurangala Photo Walk",
    location: "Pidurangala Rock, Sigiriya",
    category: "Sample photo walk",
    event_status: "COMPLETED",
    event_date: "2026-10-17T06:00:00+05:30",
    midpoint: "2026-10-17T07:30:00+05:30",
    end_datetime: "2026-10-17T09:00:00+05:30",
    max_participants: null,
    description: "From the top of Pidurangala, the group photographed Sigiriya rising above the tree canopy. We tried wide shots of the forest and tighter frames of the rock as the morning mist lifted.",
    stops: ["Climb to the viewpoint", "Landscape photography and descent"],
  },
  {
    id: "sample-bakers-falls",
    title: "Baker's Falls Forest Trail",
    location: "Baker's Falls, Horton Plains",
    category: "Sample nature walk",
    event_status: "COMPLETED",
    event_date: "2026-11-14T07:00:00+05:30",
    midpoint: "2026-11-14T08:30:00+05:30",
    end_datetime: "2026-11-14T10:00:00+05:30",
    max_participants: null,
    description: "We crossed the open grassland, then followed the forest path down to the falls. At the viewing platform we compared sketches of the cascades and the ferns growing beside the water.",
    stops: ["Grassland and forest walk", "Waterfall sketching and return walk"],
  },
  {
    id: "sample-little-adams-peak",
    title: "Little Adam's Peak Ridge Walk",
    location: "Little Adam's Peak, Ella",
    category: "Sample hike",
    event_status: "COMPLETED",
    event_date: "2026-12-12T06:30:00+05:30",
    midpoint: "2026-12-12T08:00:00+05:30",
    end_datetime: "2026-12-12T09:30:00+05:30",
    max_participants: null,
    description: "The group followed the path above the tea fields and climbed the steps to the first viewpoint. After breakfast on the ridge, we walked back through the estate.",
    stops: ["Tea estate trail", "Ridge walk and breakfast"],
  },
];
