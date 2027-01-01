/* ============================================================================
 * MORA HIKING CLUB — WINNER ANNOUNCEMENTS ROUTE (/announcements)
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/app/announcements/page.tsx
 * Folder: 02-landing-and-media-kavindu
 * ============================================================================ */

import MediaPage from "@/components/media/MediaPage";

export const metadata = {
  title: "Winner Announcements | Mora Hiking Club",
  description:
    "Official competition winners and milestone announcements from Mora Hiking Club.",
};

export default function AnnouncementsPage() {
  return <MediaPage section="announcements" />;
}
