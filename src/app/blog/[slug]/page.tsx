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

      <article className="bg-theme-surface">
        {/* Header Band */}
        <header className="border-b border-theme-border bg-theme-bg py-10 md:py-14">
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
                  className="rounded-[3px] border border-theme-border bg-theme-surface px-3 py-1 font-[family-name:var(--font-poppins)] font-medium text-theme-heading transition-colors hover:border-brand-primary hover:bg-theme-soft"
                >
                  {article.secondaryCategoryLabel}
                </Link>
              )}
            </div>

            <h1 className="heading-page mt-4 break-words text-theme-heading">
              {article.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-theme-muted sm:text-lg">
              {article.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-theme-border pt-4 text-xs text-theme-muted">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-accent-icon" aria-hidden="true" />
                <span>{article.eventDateLabel}</span>
              </span>
              {article.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-accent-icon" aria-hidden="true" />
                  <span>{article.location}</span>
                </span>
              )}
            </div>
          </div>
        </header>

        {/* Story Body & Related Programme */}
        <div className="container-editorial py-12 md:py-16">
          <div className="mx-auto max-w-4xl">
            <figure className="overflow-hidden rounded-md border border-theme-border bg-theme-soft">
              <div
                className={cn(
                  "relative w-full",
                  article.image.orientation === "portrait"
                    ? "aspect-[4/5] max-h-[540px]"
                    : "aspect-[16/10]"
                )}
              >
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
                <figcaption className="border-t border-theme-border bg-theme-surface px-5 py-3 text-xs text-theme-muted">
                  {article.image.caption}
                </figcaption>
              )}
            </figure>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Main Copy */}
              <MotionReveal className="space-y-5 lg:col-span-8">
                {article.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-[1.8] text-theme-text"
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="mt-8 rounded-md border border-theme-border bg-theme-bg p-5 sm:p-6">
                  <h2 className="font-[family-name:var(--font-poppins)] text-sm font-semibold uppercase tracking-[0.12em] text-theme-heading">
                    Story Highlights
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {article.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-theme-text"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent-icon"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Date & Verification Transparency */}
                <div className="flex items-start gap-3 rounded-md border border-theme-border bg-theme-soft/50 p-4 text-xs leading-relaxed text-theme-muted">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-icon" aria-hidden="true" />
                  <div className="space-y-1">
                    <p>
                      <strong className="font-semibold text-theme-heading">
                        Source Record Note:
                      </strong>{" "}
                      {article.dateVerificationNote}
                    </p>
                    {article.editorialNote && <p>{article.editorialNote}</p>}
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    href="/blog/"
                    className="group inline-flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-theme-heading hover:text-link-accent hover:underline"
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
                  <MotionReveal delay={0.1}>
                    <div className="rounded-md border border-theme-border bg-theme-bg p-6 lg:sticky lg:top-28">
                      <span className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-link-accent">
                        Related Programme
                      </span>
                      <h2 className="mt-2 font-[family-name:var(--font-poppins)] text-lg font-semibold text-theme-heading">
                        {relatedProgramme.title}
                      </h2>
                      <p className="mt-2.5 text-xs leading-relaxed text-theme-muted">
                        {relatedProgramme.tagline}
                      </p>
                      <div className="mt-5 flex flex-col gap-2.5">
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
      <section className="border-t border-theme-border bg-theme-soft py-14 md:py-20">
        <div className="container-editorial">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em] text-theme-heading">
                  KEEP READING
                </span>
                <h2 className="heading-section mt-1 text-theme-heading">
                  Related Community Stories
                </h2>
              </div>
              <Link
                href="/blog/"
                className="link-editorial group inline-flex items-center gap-1.5 self-start font-[family-name:var(--font-poppins)] text-sm font-semibold text-theme-heading hover:text-link-accent sm:self-auto"
              >
                View All Stories
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </MotionReveal>

          <MotionStagger className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
