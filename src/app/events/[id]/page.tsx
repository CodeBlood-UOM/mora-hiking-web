import { Suspense } from "react";
import { TrailLoader } from "@/components/events/TrailUI";
import EventDetails from "@/components/events/Details";
import EventShell from "@/components/events/EventShell";

async function Detail({ params }: PageProps<"/events/[id]">) {
  // For /events/12, the [id] part of the URL gives us "12".
  const { id } = await params;
  return <EventDetails id={id} />;
}

export default function Page(props: PageProps<"/events/[id]">) {
  return (
    <EventShell title="Event Details">
      <Suspense fallback={<TrailLoader />}><Detail {...props} /></Suspense>
    </EventShell>
  );
}
