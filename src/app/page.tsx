import Link from "next/link";
import TrailMemories from "@/components/landing/TrailMemories";
import "./mora-trail.css";

export const metadata = {
  title: "Mora Hiking Club | University of Moratuwa",
  description: "Explore upcoming hikes and photos from the trails with Mora Hiking Club.",
};

export default function Home() {
  return (
    <div className="mh-home">
      <section className="mh-hero" aria-labelledby="club">
        <div className="mh-crest">
          <svg viewBox="0 0 52 42" width="48" height="40" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M2 35 18 10l6 10L33 5l17 30H2Zm13 0 9-15m3-5 6 5 5-5" />
            <circle cx="9" cy="7" r="4" />
          </svg>
          University of Moratuwa
        </div>
        <svg className="mh-birds" viewBox="0 0 145 60" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M5 34q13-3 20 5 5-10 18-10M62 12q10 0 16 6 4-9 14-9M104 42q9-2 15 4 5-7 13-7"/>
        </svg>
        <h1 id="club">Mora<br />Hiking Club<span>.</span></h1>
        <p className="mh-intro">Find your next trail and the people to walk it with.</p>
        <div className="mh-actions">
          <Link href="/events">Explore events &#8599;</Link>
          <Link href="/register">Join the club</Link>
        </div>
        <a className="mh-scroll" href="#memories">Trail memories &#8595;</a>
      </section>
      <TrailMemories />
    </div>
  );
}
