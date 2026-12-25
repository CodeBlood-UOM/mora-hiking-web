"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays, ChevronDown, Clock3, History, ListFilter, MapPin, Plus, Search, Tickets } from "lucide-react";
import { Landscape } from "./TrailArt";
import { EmptyState, PageHero, SectionHeading } from "./TrailUI";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";
import type { HikeEvent } from "@/types";
import { Account, Request, action } from "./Request";
import { isOpen, when } from "./time";

const date = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Colombo", day: "2-digit", month: "short" });

// The My applications page adds the member's status to the usual event card.
export function EventRow({ event, status }: { event: HikeEvent; status?: string }) {
  // Split a date like "16 Jan" so the card can show the day above the month.
  const [number, month] = date.format(new Date(event.event_date)).split(" ");
  return (
    <Link href={`/events/${event.id}`} className="event-card">
      <Card className="event-tile">
        <div className="event-art">
          <Landscape eventId={event.id} />
          <time dateTime={event.event_date}><strong>{number}</strong>{month}</time>
        </div>
        <div className="event-summary">
          <p className="trail-kicker">{event.category || "Club event"}{status && " · " + status}</p>
          <h3>{event.title}</h3>
          <p><MapPin />{event.location || "To be confirmed"}</p>
          <p><Clock3 />{when(event.event_date)}</p>
          <span>View event <ArrowUpRight /></span>
        </div>
      </Card>
    </Link>
  );
}

export function useNow() {
  // Check the time every 30 seconds so a trip can move to Past events without a page reload.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30000);
    // Stop the clock when the visitor leaves this page.
    return () => clearInterval(timer);
  }, []);
  return now;
}

function Results({ events }: { events: HikeEvent[] }) {
  const now = useNow();
  // React remembers these choices and updates the cards whenever a choice changes.
  const [query, setQuery] = useState("");
  const [past, setPast] = useState(false);
  const [category, setCategory] = useState("");
  // Build the menu from the event list so each category appears once.
  const choices = [...new Set(events.map(event => event.category).filter(Boolean))].sort();
  // Apply the selected tab, category and search text to the list we already loaded.
  const matches = events.filter(event =>
    // Upcoming shows open trips. Past events shows the rest.
    isOpen(event, now) !== past &&
    (!category || event.category === category) &&
    [event.title, event.location].some(text => text?.toLowerCase().includes(query.trim().toLowerCase()))
  );
  // The API sends the earliest trip first. For past trips, show the most recent first.
  if (past) matches.reverse();
  return (
    <>
      <div className="event-toolbar">
        <div className="event-tabs" role="group" aria-label="Event dates">
          <Button aria-pressed={!past} onClick={() => setPast(false)}><CalendarDays />Upcoming</Button>
          <Button aria-pressed={past} onClick={() => setPast(true)}><History />Past events</Button>
        </div>
        <div className="event-search">
          <Search aria-hidden="true" />
          <Input id="search" type="search" label="Search by name or place" placeholder="Search by name or place"
            value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <label className="event-filter">
          <ListFilter aria-hidden="true" /><span className="sr-only">Category</span>
          <select value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {choices.map(value => <option key={value}>{value}</option>)}
          </select>
          <ChevronDown aria-hidden="true" />
        </label>
      </div>
      <SectionHeading title={past ? "Past events" : "Upcoming events"}>
        <span className="event-count" aria-live="polite">
          {matches.length}<span className="sr-only"> {matches.length === 1 ? "event" : "events"}</span>
        </span>
        <span className="event-zone"><Clock3 />Sri Lanka time</span>
      </SectionHeading>
      <div className="trail-grid">
        {matches.map(event => <EventRow key={event.id} event={event} />)}
      </div>
      {!matches.length && (
        <EmptyState>
          {category || query ? (
            <>
              <p>No matching events.</p>
              <Button variant="outline" onClick={() => { setQuery(""); setCategory(""); }}>Clear filters</Button>
            </>
          ) : <p>{past ? "No past events yet." : "No upcoming events yet."}</p>}
        </EmptyState>
      )}
    </>
  );
}

// Start here on /events. Request loads the trips and passes them to Results.
export default function Calendar() {
  // Everyone can open My applications. The page asks guests to sign in.
  const history = (
    <Link href="/events/applications" className="trail-button trail-outline"><Tickets /> My applications</Link>
  );
  return (
    <>
      <PageHero title="Club events">
        <p>Discover hikes, camps and training sessions across Sri Lanka.</p>
        <div className="trail-actions">
          <Account guest={history}>
            {(_, admin) => <>
              {admin && <Link className={action} href="/events/new"><Plus /> Schedule event</Link>}
              {history}
            </>}
          </Account>
        </div>
      </PageHero>
      <section className="trail-wrap event-calendar" aria-label="Event calendar">
        <Request<HikeEvent[]> path="/events">{rows => <Results events={rows} />}</Request>
      </section>
    </>
  );
}
