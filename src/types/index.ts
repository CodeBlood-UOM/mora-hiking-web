export const ROLE_ADMIN = "ADMIN";
export const ROLE_SUBADMIN = "SUBADMIN";
export const ROLE_MEMBER = "MEMBER";

export type AccountStatus = "PENDING" | "ACTIVE" | "SUSPENDED" | "INACTIVE";

export interface AuthUser {
  user_id: number;
  full_name: string;
  email: string;
  phone: string | null;
  account_status: AccountStatus;
  is_confirmed: boolean;
  roles: string[];
  created_at: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  full_name: string;
  email: string;
  password: string;
  phone?: string | null;
}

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

// Both the calendar and event details use event_date as the trip's start time.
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

// id identifies the application. Use event.id to open the trip.
export interface MyApplication {
  id: number;
  status: string;
  created_at: string;
  event: HikeEvent;
}

export interface EventAccess {
  can_manage: boolean;
}

// Team contacts have a role. Hospital contacts can have an address.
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

// The trip plan uses the same fields for camps and regular sessions.
export interface EventSession {
  session_id: number;
  session_title: string;
  session_type: typeof SESSION | typeof CAMPING;
  location: string | null;
  description: string | null;
  start_datetime: string;
  end_datetime: string | null;
}
