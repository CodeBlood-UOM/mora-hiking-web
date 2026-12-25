import EventShell from "@/components/events/EventShell";
import Applications from "@/components/events/Applications";

export default function ApplicationsPage() {
  // The Applications component checks the login before loading the member's history.
  return (
    <EventShell title="My applications">
      <Applications />
    </EventShell>
  );
}
