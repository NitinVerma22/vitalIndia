import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { ProgrammeCard } from "@/components/causes/ProgrammeCard";
import { DonateCtaSection } from "@/components/common/DonateCtaSection";
import { MotionItem, MotionReveal, MotionStagger } from "@/components/common/MotionWrapper";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ARTICLES } from "@/data/articles";
import { PROGRAMMES } from "@/data/programmes";
import { VERIFIED_IMAGES } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Causes & Programmes | Vital India Trust",
  description:
    "Explore Vital India Trust's community-development programmes across Healthcare, Education, Awareness, Disaster Preparedness and Response, Livelihoods, and Donation-supported projects.",
  path: "/causes/",
  image: VERIFIED_IMAGES.guardianAwareness.url,
});

export default function CausesPage() {
  const featuredStories = ARTICLES.slice(0, 3);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Causes" },
        ]}
        eyebrow="OUR CAUSES"
        title="Community Programmes Built Around Everyday Needs"
        description="Vital India Trust takes an interconnected, community-development approach: when children learn in supportive centres, parents engage openly, families access preventive care, and livelihoods grow stronger, entire villages thrive together."
        image={VERIFIED_IMAGES.guardianAwareness}
        tone="primary"
      />

      {/* Community-Development Approach Intro */}
      <section className="border-b border-[#E4E5DA] bg-white py-10 sm:py-12 md:py-14">
        <div className="container-editorial">
          <MotionReveal>
            <div className="grid grid-cols-1 gap-8 rounded-md border border-[#E4E5DA] bg-[#F7F4E9] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="INTEGRATED COMMUNITY DEVELOPMENT"
                  title="Why Our Programmes Work Together"
                />
                <p className="mt-3.5 text-base leading-relaxed text-[#343A32]">
                  In underserved villages, education, health, and household livelihoods are
                  deeply connected. A child cannot focus in class without clean water or
                  preventive healthcare, and families facing economic uncertainty often feel
                  forced to pull children out of school.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#737B70]">
                  Each of Vital India Trust’s six programme categories addresses a vital piece
                  of community dignity—rooted in local centres, trusted coordinators, and
                  direct community participation.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="space-y-3 rounded-md border border-[#E4E5DA] bg-white p-5">
                  <div className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.12em] text-[#244B35]">
                    Direct Programme Navigation
                  </div>
                  <ul className="divide-y divide-[#E4E5DA]">
                    {PROGRAMMES.map((prog) => (
                      <li key={prog.slug}>
                        <Link
                          href={`/category/${prog.slug}/`}
                          className="group flex items-center justify-between py-2.5 text-sm font-medium text-[#244B35] transition-colors hover:text-[#1A3827]"
                        >
                          <span>{prog.title}</span>
                          <ArrowRight
                            className="h-4 w-4 text-[#737B70] transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-[#244B35]"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* All 6 Programme Cards */}
      <section className="border-b border-[#E4E5DA] bg-[#F7F4E9] py-10 sm:py-12 md:py-14">
        <div className="container-editorial">
          <MotionReveal>
            <SectionHeading
              eyebrow="EXPLORE EVERY CATEGORY"
              title="All Six Community Causes"
              description="Select any programme below to explore its focus areas, local activities, related stories, and photography."
            />
          </MotionReveal>

          <MotionStagger className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMMES.map((programme) => (
              <MotionItem key={programme.slug} className="h-full">
                <ProgrammeCard programme={programme} />
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* Recent Field Stories */}
      <section className="bg-[#E6EBD9] py-10 sm:py-12 md:py-14">
        <div className="container-editorial">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="STORIES FROM THE FIELD"
                title="Recent Community Updates"
                description="See how these programmes translate into real moments on the ground."
              />
              <Link
                href="/blog/"
                className="link-editorial group inline-flex shrink-0 items-center gap-1.5 self-start font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#244B35] hover:text-[#1A3827] sm:self-auto"
              >
                View All Stories
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </MotionReveal>

          <MotionStagger className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredStories.map((article) => (
              <MotionItem key={article.slug} className="h-full">
                <ArticleCard article={article} />
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      <DonateCtaSection
        heading="Support a Community Programme Today"
        description="Learn how your contribution or partnership enquiry can back vital local education, healthcare, awareness, and relief efforts."
      />
    </>
  );
}
