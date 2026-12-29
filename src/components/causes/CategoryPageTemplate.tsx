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
      <section className="bg-theme-surface py-14 md:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <MotionReveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="PROGRAMME APPROACH"
                title="How This Work Happens"
              />
              <p className="mt-4 text-base leading-relaxed text-theme-text">
                {programme.howWorkHappens}
              </p>

              <div className="mt-8 rounded-md border border-theme-border bg-theme-bg p-6">
                <h3 className="font-[family-name:var(--font-poppins)] text-sm font-semibold uppercase tracking-[0.1em] text-theme-heading">
                  Key Documented Activities
                </h3>
                <ul className="mt-4 space-y-3">
                  {programme.activities.map((activity) => (
                    <li key={activity} className="flex items-start gap-2.5 text-sm text-theme-text">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-icon"
                        aria-hidden="true"
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {programme.verificationNote && (
                <div className="mt-5 flex items-start gap-3 rounded-md border border-brand-secondary/60 bg-theme-soft/55 p-4 text-xs leading-relaxed text-theme-text">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-icon"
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
              <MotionStagger className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {programme.focusAreas.map((area, index) => (
                  <MotionItem key={area.title} className="h-full">
                    <div className="card-interactive h-full rounded-md border border-theme-border bg-theme-bg p-6 hover:border-brand-primary/45">
                      <div className="font-[family-name:var(--font-poppins)] text-xs font-bold tracking-[0.12em] text-accent-icon">
                        0{index + 1}
                      </div>
                      <h3 className="mt-2 font-[family-name:var(--font-poppins)] text-lg font-semibold text-theme-heading">
                        {area.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-theme-muted">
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
      <section className="border-y border-theme-border bg-theme-soft py-14 md:py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="FIELD UPDATES"
              title={`Stories from ${programme.shortTitle}`}
              description="Verified community activities and updates connected to this programme area."
            />
            <Link
              href="/blog/"
              className="group inline-flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-theme-heading transition-colors hover:text-link-accent"
            >
              View All Stories
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {stories.length > 0 ? (
            <MotionStagger className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {stories.map((story) => (
                <MotionItem key={story.slug} className="h-full">
                  <ArticleCard article={story} />
                </MotionItem>
              ))}
            </MotionStagger>
          ) : (
            <MotionReveal>
              <div className="mt-8 rounded-md border border-theme-border bg-theme-surface p-6 sm:p-8">
                <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-theme-heading">
                  Verified Livelihood Case Studies Pending Publication
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-theme-muted">
                  While Vital India Trust documents supporting micro-business evaluation and
                  economic upliftment initiatives, individual beneficiary profiles and field
                  outcomes for this category will be published once participant consent and
                  documentation are finalized. Meanwhile, explore related community outreach
                  in our Awareness and Education stories.
                </p>
                <Link
                  href="/blog/"
                  className="group mt-4 inline-flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-link-accent hover:underline"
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

      {/* Authentic Photo Strip */}
      <section className="bg-theme-bg py-14 md:py-20">
        <div className="container-editorial">
          <MotionReveal>
            <SectionHeading
              eyebrow="IN THE COMMUNITY"
              title="Authentic Field Photographs"
              description="Documentary moments connected to this area of Vital India Trust’s community work."
            />
          </MotionReveal>

          <MotionStagger className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programme.galleryImages.map((img) => (
              <MotionItem key={img.url}>
                <figure className="card-interactive group overflow-hidden rounded-md border border-theme-border bg-theme-surface hover:border-brand-primary/45">
                  <div
                    className={cn(
                      "relative w-full overflow-hidden bg-theme-soft",
                      img.orientation === "portrait" ? "aspect-[4/5]" : "aspect-[16/10]"
                    )}
                  >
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
                    <figcaption className="border-t border-theme-border bg-theme-surface px-4 py-3 text-xs leading-relaxed text-theme-muted">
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
      <section className="border-t border-theme-border bg-theme-surface py-14 md:py-20">
        <div className="container-editorial">
          <MotionReveal>
            <SectionHeading
              eyebrow="RELATED CAUSES"
              title="Connected Community Programmes"
              description="Explore how Vital India Trust links education, healthcare, awareness, and relief work across villages."
            />
          </MotionReveal>
          <MotionStagger className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
