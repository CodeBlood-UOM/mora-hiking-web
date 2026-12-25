import type { ReactNode } from "react";
import "@/styles/events.css";

// Use the club icon on the browser tab for event pages.
export const metadata = {
  icons: { icon: "/brand/icon-color.png" },
};

export default function EventsLayout({ children }: { children: ReactNode }) {
  // Next.js puts the current event page in children. All four pages share this style.
  return <div className="night-trail event-pages">{children}</div>;
}
