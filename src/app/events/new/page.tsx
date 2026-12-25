import { ScheduleEvent } from "@/components/events/Forms";
import EventShell from "@/components/events/EventShell";

export default function NewEventPage() {
  // ScheduleEvent checks admin access even when someone opens this URL directly.
  return (
    <EventShell title="Schedule event">
      <div className="event-schedule"><ScheduleEvent /></div>
    </EventShell>
  );
}
