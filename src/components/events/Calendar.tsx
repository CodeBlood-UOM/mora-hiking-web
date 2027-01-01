"use client";

import { Badge, Button, Card, EmptyState, Input, SectionHeading, Select, buttonClasses } from "./TrailUI";
import { PageHero } from "./EventShell";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  History,
  ListFilter,
  MapPin,
  Plus,
  Search,
  Tickets,
} from "lucide-react";
import type { HikeEvent } from "@/types";
import { Account, Request } from "./Request";
import { Landscape } from "./TrailArt";
import { destinationPhoto } from "./destinationPhotos";
import { sampleTrips, type SampleTrip } from "./sampleTrips";
import { isOpen, when } from "./time";

const SHORT_DATE = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Colombo",
  day: "2-digit",
  month: "short",
});

/** Single event card used across Calendar, Applications, and Landing Activities. */
export function EventRow({
  event,
  status,
  eager = false,
}: {
  event: HikeEvent | SampleTrip;
  eager?: boolean;
  // Only My Applications adds the member's status to the shared card.
  status?: string;
}) {
  const photo = destinationPhoto(event);
  const [dayNumber, monthLabel] = SHORT_DATE.format(
    new Date(event.event_date)
  ).split(" ");

  return (
    <Link href={`/events/${event.id}`} className="group block h-full">
      <Card
        variant="glass"
        interactive
        className="flex h-full flex-col overflow-hidden p-0"
      >
        <div className="relative aspect-[16/7] w-full overflow-hidden bg-[#0C4F40]">
          <div className="relative h-full w-full transition-transform duration-500 motion-safe:group-hover:scale-105">
            {photo ? (
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading={eager ? "eager" : "lazy"}
                sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: photo.position }}
              />
            ) : (
              <Landscape eventId={typeof event.id === "number" ? event.id : 0} />
            )}
          </div>
          {photo && (
            <span className="absolute right-2 bottom-2 rounded-md bg-black/65 px-2 py-1 text-[10px] text-white">
              {photo.author} · CC BY-SA 4.0
            </span>
          )}

          <time
            dateTime={event.event_date}
            className="absolute top-3.5 left-3.5 flex min-w-14 flex-col items-center rounded-xl border border-white/25 bg-[#031511]/75 px-3 py-1.5 text-center backdrop-blur-md"
          >
            <strong className="text-xl leading-none font-black text-white">
              {dayNumber}
            </strong>
            <span className="mt-0.5 text-[10px] font-extrabold uppercase tracking-widest text-[#8CE67C]">
              {monthLabel}
            </span>
          </time>
        </div>

        {/* Event Details Summary */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="brand">{event.category || "Club Event"}</Badge>
            {status && <Badge tone="earth">{status}</Badge>}
          </div>

          <h3 className="mt-3 text-xl font-black leading-snug text-[var(--text-primary)]">
            {event.title}
          </h3>

          <div className="mt-3 mb-5 space-y-1.5 text-sm text-[var(--text-secondary)]">
            <p className="flex items-center gap-2">
              <MapPin
                className="h-4 w-4 shrink-0 text-[#45AC32]"
                aria-hidden="true"
              />
              <span className="truncate">
                {event.location || "Location to be confirmed"}
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Clock3
                className="h-4 w-4 shrink-0 text-[#45AC32]"
                aria-hidden="true"
              />
              <span>{when(event.event_date)}</span>
            </p>
          </div>

          <span className="mt-auto inline-flex items-center gap-1.5 border-t border-[var(--glass-border)] pt-4 text-sm font-bold text-[var(--brand-accent-text)] transition group-hover:gap-2">
            <span>View Event Details</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </Card>
    </Link>
  );
}

/** Check the time every 30 seconds so trips can move to Past Events without a reload. */
export function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

