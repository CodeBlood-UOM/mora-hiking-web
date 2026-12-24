import { PUBLISHED, type HikeEvent } from "@/types";

const timeZone = "Asia/Colombo";
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone, hour: "numeric", minute: "2-digit", hour12: true,
});
const day = new Intl.DateTimeFormat("en-GB", {
  timeZone, weekday: "short", day: "numeric", month: "short", year: "numeric",
});

export function when(value: string) {
  const at = new Date(value);
  return day.format(at) + " · " + clock.format(at);
}

export function isOpen(event: HikeEvent, now: number) {
  return event.event_status === PUBLISHED && Date.parse(event.event_date) > now;
}

// datetime-local has no offset. Every club form uses Sri Lanka time.
export function localTime(value: string) {
  return new Date(value + "+05:30").toISOString();
}
