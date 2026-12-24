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
  end_datetime: string | null;
  max_participants: number | null;
  event_status: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  image_url: string;
  event_id: number | null;
}

export interface MyApplication {
  id: number;
  status: string;
  created_at: string;
  event: HikeEvent;
}

export interface EventAccess {
  can_manage: boolean;
}

export interface EmergencyContact {
  id: number;
  kind: "hospital" | "team";
  name: string;
  phone: string | null;
  role: string | null;
  address: string | null;
}

export const SESSION = "SESSION";
export const CAMPING = "CAMPING";
export const PUBLISHED = "PUBLISHED";

export interface EventSession {
  session_id: number;
  session_title: string;
  session_type: typeof SESSION | typeof CAMPING;
  location: string | null;
  description: string | null;
  start_datetime: string;
  end_datetime: string | null;
}