function Results({ events }: { events: HikeEvent[] }) {
  const now = useNow();
  const [query, setQuery] = useState("");
  const past = useSearchParams().get("tab") === "past";
  const [category, setCategory] = useState("");

  function setPast(showPast: boolean) {
    setCategory("");
    const url = new URL(window.location.href);
    if (showPast) url.searchParams.set("tab", "past");
    else url.searchParams.delete("tab");
    window.history.replaceState(null, "", url);
  }

  // Decide before applying filters so a search miss never produces sample results.
  const records = events.filter((event) => isOpen(event, now) !== past);
  const showSamples = past && records.length === 0;
  const timeline = showSamples ? sampleTrips : records;
  const categories = [
    ...new Set(timeline.map((event) => event.category).filter(Boolean)),
  ].sort();

  // Apply the selected tab, category and search text to the list we already loaded.
  const matches = timeline.filter(
    (event) =>
      (!category || event.category === category) &&
      [event.title, event.location].some((text) =>
        text?.toLowerCase().includes(query.trim().toLowerCase())
      )
  );

  // The API sends the earliest trip first. For past trips, show the most recent first.
  if (past) matches.reverse();

  return (
    <div className="space-y-8">
      {/* Frosted Glass Filter Toolbar */}
      <Card
        variant="strong"
        className="grid items-end gap-4 p-5 sm:p-6 md:grid-cols-[auto_minmax(0,1fr)_190px] lg:grid-cols-[auto_minmax(0,1fr)_220px]"
      >
        {/* Upcoming / Past Segmented Pill Switch */}
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold text-[var(--text-primary)]">
            Timeline
          </span>
          <div
            role="group"
            aria-label="Event dates"
            className="grid grid-cols-2 gap-1 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-1"
          >
            <button
              type="button"
              aria-pressed={!past}
              onClick={() => setPast(false)}
              className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-xs sm:px-3.5 font-bold transition cursor-pointer ${
                !past
                  ? "bg-[var(--event-active)] text-white shadow-sm"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Upcoming</span>
            </button>

            <button
              type="button"
              aria-pressed={past}
              onClick={() => setPast(true)}
              className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-xs sm:px-3.5 font-bold transition cursor-pointer ${
                past
                  ? "bg-[var(--event-active)] text-white shadow-sm"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <History className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Past Events</span>
            </button>
          </div>
        </div>

        {/* Standardized Search Field */}
        <Input
          id="events-search"
          label="Search Events"
          type="search"
          placeholder="Hike name or location"
          icon={<Search className="h-4 w-4" />}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        {/* Standardized Category Dropdown */}
        <Select
          id="events-category"
          label="Category"
          icon={<ListFilter className="h-4 w-4" />}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="">All categories</option>
          {categories.map((value) => (
            <option key={value} value={value ?? ""}>
              {value}
            </option>
          ))}
        </Select>
      </Card>

      {/* Results Header */}
      <SectionHeading
        eyebrow={showSamples ? "Sample trips" : "Club Schedule"}
        title={past ? "Past Events" : "Upcoming Events"}
      >
        <Badge tone="brand" aria-live="polite">
          {matches.length} {matches.length === 1 ? "Event" : "Events"}
        </Badge>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
          <Clock3 className="h-3.5 w-3.5 text-[#45AC32]" aria-hidden="true" />
          Sri Lanka Time (UTC+5:30)
        </span>
      </SectionHeading>

      {/* Event Cards Grid */}
      {matches.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {matches.map((event, index) => (
            <EventRow key={event.id} event={event} eager={index < 3} />
          ))}
        </div>
      ) : (
        <EmptyState>
          {category || query ? (
            <>
              <p className="font-semibold text-[var(--text-primary)]">
                No matching events found.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setQuery("");
                  setCategory("");
                }}
              >
                Clear Filters
              </Button>
            </>
          ) : (
            <p className="font-semibold text-[var(--text-primary)]">
              {past ? "No past events recorded yet." : "No upcoming events yet."}
            </p>
          )}
        </EmptyState>
      )}
    </div>
  );
}

/** Main component rendered by /events. */
export default function Calendar() {
  const applicationsButton = (
    <Link
      href="/events/applications"
      className={buttonClasses({ variant: "hero" })}
    >
      <Tickets className="h-4 w-4" aria-hidden="true" />
      <span>My Applications</span>
    </Link>
  );

  return (
    <div className="min-h-screen">
      <PageHero title="Club Events">
        <p className="text-sm leading-relaxed text-balance text-[#D0E2DA] sm:text-base">
          Discover guided hikes, overnight camps, and outdoor training sessions
          across Sri Lanka.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Account guest={applicationsButton}>
            {(_, admin) => (
              <>
                {admin && (
                  <Link
                    href="/events/new"
                    className={buttonClasses()}
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Schedule Event</span>
                  </Link>
                )}
                {applicationsButton}
              </>
            )}
          </Account>
        </div>
      </PageHero>

      <section
        aria-label="Event calendar"
        className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
      >
        <Request<HikeEvent[]> path="/events">
          {(rows) => <Results events={rows} />}
        </Request>
      </section>
    </div>
  );
}
