"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { MotionItem, MotionReveal, MotionStagger } from "@/components/common/MotionWrapper";
import type { Article } from "@/types";
import { cn } from "@/lib/utils";

interface BlogArchiveClientProps {
  articles: Article[];
}

const FILTER_OPTIONS = [
  { slug: "all", label: "All Stories" },
  { slug: "education", label: "Education" },
  { slug: "healthcare", label: "Healthcare" },
  { slug: "awareness-programme", label: "Awareness" },
  { slug: "disaster-preparedness-and-response", label: "Disaster Response" },
  { slug: "livelihoods", label: "Livelihoods" },
  { slug: "donation", label: "Donation" },
];

const ITEMS_PER_PAGE = 6;

export function BlogArchiveClient({ articles }: BlogArchiveClientProps) {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const featuredArticle = articles[0];

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedFilter === "all" ||
        article.categorySlug === selectedFilter ||
        article.secondaryCategorySlug === selectedFilter;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.categoryLabel.toLowerCase().includes(q) ||
        (article.location?.toLowerCase().includes(q) ?? false);
      return matchesCategory && matchesSearch;
    });
  }, [articles, selectedFilter, query]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedArticles = filteredArticles.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleFilterChange = (slug: string) => {
    setSelectedFilter(slug);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Featured Lead Story (when viewing default unfiltered state) */}
      {selectedFilter === "all" && !query.trim() && featuredArticle && (
        <MotionReveal>
          <div className="mb-3.5 flex items-center gap-2.5">
            <span className="inline-block h-[2px] w-6 bg-[#A8B99A]" aria-hidden="true" />
            <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em] text-[#244B35]">
              Featured Community Story
            </span>
          </div>
          <ArticleCard article={featuredArticle} variant="featured" />
        </MotionReveal>
      )}

      {/* Filter Tabs + Search Input */}
      <div className="flex flex-col justify-between gap-4 border-y border-[#E4E5DA] py-4 lg:flex-row lg:items-center">
        <div
          role="tablist"
          aria-label="Filter stories by programme category"
          className="flex flex-wrap gap-2"
        >
          {FILTER_OPTIONS.map((filter) => (
            <button
              key={filter.slug}
              type="button"
              role="tab"
              aria-selected={selectedFilter === filter.slug}
              onClick={() => handleFilterChange(filter.slug)}
              className={cn(
                "min-h-[38px] rounded-[4px] border px-3.5 py-2 font-[family-name:var(--font-poppins)] text-xs font-semibold transition-all duration-200 active:scale-[0.98]",
                selectedFilter === filter.slug
                  ? "border-[#244B35] bg-[#244B35] text-white"
                  : "border-[#E4E5DA] bg-white text-[#343A32] hover:border-[#244B35] hover:text-[#244B35]"
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="blog-search" className="sr-only">
            Search community stories
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737B70]"
            aria-hidden="true"
          />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search stories or locations..."
            className="min-h-[42px] w-full rounded-[4px] border border-[#E4E5DA] bg-white py-2.5 pl-9 pr-3 text-sm text-[#343A32] placeholder:text-[#737B70] focus:border-[#244B35] focus:outline-none"
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#737B70]">
        <span>
          Showing {paginatedArticles.length} of {filteredArticles.length} documented{" "}
          {filteredArticles.length === 1 ? "story" : "stories"}
        </span>
        {totalPages > 1 && (
          <span>
            Page {safePage} of {totalPages}
          </span>
        )}
      </div>

      {/* Story Grid */}
      {paginatedArticles.length > 0 ? (
        <MotionStagger
          key={`${selectedFilter}-${safePage}-${query}`}
          immediate
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {paginatedArticles.map((article) => (
            <MotionItem key={article.slug} className="h-full">
              <ArticleCard article={article} />
            </MotionItem>
          ))}
        </MotionStagger>
      ) : (
        <div className="rounded-md border border-[#E4E5DA] bg-[#E6EBD9]/50 p-8 text-center sm:p-10">
          <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#244B35]">
            No stories match this filter yet
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm text-[#737B70]">
            {selectedFilter === "livelihoods"
              ? "Approved micro-business and livelihood field stories are pending consent and final editorial verification before publication."
              : "Try clearing your search term or selecting All Stories above."}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedFilter("all");
              setQuery("");
              setCurrentPage(1);
            }}
            className="btn-primary-cta mt-5 rounded-[4px] px-5 py-2.5 font-[family-name:var(--font-poppins)] text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Blog pagination"
          className="flex flex-wrap items-center justify-center gap-2 border-t border-[#E4E5DA] pt-6"
        >
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={safePage === 1}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-[4px] border border-[#E4E5DA] bg-white px-3.5 py-2 text-xs font-semibold text-[#244B35] transition-colors hover:border-[#244B35] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              type="button"
              onClick={() => setCurrentPage(pageNum)}
              aria-current={safePage === pageNum ? "page" : undefined}
              className={cn(
                "h-10 w-10 rounded-[4px] border font-[family-name:var(--font-poppins)] text-xs font-semibold transition-colors",
                safePage === pageNum
                  ? "border-[#244B35] bg-[#244B35] text-white"
                  : "border-[#E4E5DA] bg-white text-[#343A32] hover:border-[#244B35]"
              )}
            >
              {pageNum}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-[4px] border border-[#E4E5DA] bg-white px-3.5 py-2 text-xs font-semibold text-[#244B35] transition-colors hover:border-[#244B35] disabled:cursor-not-allowed disabled:opacity-45"
          >
            Next
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
}
