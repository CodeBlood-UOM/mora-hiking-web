import Calendar from "@/components/events/Calendar";

export const metadata = {
  title: "Events | Mora Hiking Club",
  description: "Browse upcoming and past hikes, camps, and club events.",
};

export default function EventsPage() {
  // Calendar loads the events once and filters them in the browser.
  return <Calendar />;
}
