
import type { MyApplication } from "@/types";

/**
 * Temporary sample applications for frontend development.
 * These are not real club application records.
 */
export const SAMPLE_APPLICATIONS: MyApplication[] = [
  {
    id: 1,
    status: "applied",
    created_at: "2026-12-05T09:30:00.000Z",
    event: {
      id: 1,
      title: "Knuckles Mountain Range Hike",
      description:
        "Explore the beautiful landscapes and mountain trails of the Knuckles Range.",
      location: "Knuckles Mountain Range",
      event_date: "2027-01-15T06:00:00.000Z",
      category: "Mountain Hiking",
    },
  },
  {
    id: 2,
    status: "applied",
    created_at: "2026-12-07T11:15:00.000Z",
    event: {
      id: 2,
      title: "Hanthana Sunrise Trek",
      description:
        "Enjoy a refreshing early morning trek through the Hanthana mountain range.",
      location: "Hanthana, Kandy",
      event_date: "2027-01-25T05:30:00.000Z",
      category: "Nature Trek",
    },
  },
  {
    id: 3,
    status: "applied",
    created_at: "2026-12-09T14:00:00.000Z",
    event: {
      id: 3,
      title: "Riverston Adventure",
      description:
        "Discover scenic trails and breathtaking viewpoints in the Riverston area.",
      location: "Riverston, Matale",
      event_date: "2027-02-10T07:00:00.000Z",
      category: "Adventure",
    },
  },
];
