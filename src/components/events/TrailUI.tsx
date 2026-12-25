import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, MountainSnow } from "lucide-react";
import type { ReactNode } from "react";
import { Landscape, TrailArtwork } from "./TrailArt";

// Each logo is an original club image. The dark header uses the white version.
function Logo({ variant }: { variant: "white" | "color" | "black" }) {
  return (
    <Image src={`/brand/logo-${variant}.png`} alt="Mora Hiking Club"
      width={1928} height={746} className="trail-logo" unoptimized loading="eager" />
  );
}

// The calendar shows the logo here. Other event pages show a link back to the calendar.
export function PageHero({ title, children, back = false }: {
  title: string;
  children?: ReactNode;
  back?: boolean;
}) {
  return (
    <header className={back ? "trail-hero trail-hero-small" : "trail-hero"}>
      <TrailArtwork />
      <div className="trail-scenery"><Landscape /></div>
      <div className="trail-wrap">
        {back ? (
          <Link className="trail-link" href="/events"><ArrowLeft /> All events</Link>
        ) : (
          <Link className="trail-brand" href="/"><Logo variant="white" /></Link>
        )}
        <h1>{title}</h1>
        {children}
      </div>
    </header>
  );
}

// This dotted path separates Activities and Explore on the home page.
export function TrailDivider() {
  return (
    <div className="trail-divider" aria-hidden="true">
      <span /><MapPin size={20} />
    </div>
  );
}

// The same heading can show an event count or a link beside the title.
export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="trail-heading">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

// Show this while the browser waits for the server to reply.
export function TrailLoader() {
  return (
    <div role="status" className="trail-loader">
      <Image src="/brand/icon-white.png" width={100} height={100} unoptimized alt="" />
      Loading…
    </div>
  );
}

// A search with no matches and a member with no applications need different messages.
export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <div className="trail-empty">
      <MountainSnow size={40} aria-hidden="true" />
      {children}
    </div>
  );
}
