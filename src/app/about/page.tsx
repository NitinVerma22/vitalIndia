import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { TeamCard } from "@/components/about/TeamCard";
import { ProgrammeCard } from "@/components/causes/ProgrammeCard";
import { DonateCtaSection } from "@/components/common/DonateCtaSection";
import { ImageGallery } from "@/components/common/ImageGallery";
import { MotionItem, MotionReveal, MotionStagger } from "@/components/common/MotionWrapper";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PROGRAMMES } from "@/data/programmes";
import {
  APPROACH_PILLARS,
  GALLERY_ITEMS,
  SITE_CONFIG,
  VERIFIED_IMAGES,
} from "@/data/site";
import { TEAM_MEMBERS } from "@/data/team";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Vital India Trust | Our Mission, Team & Community Work",
  description:
    "Learn about Vital India Trust's family-driven mission, verified milestones, leadership and community teams, programmes, and grassroots work across underserved communities.",
  path: "/about/",
  image: VERIFIED_IMAGES.teacherReview.url,
});

const SOURCE_MILESTONES = [
  "Vital India and its affiliates are described in organizational source records as established in more than four countries.",
  "Core social development focus spans health, education, livelihoods, and disaster preparedness and response.",
  "Provides educational opportunities and financial support for underprivileged children, with special emphasis on encouraging girls’ education.",
  "Village Development Programme described in source records as impacting 28 villages and operating through two core community centres (with additional centre expansion in Bisainda–Biswan).",
  "Regular health camps and door-to-door parent counselling sessions supporting girls’ education and government school enrolment.",
  "Evaluation and support of micro-business projects to guide individuals and families toward economic upliftment.",
  "Historical COVID-19 pandemic emergency response distributing approximately 2.17 million meals over two months (source milestone; clearly distinct from current annual metrics).",
];

