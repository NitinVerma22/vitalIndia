import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Info, MapPin } from "lucide-react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { DonateCtaSection } from "@/components/common/DonateCtaSection";
import { MotionItem, MotionReveal, MotionStagger } from "@/components/common/MotionWrapper";
import { ARTICLES, getArticleBySlug, getRelatedArticles } from "@/data/articles";
import { getProgrammeBySlug } from "@/data/programmes";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { cn } from "@/lib/utils";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return buildPageMetadata({
      title: "Story Not Found | Vital India Trust",
      description: "The requested story could not be found.",
      path: `/blog/${slug}/`,
    });
  }

  return buildPageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/blog/${article.slug}/`,
    image: article.image.url,
    type: "article",
    publishedTime: article.archiveDate,
  });
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedProgramme = getProgrammeBySlug(article.categorySlug);
  const relatedStories = getRelatedArticles(article, 3);

  const articleSchema = buildArticleSchema(article);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog/" },
    { name: article.categoryLabel, path: `/category/${article.categorySlug}/` },
    { name: article.title, path: `/blog/${article.slug}/` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article className="bg-white">
        {/* Header Band */}
        <header className="border-b border-[#E4E5DA] bg-[#F7F4E9] py-8 md:py-12">
          <div className="container-editorial max-w-4xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Blog", href: "/blog/" },
                {
                  label: article.categoryLabel,
                  href: `/category/${article.categorySlug}/`,
                },
                { label: article.title },
              ]}
            />

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <Link
                href={`/category/${article.categorySlug}/`}
                className="btn-primary-cta rounded-[3px] px-3 py-1 font-[family-name:var(--font-poppins)] font-semibold"
              >
                {article.categoryLabel}
              </Link>

              {article.secondaryCategorySlug && article.secondaryCategoryLabel && (
                <Link
                  href={`/category/${article.secondaryCategorySlug}/`}
                  className="rounded-[3px] border border-[#E4E5DA] bg-white px-3 py-1 font-[family-name:var(--font-poppins)] font-medium text-[#244B35] transition-colors hover:border-[#244B35] hover:bg-[#E6EBD9]"
                >
                  {article.secondaryCategoryLabel}
                </Link>
              )}
            </div>

            <h1 className="heading-page mt-4 break-words text-[#244B35]">
              {article.title}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-[#737B70] sm:text-lg">
              {article.excerpt}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E4E5DA] pt-4 text-xs text-[#737B70]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#244B35]" aria-hidden="true" />
                <span>{article.eventDateLabel}</span>
              </span>
              {article.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#244B35]" aria-hidden="true" />
                  <span>{article.location}</span>
                </span>
              )}
            </div>
          </div>
        </header>

        {/* Story Body & Related Programme */}
        <div className="container-editorial py-10 md:py-12">
          <div className="mx-auto max-w-4xl">
            <figure className="overflow-hidden rounded-md border border-[#E4E5DA] bg-[#E6EBD9]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={article.image.url}
                  alt={article.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className={cn(
                    "object-cover",
                    article.image.focusTop ? "object-top" : "object-center"
                  )}
                />
              </div>
              {article.image.caption && (
                <figcaption className="border-t border-[#E4E5DA] bg-white px-5 py-3 text-xs text-[#737B70]">
                  {article.image.caption}
                </figcaption>
              )}
            </figure>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Main Copy */}
              <MotionReveal className="space-y-4 lg:col-span-8">
                {article.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-[1.78] text-[#343A32]"
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="mt-6 rounded-md border border-[#E4E5DA] bg-[#F7F4E9] p-5 sm:p-6">
                  <h2 className="font-[family-name:var(--font-poppins)] text-sm font-semibold uppercase tracking-[0.12em] text-[#244B35]">
                    Story Highlights
                  </h2>
                  <ul className="mt-3.5 space-y-2.5">
                    {article.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#343A32]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#244B35]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Date & Verification Transparency */}
                <div className="flex items-start gap-3 rounded-md border border-[#E4E5DA] bg-[#E6EBD9]/50 p-4 text-xs leading-relaxed text-[#737B70]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#244B35]" aria-hidden="true" />
                  <div className="space-y-1">
                    <p>
                      <strong className="font-semibold text-[#244B35]">
                        Source Record Note:
                      </strong>{" "}
                      {article.dateVerificationNote}
                    </p>
                    {article.editorialNote && <p>{article.editorialNote}</p>}
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/blog/"
                    className="group inline-flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#244B35] hover:underline"
                  >
                    <ArrowLeft
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                    Back to All Community Stories
                  </Link>
                </div>
              </MotionReveal>

              {/* Related Programme Sidebar */}
              <aside className="lg:col-span-4">
                {relatedProgramme && (
                  <MotionReveal delay={0.08}>
                    <div className="rounded-md border border-[#E4E5DA] bg-[#F7F4E9] p-6 lg:sticky lg:top-24">
                      <span className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#244B35]">
                        Related Programme
                      </span>
                      <h2 className="mt-1.5 font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#244B35]">
                        {relatedProgramme.title}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-[#737B70]">
                        {relatedProgramme.tagline}
                      </p>
                      <div className="mt-4 flex flex-col gap-2.5">
                        <Link
                          href={`/category/${relatedProgramme.slug}/`}
                          className="btn-secondary-cta group inline-flex items-center justify-center gap-1.5 rounded-[4px] px-4 py-2.5 font-[family-name:var(--font-poppins)] text-xs font-semibold"
                        >
                          Explore {relatedProgramme.shortTitle}
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                        <Link
                          href="/donate/"
                          className="btn-primary-cta inline-flex items-center justify-center rounded-[4px] px-4 py-2.5 font-[family-name:var(--font-poppins)] text-xs font-semibold"
                        >
                          Support This Cause
                        </Link>
                      </div>
                    </div>
                  </MotionReveal>
                )}
              </aside>
            </div>
          </div>
        </div>
      </article>

      {/* Related Stories */}
      <section className="border-t border-[#E4E5DA] bg-[#E6EBD9] py-10 sm:py-12 md:py-14">
        <div className="container-editorial">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em] text-[#244B35]">
                  KEEP READING
                </span>
                <h2 className="heading-section mt-1 text-[#244B35]">
                  Related Community Stories
                </h2>
              </div>
              <Link
                href="/blog/"
                className="link-editorial group inline-flex items-center gap-1.5 self-start font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#244B35] sm:self-auto"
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
            {relatedStories.map((rel) => (
              <MotionItem key={rel.slug} className="h-full">
                <ArticleCard article={rel} />
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      <DonateCtaSection />
    </>
  );
}
