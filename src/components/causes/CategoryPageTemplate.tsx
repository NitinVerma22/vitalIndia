import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { ProgrammeCard } from "@/components/causes/ProgrammeCard";
import { DonateCtaSection } from "@/components/common/DonateCtaSection";
import { MotionItem, MotionReveal, MotionStagger } from "@/components/common/MotionWrapper";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { getArticlesByCategory } from "@/data/articles";
import { getRelatedProgrammes } from "@/data/programmes";
import type { ProgrammeCategory } from "@/types";
import { cn } from "@/lib/utils";

interface CategoryPageTemplateProps {
  programme: ProgrammeCategory;
}

export function CategoryPageTemplate({ programme }: CategoryPageTemplateProps) {
  const stories = getArticlesByCategory(programme.slug);
  const relatedProgrammes = getRelatedProgrammes(programme.relatedSlugs);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Causes", href: "/causes/" },
          { label: programme.title },
        ]}
        eyebrow={programme.eyebrow}
        title={programme.title}
        description={programme.intro}
        image={programme.heroImage}
        tone="primary"
      />

      {/* How the Work Happens + Focus Areas */}
      <section className="bg-white py-10 sm:py-12 md:py-14">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <MotionReveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="PROGRAMME APPROACH"
                title="How This Work Happens"
              />
              <p className="mt-3.5 text-base leading-relaxed text-[#343A32]">
                {programme.howWorkHappens}
              </p>

              <div className="mt-6 rounded-md border border-[#E4E5DA] bg-[#F7F4E9] p-5">
                <h3 className="font-[family-name:var(--font-poppins)] text-sm font-semibold uppercase tracking-[0.1em] text-[#244B35]">
                  Key Documented Activities
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {programme.activities.map((activity) => (
                    <li key={activity} className="flex items-start gap-2.5 text-sm text-[#343A32]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#244B35]"
                        aria-hidden="true"
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {programme.verificationNote && (
                <div className="mt-4 flex items-start gap-3 rounded-md border border-[#A8B99A]/60 bg-[#E6EBD9]/60 p-4 text-xs leading-relaxed text-[#343A32]">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#244B35]"
                    aria-hidden="true"
                  />
                  <p>{programme.verificationNote}</p>
                </div>
              )}
            </MotionReveal>

            <div className="lg:col-span-7">
              <MotionReveal>
                <SectionHeading
                  eyebrow="FOCUS AREAS"
                  title={`Core Priorities in ${programme.shortTitle}`}
                />
              </MotionReveal>
              <MotionStagger className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {programme.focusAreas.map((area, index) => (
                  <MotionItem key={area.title} className="h-full">
                    <div className="card-interactive h-full rounded-md border border-[#E4E5DA] bg-[#F7F4E9] p-5 hover:border-[#244B35]/45">
                      <div className="font-[family-name:var(--font-poppins)] text-xs font-bold tracking-[0.12em] text-[#244B35]">
                        0{index + 1}
                      </div>
                      <h3 className="mt-1.5 font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#244B35]">
                        {area.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#737B70]">
                        {area.description}
                      </p>
                    </div>
                  </MotionItem>
                ))}
              </MotionStagger>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Stories in this Category */}
      <section className="border-y border-[#E4E5DA] bg-[#E6EBD9] py-10 sm:py-12 md:py-14">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="FIELD UPDATES"
              title={`Stories from ${programme.shortTitle}`}
              description="Verified community activities and updates connected to this programme area."
            />
            <Link
              href="/blog/"
              className="group inline-flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#244B35] transition-colors hover:text-[#1A3827]"
            >
              View All Stories
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {stories.length > 0 ? (
            <MotionStagger className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {stories.map((story) => (
                <MotionItem key={story.slug} className="h-full">
                  <ArticleCard article={story} />
                </MotionItem>
              ))}
            </MotionStagger>
          ) : (
            <MotionReveal>
              <div className="mt-6 rounded-md border border-[#E4E5DA] bg-white p-6 sm:p-8">
                <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#244B35]">
                  Verified Livelihood Case Studies Pending Publication
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#737B70]">
                  While Vital India Trust documents supporting micro-business evaluation and
                  economic upliftment initiatives, individual beneficiary profiles and field
                  outcomes for this category will be published once participant consent and
                  documentation are finalized. Meanwhile, explore related community outreach
                  in our Awareness and Education stories.
                </p>
                <Link
                  href="/blog/"
                  className="group mt-4 inline-flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#244B35] hover:underline"
                >
                  Explore Community Stories
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </MotionReveal>
          )}
        </div>
      </section>

      {/* Authentic Photo Strip — uniform 4:3 containers across every card */}
      <section className="bg-[#F7F4E9] py-10 sm:py-12 md:py-14">
        <div className="container-editorial">
          <MotionReveal>
            <SectionHeading
              eyebrow="IN THE COMMUNITY"
              title="Authentic Field Photographs"
              description="Documentary moments connected to this area of Vital India Trust’s community work."
            />
          </MotionReveal>

          <MotionStagger className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programme.galleryImages.map((img) => (
              <MotionItem key={img.url} className="h-full">
                <figure className="card-interactive group flex h-full flex-col overflow-hidden rounded-md border border-[#E4E5DA] bg-white hover:border-[#244B35]/45">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E6EBD9]">
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={cn(
                        "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]",
                        img.focusTop ? "object-top" : "object-center"
                      )}
                    />
                  </div>
                  {img.caption && (
                    <figcaption className="flex-1 border-t border-[#E4E5DA] bg-white px-4 py-3 text-xs leading-relaxed text-[#737B70]">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* Related Programmes */}
      <section className="border-t border-[#E4E5DA] bg-white py-10 sm:py-12 md:py-14">
        <div className="container-editorial">
          <MotionReveal>
            <SectionHeading
              eyebrow="RELATED CAUSES"
              title="Connected Community Programmes"
              description="Explore how Vital India Trust links education, healthcare, awareness, and relief work across villages."
            />
          </MotionReveal>
          <MotionStagger className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedProgrammes.map((rel) => (
              <MotionItem key={rel.slug} className="h-full">
                <ProgrammeCard programme={rel} />
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      <DonateCtaSection
        heading={`Support Vital India’s ${programme.title} Work`}
        description="Every enquiry or contribution helps sustain local centres, health outreach, awareness sessions, and essential community support."
      />
    </>
  );
}
