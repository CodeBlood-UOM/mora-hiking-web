/* ============================================================================
 * MORA HIKING CLUB — GALLERY & ANNOUNCEMENTS TYPES
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/types/clubMedia.ts
 * Folder: 02-landing-and-media-kavindu
 * ============================================================================ */

export type Section = "gallery" | "announcements";

/** Shape returned by GET /api/v1/gallery */
export interface ClubPhoto {
  media_id: number;
  title: string;
  image_url: string;
  caption?: string | null;
}

/** Shape returned by GET /api/v1/announcements */
export interface WinnerAnnouncement {
  announcement_id: number;
  title: string;
  content: string;
}
