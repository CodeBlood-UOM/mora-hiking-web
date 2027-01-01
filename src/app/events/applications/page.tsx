import Applications from "@/components/events/Applications";
import EventShell from "@/components/events/EventShell";

export const metadata = {
  title: "My Applications | Mora Hiking Club",
};

export default function ApplicationsPage() {
  // The Applications component checks the login before loading the member's history.
  return (
    <EventShell title="My Applications">
      <Applications />
    </EventShell>
  );
}
