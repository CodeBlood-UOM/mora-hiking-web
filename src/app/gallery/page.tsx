/* ============================================================================
 * MORA HIKING CLUB — PHOTO GALLERY ROUTE (/gallery)
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/app/gallery/page.tsx
 * Folder: 02-landing-and-media-kavindu
 * ============================================================================ */

import MediaPage from "@/components/media/MediaPage";

export const metadata = {
  title: "Photo Gallery | Mora Hiking Club",
  description: "Explore trail photography from Mora Hiking Club expeditions.",
};

export default function GalleryPage() {
  return <MediaPage section="gallery" />;
}
