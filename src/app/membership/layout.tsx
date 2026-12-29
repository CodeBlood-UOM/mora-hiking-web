
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Membership | Mora Hiking Club",
  description:
    "Explore membership opportunities and manage your Mora Hiking Club membership.",
  icons: {
    icon: "/brand/icon-color.png",
  },
};

export default function MembershipLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="isolate min-h-[80vh] break-words text-[var(--text-primary)]">
      {children}
    </div>
  );
}
