import { ScheduleEvent } from "@/components/events/Forms";
import EventShell from "@/components/events/EventShell";

export default function NewEventPage() {
  return (
    <EventShell>
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-4xl font-bold">Schedule event</h1>
        <ScheduleEvent />
      </div>
    </EventShell>
  );
}
