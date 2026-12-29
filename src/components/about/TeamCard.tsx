import { UserCheck } from "lucide-react";
import type { TeamMember } from "@/types";
import { getInitials } from "@/lib/utils";

interface TeamCardProps {
  member: TeamMember;
}

export function TeamCard({ member }: TeamCardProps) {
  const initials = getInitials(member.name);

  return (
    <article className="card-interactive group flex h-full flex-col overflow-hidden rounded-md border border-[#E4E5DA] bg-white hover:border-[#244B35]/45">
      {/* Consistent 4:3 editorial portrait placeholder since verified headshots are not in source assets */}
      <div
        role="img"
        aria-label={`${member.name} — portrait pending official confirmation`}
        className="relative flex aspect-[4/3] w-full flex-col items-center justify-center border-b border-[#E4E5DA] bg-[#F7F4E9] px-4 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#244B35]/20 bg-white font-[family-name:var(--font-poppins)] text-lg font-bold tracking-wide text-[#244B35] transition-transform duration-300 group-hover:scale-105">
          {initials}
        </div>
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-[3px] border border-[#E4E5DA] bg-white px-2.5 py-1 text-[11px] font-medium text-[#737B70]">
          <UserCheck className="h-3 w-3 text-[#244B35]" aria-hidden="true" />
          Portrait Pending Verification
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#244B35]">
            {member.name}
          </h3>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.06em] text-[#244B35]/80">
            {member.role}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-[#737B70]">
            {member.bio}
          </p>
        </div>

        {member.verificationNote && (
          <p className="mt-3.5 border-t border-[#E4E5DA] pt-3 text-[11px] text-[#737B70]">
            Note: {member.verificationNote}
          </p>
        )}
      </div>
    </article>
  );
}
