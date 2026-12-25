import type { ReactNode } from "react";
import { PageHero } from "./TrailUI";

// Keep the trip details, scheduling form and history near the same back link.
export default function EventShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHero title={title} back />
      <div className="trail-wrap event-content">{children}</div>
    </>
  );
}
