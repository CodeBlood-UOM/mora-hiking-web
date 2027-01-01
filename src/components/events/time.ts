import { PUBLISHED, type HikeEvent } from "@/types";

// Show club times in Sri Lanka even if the visitor is in another country.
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
  // The page checks the date and status. The server checks for free places on Apply.
  return event.event_status === PUBLISHED && Date.parse(event.event_date) > now;
}

// The form gives us only the local time. Add Sri Lanka's +05:30 before converting to UTC.
export function localTime(value: string) {
  return new Date(value + "+05:30").toISOString();
}
