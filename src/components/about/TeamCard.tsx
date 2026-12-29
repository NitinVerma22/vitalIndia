import { UserCheck } from "lucide-react";
import type { TeamMember } from "@/types";
import { getInitials } from "@/lib/utils";

interface TeamCardProps {
  member: TeamMember;
}

export function TeamCard({ member }: TeamCardProps) {
  const initials = getInitials(member.name);

  return (
    <article className="card-interactive group flex h-full flex-col overflow-hidden rounded-md border border-theme-border bg-theme-surface hover:border-brand-primary/45">
      {/* Consistent 4:5 editorial portrait placeholder since verified headshots are not in source assets */}
      <div
        role="img"
        aria-label={`${member.name} — portrait pending official confirmation`}
        className="relative flex aspect-[4/5] w-full flex-col items-center justify-center border-b border-theme-border bg-theme-soft/75 px-4 text-center"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-brand-primary/20 bg-theme-surface font-[family-name:var(--font-poppins)] text-xl font-bold tracking-wide text-theme-heading transition-transform duration-300 group-hover:scale-105">
          {initials}
        </div>
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-[3px] border border-theme-border bg-theme-surface px-2.5 py-1 text-[11px] font-medium text-theme-muted">
          <UserCheck className="h-3 w-3 text-accent-icon" aria-hidden="true" />
          Portrait Pending Verification
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-theme-heading">
            {member.name}
          </h3>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.06em] text-link-accent">
            {member.role}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-theme-muted">
            {member.bio}
          </p>
        </div>

        {member.verificationNote && (
          <p className="mt-4 border-t border-theme-border pt-3 text-[11px] text-theme-muted">
            Note: {member.verificationNote}
          </p>
        )}
      </div>
    </article>
  );
}
