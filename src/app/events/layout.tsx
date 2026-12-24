import type { Metadata } from "next";
import { EventSession } from "./session";
import styles from "./events.module.css";

export const metadata: Metadata = {
  title: "Events | Mora Hiking Club",
  description: "Browse club hikes, nature walks and training events in Sri Lanka.",
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className={styles.events}>
      <EventSession>{children}</EventSession>
    </section>
  );
}
