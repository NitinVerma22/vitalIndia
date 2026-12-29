import { Info } from "lucide-react";
import { MotionItem, MotionReveal, MotionStagger } from "@/components/common/MotionWrapper";
import { SectionHeading } from "@/components/common/SectionHeading";
import { VERIFIED_MILESTONES } from "@/data/site";

export function ImpactSection() {
  return (
    <section className="border-b border-[#E4E5DA] bg-white py-10 sm:py-12 md:py-14">
      <div className="container-editorial">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="DOCUMENTED REACH & MILESTONES"
              title="Grounded in Community Records"
              description="Impact figures reported in Vital India Trust source records—distinguishing historical emergency pandemic relief from ongoing village programmes."
            />
            <p className="max-w-sm text-xs leading-relaxed text-[#737B70]">
              Consistent with our commitment to factual accuracy, each milestone below reflects
              documented source records rather than projected estimates.
            </p>
          </div>
        </MotionReveal>

        <MotionStagger className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_MILESTONES.map((milestone) => (
            <MotionItem key={milestone.id} className="h-full">
              <div className="card-interactive flex h-full flex-col justify-between rounded-md border border-[#E4E5DA] bg-[#F7F4E9] p-5 hover:border-[#244B35]/45">
                <div>
                  <span
                    className={`inline-block rounded-[3px] px-2.5 py-0.5 font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase tracking-[0.1em] ${
                      milestone.isHistorical
                        ? "bg-[#244B35] text-white"
                        : "bg-[#E6EBD9] text-[#244B35]"
                    }`}
                  >
                    {milestone.isHistorical ? "Historical Relief" : "Programme Milestone"}
                  </span>

                  <div className="mt-3 font-[family-name:var(--font-poppins)] text-3xl font-bold tracking-tight text-[#244B35]">
                    {milestone.value}
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-poppins)] text-base font-semibold text-[#343A32]">
                    {milestone.label}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#244B35]">
                    {milestone.scope}
                  </div>
                </div>

                <p className="mt-3.5 border-t border-[#E4E5DA] pt-3 text-xs leading-relaxed text-[#737B70]">
                  {milestone.description}
                </p>
              </div>
            </MotionItem>
          ))}
        </MotionStagger>

        <MotionReveal delay={0.08}>
          <div className="mt-6 flex items-start gap-3 rounded-md border border-[#E4E5DA] bg-[#E6EBD9]/60 px-4 py-3 text-xs leading-relaxed text-[#737B70]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#244B35]" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-[#244B35]">Transparency Note:</strong>{" "}
              The ~2.17 million meals figure documents emergency pandemic relief delivered over two
              months during COVID-19 and is presented as historical impact rather than an annual
              recurring metric. Dates, definitions, and current-year scope remain subject to periodic
              review with the Vital India team.
            </p>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
