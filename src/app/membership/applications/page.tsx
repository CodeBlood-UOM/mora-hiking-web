import { redirect } from "next/navigation";

export default function MyApplicationsPage() {
  // Keep old profile links working while the events page handles the application list.
  redirect("/events/applications");
}