export default function AboutPage() {
  const leadershipTeam = TEAM_MEMBERS.filter((m) => m.group === "leadership");
  const communityTeam = TEAM_MEMBERS.filter((m) => m.group === "community");
  const heroPhoto = VERIFIED_IMAGES.teacherReview;

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        eyebrow="ABOUT VITAL INDIA TRUST"
        title="About Us"
        description="Vital India is a compassionate, family-driven mission to uplift underserved communities. With a commitment rooted across generations, we work to expand access to education, healthcare and economic opportunities."
        image={heroPhoto}
        tone="primary"
      />

      {/* Organization Introduction & Mission */}
      <section className="border-b border-theme-border bg-theme-surface py-16 md:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <MotionReveal className="lg:col-span-7">
              <SectionHeading
                eyebrow="OUR IDENTITY"
                title="We Listen. We Advise. We Work Together."
              />
              <p className="mt-5 text-base leading-relaxed text-theme-text">
                Vital India is a compassionate, family-driven mission to uplift underserved
                communities. With a commitment rooted across generations, we work to expand
                access to education, healthcare and economic opportunities. Through community
                centres, health initiatives and skill-development support, we aim to help
                people build stronger, more resilient futures.
              </p>
              <p className="mt-4 text-base leading-relaxed text-theme-muted">
                We listen to local needs, work with community members and partners, and
                support initiatives that respond to practical challenges. We believe lasting
                progress is built through trust, participation and consistent effort.
              </p>
            </MotionReveal>

            <MotionReveal delay={0.08} className="lg:col-span-5">
              <div className="card-interactive rounded-md border border-theme-border border-l-4 border-l-brand-primary bg-theme-bg p-6 sm:p-7">
                <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em] text-theme-heading">
                  Our Mission
                </span>
                <p className="mt-3 font-[family-name:var(--font-poppins)] text-lg font-semibold leading-snug text-theme-heading">
                  {SITE_CONFIG.missionStatement}
                </p>
                <div className="mt-5 border-t border-theme-border pt-4">
                  <Link
                    href="/arif/"
                    className="group inline-flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-link-accent hover:underline"
                  >
                    Read About Our Family Mission
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="border-b border-theme-border bg-theme-approach py-16 md:py-20">
        <div className="container-editorial">
          <MotionReveal>
            <SectionHeading
              eyebrow="HOW WE WORK"
              title="Listen. Collaborate. Create Change."
              description="Lasting progress is built through trust, community participation, and consistent practical action."
              tone="approach"
            />
          </MotionReveal>

          <MotionStagger className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {APPROACH_PILLARS.map((pillar) => (
              <MotionItem key={pillar.number} className="h-full">
                <div className="card-interactive h-full rounded-md border border-[var(--border-approach)] bg-[var(--card-approach-bg)] p-6">
                  <div className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-[var(--text-approach-num)]">
                    {pillar.number}
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-poppins)] text-lg font-semibold text-[var(--text-approach-heading)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-approach-body)]">
                    {pillar.description}
                  </p>
                </div>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* Milestones */}
      <section className="border-b border-theme-border bg-theme-bg py-16 md:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="OUR MILESTONES"
                title="Documented Work Across Communities"
                description="Milestones recorded in Vital India Trust’s organizational documentation across village development, education, health, and pandemic relief."
              />

              <figure className="card-interactive group mt-8 overflow-hidden rounded-md border border-theme-border bg-theme-surface">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={VERIFIED_IMAGES.centreInaugurationStage.url}
                    alt={VERIFIED_IMAGES.centreInaugurationStage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="border-t border-theme-border px-4 py-3 text-xs text-theme-muted">
                  {VERIFIED_IMAGES.centreInaugurationStage.caption}
                </figcaption>
              </figure>
            </MotionReveal>

            <MotionReveal delay={0.08} className="lg:col-span-7">
              <div className="rounded-md border border-theme-border bg-theme-surface p-6 sm:p-8">
                <ul className="space-y-4">
                  {SOURCE_MILESTONES.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-theme-text">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-icon"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-start gap-3 rounded-md border border-theme-border bg-theme-soft/55 p-4 text-xs leading-relaxed text-theme-muted">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-icon" aria-hidden="true" />
                  <p>
                    Source milestones are presented with clear historical context (such as the
                    two-month COVID-19 meal distribution drive) rather than as current annual
                    figures, pending updated period reporting from the trust.
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Our Programmes */}
      <section className="border-b border-theme-border bg-theme-surface py-16 md:py-20">
        <div className="container-editorial">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="OUR PROGRAMMES"
                title="Core Areas of Community Support"
                description="Explore the six programme areas through which Vital India Trust engages communities."
              />
              <Link
                href="/causes/"
                className="link-editorial group inline-flex shrink-0 items-center gap-1.5 self-start font-[family-name:var(--font-poppins)] text-sm font-semibold text-theme-heading transition-colors hover:text-link-accent sm:self-auto"
              >
                Causes Overview
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </MotionReveal>

          <MotionStagger className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMMES.map((programme) => (
              <MotionItem key={programme.slug} className="h-full">
                <ProgrammeCard programme={programme} />
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* Leadership & Community Team */}
      <section className="border-b border-theme-border bg-theme-soft py-16 md:py-20">
        <div className="container-editorial">
          <MotionReveal>
            <SectionHeading
              eyebrow="OUR PEOPLE"
              title="Leadership & Advisory Team"
              description="Profiles derived from verified source records. Where biographies or formal titles await organizational confirmation, placeholders are clearly noted."
            />
          </MotionReveal>

          <MotionStagger className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadershipTeam.map((member) => (
              <MotionItem key={member.id} className="h-full">
                <TeamCard member={member} />
              </MotionItem>
            ))}
          </MotionStagger>

          <div className="mt-16 border-t border-theme-border pt-14">
            <MotionReveal>
              <SectionHeading
                eyebrow="ON THE GROUND"
                title="Community & Education Team"
                description="Educators and coordinators working directly with children, parents, and families at Vital India community centres."
              />
            </MotionReveal>

            <MotionStagger className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {communityTeam.map((member) => (
                <MotionItem key={member.id} className="h-full">
                  <TeamCard member={member} />
                </MotionItem>
              ))}
            </MotionStagger>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="bg-theme-surface py-16 md:py-20">
        <div className="container-editorial">
          <MotionReveal>
            <SectionHeading
              eyebrow="COMMUNITY GALLERY"
              title="Our Work, Our Communities"
              description="Browse authentic programme activities grouped across education, literacy, food relief, water access, awareness, and disaster response."
            />
          </MotionReveal>

          <div className="mt-9">
            <ImageGallery items={GALLERY_ITEMS} enableFilter />
          </div>
        </div>
      </section>

      <DonateCtaSection
        heading="Partner With Vital India Trust"
        description="Reach out to learn more about our community centres, active programmes, or ways to support local initiatives."
      />
    </>
  );
}
