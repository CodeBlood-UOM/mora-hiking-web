import Calendar from "@/components/events/Calendar";

export const metadata = { title: "Events | Mora Hiking Club" };

export default function EventsPage() {
  // Calendar loads the events and handles the search box and filters in the browser.
  return <main><Calendar /></main>;
}
