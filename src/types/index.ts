export type Role = "member" | "admin";
export type MemberStatus = "pending" | "active";

export interface User {
  id: number;
  full_name: string;
  email: string;
  phone: string | null;
  role: Role;
  status: MemberStatus;
  membership_type: "annual" | "life";
  created_at: string;
}

export interface HikeEvent {
  id: number;
  title: string;
  description: string | null;
  location: string | null;
  event_date: string;
  category: string | null;
}

export interface GalleryItem {
  id: number;
  title: string;
  image_url: string;
  event_id: number | null;
}

export interface MyApplication {
  id: number;
  status: "applied";
  created_at: string;
  event: HikeEvent;
}