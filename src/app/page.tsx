import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { ProgrammeCard } from "@/components/causes/ProgrammeCard";
import { DonateCtaSection } from "@/components/common/DonateCtaSection";
import { ImageGallery } from "@/components/common/ImageGallery";
import { MotionItem, MotionReveal, MotionStagger } from "@/components/common/MotionWrapper";
import { SectionHeading } from "@/components/common/SectionHeading";
import { HeroSection } from "@/components/home/HeroSection";
import { ImpactSection } from "@/components/home/ImpactSection";
import { ARTICLES } from "@/data/articles";
import { HOMEPAGE_PROGRAMME_SLUGS, PROGRAMMES } from "@/data/programmes";
import {
  APPROACH_PILLARS,
  GALLERY_ITEMS,
  VERIFIED_IMAGES,
} from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Vital India Trust | Education, Healthcare & Community Development",
  description:
    "Vital India Trust works to uplift underserved communities through education, healthcare, livelihoods, awareness and disaster response. Discover our work and support lasting change.",
  path: "/",
  image: VERIFIED_IMAGES.republicDay.url,
});

export default function HomePage() {
  const featuredProgrammes = HOMEPAGE_PROGRAMME_SLUGS.map((slug) =>
    PROGRAMMES.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const topCauses = featuredProgrammes.slice(0, 2);
  const bottomCauses = featuredProgrammes.slice(2);

  const featuredStorySlugs = [
    "lucknow-visiting-a-zoo",
    "vaccination-camp",
    "community-centre-inauguration-by-dm",
    "blanket-distribution",
  ];
  const featuredStories = featuredStorySlugs
    .map((slug) => ARTICLES.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const introImage = VERIFIED_IMAGES.childrenEducation;

  return (
    <>
      {/* SECTION 1 — HERO */}
      <HeroSection />

      {/* SECTION 2 — INTRODUCTION */}
      <section className="border-b border-theme-border bg-theme-intro py-16 md:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <MotionReveal direction="right" className="lg:col-span-5">
              <figure className="card-interactive group overflow-hidden rounded-md border border-theme-border bg-theme-bg">
                <div className="relative aspect-[5/6] w-full overflow-hidden">
                  <Image
                    src={introImage.url}
                    alt={introImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="border-t border-theme-border bg-theme-surface px-4 py-3 text-xs text-theme-muted">
                  {introImage.caption}
                </figcaption>
              </figure>
            </MotionReveal>

            <MotionReveal delay={0.08} className="lg:col-span-7">
              <SectionHeading
                eyebrow="WHO WE ARE"
                title="Change Begins With Opportunity"
              />
              <p className="mt-5 text-base leading-relaxed text-theme-text md:text-[1.0625rem]">
                Every community deserves the opportunity to grow, learn and thrive. We work
                with people and local communities to understand their needs and support
                meaningful, sustainable development.
              </p>
              <p className="mt-4 text-base leading-relaxed text-theme-muted">
                From village community centres and adult literacy circles to preventive
                vaccination camps, parent counselling, clean water access, and winter relief,
                Vital India Trust focuses on practical initiatives shaped alongside local
                families.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <Link
                  href="/about/"
                  className="btn-primary-cta group inline-flex w-full items-center justify-center gap-2 rounded-[4px] px-6 py-3 font-[family-name:var(--font-poppins)] text-sm font-semibold sm:w-auto"
                >
                  About Vital India
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/arif/"
                  className="link-editorial group inline-flex items-center justify-center gap-1.5 py-2 font-[family-name:var(--font-poppins)] text-sm font-semibold text-theme-heading transition-colors hover:text-link-accent sm:justify-start"
                >
                  Read Our Family Mission
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* SECTION 3 — OUR CAUSES */}
      <section className="border-b border-theme-border bg-theme-causes py-16 md:py-24">
        <div className="container-editorial">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="OUR CAUSES"
                title="Programmes Rooted in Practical Support"
                description="Explore how Vital India Trust works across core areas of community wellbeing and development."
              />
              <Link
                href="/causes/"
                className="link-editorial group inline-flex shrink-0 items-center gap-1.5 self-start font-[family-name:var(--font-poppins)] text-sm font-semibold text-theme-heading transition-colors hover:text-link-accent sm:self-auto"
              >
                View All Programmes
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-10 space-y-6">
            <MotionStagger className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {topCauses.map((programme) => (
                <MotionItem key={programme.slug} className="h-full">
                  <ProgrammeCard programme={programme} featured />
                </MotionItem>
              ))}
            </MotionStagger>

            <MotionStagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {bottomCauses.map((programme) => (
                <MotionItem key={programme.slug} className="h-full">
                  <ProgrammeCard programme={programme} />
                </MotionItem>
              ))}
            </MotionStagger>
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR APPROACH */}
      <section className="border-b border-theme-border bg-theme-approach py-16 md:py-24">
        <div className="container-editorial">
          <MotionReveal>
            <SectionHeading
              eyebrow="OUR APPROACH"
              title="Listen. Collaborate. Create Change."
              description="Our work is rooted in dignity, inclusion, and consistent partnership with local people."
              tone="approach"
            />
          </MotionReveal>

          <MotionStagger className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {APPROACH_PILLARS.map((pillar) => (
              <MotionItem key={pillar.number} className="h-full">
                <div className="card-interactive h-full rounded-md border border-[var(--border-approach)] bg-[var(--card-approach-bg)] p-6 sm:p-7">
                  <div className="font-[family-name:var(--font-poppins)] text-3xl font-bold text-[var(--text-approach-num)]">
                    {pillar.number}
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-poppins)] text-xl font-semibold text-[var(--text-approach-heading)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-approach-body)]">
                    {pillar.description}
                  </p>
                </div>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* SECTION 5 — VERIFIED IMPACT */}
      <ImpactSection />

      {/* SECTION 6 — FEATURED STORIES */}
      <section className="border-b border-theme-border bg-theme-stories py-16 md:py-24">
        <div className="container-editorial">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="FEATURED STORIES"
                title="Stories from the Communities We Serve"
                description="Real updates across education, preventive healthcare, community centre milestones, and seasonal relief."
              />
              <Link
                href="/blog/"
                className="link-editorial group inline-flex shrink-0 items-center gap-1.5 self-start font-[family-name:var(--font-poppins)] text-sm font-semibold text-theme-heading transition-colors hover:text-link-accent sm:self-auto"
              >
                Read All Stories
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </MotionReveal>

          <MotionStagger className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredStories.map((story) => (
              <MotionItem key={story.slug} className="h-full">
                <ArticleCard article={story} />
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* SECTION 7 — GALLERY */}
      <section className="bg-theme-gallery py-16 md:py-24">
        <div className="container-editorial">
          <MotionReveal>
            <SectionHeading
              eyebrow="IN PICTURES"
              title="Moments That Make a Difference"
              description="Authentic documentary photographs from Vital India Trust’s community centres, literacy circles, water access installations, and relief efforts."
            />
          </MotionReveal>

          <div className="mt-10">
            <ImageGallery items={GALLERY_ITEMS} />
          </div>
        </div>
      </section>

      {/* SECTION 8 — DONATION CTA */}
      <DonateCtaSection
        heading="Together, We Can Make a Difference."
        description="Your support can help strengthen community-led initiatives and create opportunities for a better tomorrow."
      />
    </>
  );
}
