import EventShell from "@/components/events/EventShell";
import Applications from "@/components/events/Applications";

export default function ApplicationsPage() {
  return (
    <EventShell>
      <h1 className="mb-6 text-4xl font-bold">My applications</h1>
      <Applications />
    </EventShell>
  );
}
