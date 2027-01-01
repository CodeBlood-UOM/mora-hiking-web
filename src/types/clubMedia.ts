export type Section = "gallery" | "announcements";

export type ClubPhoto = {
  media_id: number;
  title: string;
  image_url: string;
  caption?: string | null;
};

export type WinnerAnnouncement = {
  announcement_id: number;
  title: string;
  content: string;
};
