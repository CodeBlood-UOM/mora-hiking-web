
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface ApplicationInformationNoticeProps {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}

export default function ApplicationInformationNotice({
  icon: Icon,
  title,
  children,
}: ApplicationInformationNoticeProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[#45AC32]/25 bg-[#45AC32]/8 p-4 sm:gap-4 sm:p-5">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#45AC32]/15 text-[var(--brand-accent-text)]">
        <Icon size={21} aria-hidden="true" />
      </span>

      <div className="min-w-0 space-y-1">
        <p className="text-sm font-extrabold text-[var(--text-primary)]">
          {title}
        </p>

        <div className="text-sm leading-relaxed text-[var(--text-secondary)]">
          {children}
        </div>
      </div>
    </div>
  );
}
