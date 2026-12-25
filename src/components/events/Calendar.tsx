"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";
import type { HikeEvent } from "@/types";
import { Account, Request, action, textLink } from "./Request";
import { isOpen, when } from "./time";

const date = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Colombo", day: "2-digit", month: "short" });

// The My applications page adds the member's status to the usual event card.
export function EventRow({ event, status }: { event: HikeEvent; status?: string }) {
  const [number, month] = date.format(new Date(event.event_date)).split(" ");
  return (
    <Link href={`/events/${event.id}`} className="group block rounded-2xl focus-visible:outline-forest">
      <Card className="flex items-center gap-4 transition hover:border-forest/60 sm:gap-7">
        <time dateTime={event.event_date} className="flex w-16 shrink-0 flex-col items-center rounded-xl bg-cream py-3 text-xs font-bold uppercase tracking-wider text-forest sm:w-20">
          {month}<strong className="text-3xl tracking-tight">{number}</strong>
        </time>
        <div className="min-w-0 flex-1 wrap-anywhere">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest">
            {event.category || "Club event"}{status && " · " + status}
          </p>
          <h3 className="my-1 text-xl font-bold tracking-tight group-hover:underline">{event.title}</h3>
          <p className="text-sm leading-6 text-deep/80">{event.location || "To be confirmed"} · {when(event.event_date)}</p>
        </div>
        <span aria-hidden className="hidden text-2xl text-earth sm:block">→</span>
      </Card>
    </Link>
  );
}

export function useNow() {
  // Check the time every 30 seconds so a trip can move to Past events without a page reload.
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
  const [past, setPast] = useState(false);
  const [category, setCategory] = useState("");
  // Build the menu from the event list so each category appears once.
  const choices = [...new Set(events.map(event => event.category).filter(Boolean))].sort();
  // Apply the selected tab, category and search text to the list we already loaded.
  const matches = events.filter(event =>
    isOpen(event, now) !== past &&
    (!category || event.category === category) &&
    [event.title, event.location].some(text => text?.toLowerCase().includes(query.trim().toLowerCase()))
  );
  // The API sends the earliest trip first. For past trips, show the most recent first.
  if (past) matches.reverse();
  return (
    <>
      <div className="grid items-end gap-4 md:grid-cols-[auto_1fr_13rem]">
        <div className="flex gap-2">
          <Button variant={past ? "outline" : "primary"} aria-pressed={!past} onClick={() => setPast(false)}>Upcoming</Button>
          <Button variant={past ? "primary" : "outline"} aria-pressed={past} onClick={() => setPast(true)}>Past events</Button>
        </div>
        <Input id="search" type="search" label="Search by name or place" placeholder="Try Kandy"
          value={query} onChange={e => setQuery(e.target.value)} />
        <label className="grid gap-2 text-sm font-medium">Category
          <select className="h-[50px] min-w-0 rounded-xl border border-forest/30 bg-white px-4 text-base font-normal"
            value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {choices.map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
      </div>
      <div className="mt-8 mb-4 flex justify-between gap-2 text-sm">
        <span aria-live="polite">{matches.length} {matches.length === 1 ? "event" : "events"}</span>
        <span>All times in Sri Lanka</span>
      </div>
      <div className="grid gap-3">
        {matches.map(event => <EventRow key={event.id} event={event} />)}
        {!matches.length && <Card>
          {category || query ? (
            <div className="flex flex-wrap items-center justify-between gap-3">No matching events.
              <Button variant="outline" onClick={() => { setQuery(""); setCategory(""); }}>Clear filters</Button>
            </div>
          ) : past ? "No past events yet." : "No upcoming events yet."}
        </Card>}
      </div>
    </>
  );
}

export default function Calendar() {
  return (
    <>
      <header className="bg-[#edf3e8] bg-[url('/event-ridges.svg')] bg-size-[108%_auto] bg-bottom-right bg-no-repeat px-5 pt-9 pb-[34vw] md:bg-size-[60%_auto] md:py-14">
        <div className="mx-auto max-w-5xl">
          <Link className={textLink} href="/">Mora Hiking Club</Link>
          <h1 className="my-4 text-5xl font-bold tracking-tight md:text-6xl">Club events</h1>
          <p className="max-w-sm md:max-w-[42%]">Discover hikes, camps and training sessions across Sri Lanka.</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Account guest={<Link href="/events/applications" className={textLink}>My applications</Link>}>
              {(_, admin) => <>
                {admin && <Link className={action} href="/events/new">+ Schedule event</Link>}
                <Link href="/events/applications" className={textLink}>My applications</Link>
              </>}
            </Account>
          </div>
        </div>
      </header>
      <section className="mx-auto max-w-5xl px-5 py-10 lg:px-0">
        <Request<HikeEvent[]> path="/events">{rows => <Results events={rows} />}</Request>
      </section>
    </>
  );
}
