import EventShell from "@/components/events/EventShell";
import { ScheduleEvent } from "@/components/events/Forms";

export const metadata = {
  title: "Schedule Event | Mora Hiking Club",
};

export default function NewEventPage() {
  return (
    <EventShell title="Schedule Event">
      <div className="mx-auto max-w-3xl">
        <ScheduleEvent />
      </div>
    </EventShell>
  );
}
