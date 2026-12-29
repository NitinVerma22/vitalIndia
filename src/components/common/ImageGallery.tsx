"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { MotionItem, MotionStagger } from "@/components/common/MotionWrapper";
import type { GalleryItem } from "@/types";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  items: GalleryItem[];
  enableFilter?: boolean;
}

export function ImageGallery({ items, enableFilter = false }: ImageGalleryProps) {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = ["All", ...Array.from(new Set(items.map((item) => item.category)))];
  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const closeModal = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);
  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeModal, showPrev, showNext]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null;

  return (
    <div>
      {enableFilter && (
        <div
          role="tablist"
          aria-label="Filter gallery by programme"
          className="mb-8 flex flex-wrap gap-2"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => {
                setSelectedCategory(cat);
                setActiveIndex(null);
              }}
              className={cn(
                "min-h-[38px] rounded-[4px] border px-3.5 py-2 font-[family-name:var(--font-poppins)] text-xs font-semibold transition-all duration-200 active:scale-[0.98]",
                selectedCategory === cat
                  ? "border-brand-primary bg-brand-primary text-white"
                  : "border-theme-border bg-theme-surface text-theme-text hover:border-brand-primary hover:text-theme-heading"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Asymmetric responsive editorial gallery spanning cleanly on tablet (sm:col-span-2) & desktop (lg:col-span-6) */}
      <MotionStagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
        {filteredItems.map((item, idx) => {
          const isWide =
            item.image.orientation === "landscape" &&
            (idx === 1 || idx === 6 || idx === 7);
          const colClass = isWide ? "sm:col-span-2 lg:col-span-6" : "lg:col-span-3";
          const aspectClass = isWide ? "aspect-[16/10]" : "aspect-[4/5]";

          return (
            <MotionItem key={item.id} className={colClass}>
              <figure className="card-interactive group flex h-full flex-col overflow-hidden rounded-md border border-theme-border bg-theme-surface hover:border-brand-primary/45">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "relative block w-full overflow-hidden bg-theme-soft text-left",
                    aspectClass
                  )}
                  aria-label={`View larger photo: ${item.title}`}
                >
                  <Image
                    src={item.image.url}
                    alt={item.image.alt}
                    fill
                    sizes={
                      isWide
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    }
                    className={cn(
                      "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]",
                      item.image.focusTop ? "object-top" : "object-center"
                    )}
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-white/95 text-theme-heading opacity-90 shadow-xs transition-all duration-200 sm:opacity-0 sm:group-hover:scale-105 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="flex-1 border-t border-theme-border p-4">
                  <span className="block font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.1em] text-link-accent">
                    {item.category}
                  </span>
                  <div className="mt-1 font-[family-name:var(--font-poppins)] text-sm font-semibold text-theme-heading">
                    {item.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-theme-muted">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            </MotionItem>
          );
        })}
      </MotionStagger>

      {/* Lightbox Modal with smooth entrance/exit */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-primary/90 p-3 backdrop-blur-xs sm:p-5"
            onClick={closeModal}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-md bg-theme-surface shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 border-b border-theme-border px-4 py-3 sm:px-5 sm:py-3.5">
                <div className="min-w-0">
                  <span className="block font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-link-accent">
                    {activeItem.category}
                  </span>
                  <h3 className="truncate font-[family-name:var(--font-poppins)] text-sm font-semibold text-theme-heading sm:text-base">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close image preview"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-theme-border text-theme-heading transition-colors hover:bg-theme-soft"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex max-h-[62vh] min-h-[240px] w-full items-center justify-center bg-theme-bg p-3 sm:min-h-[300px] sm:p-4">
                <Image
                  src={activeItem.image.url}
                  alt={activeItem.image.alt}
                  width={activeItem.image.width}
                  height={activeItem.image.height}
                  className="max-h-[58vh] w-auto rounded object-contain"
                />
              </div>

              <div className="flex flex-col justify-between gap-3 border-t border-theme-border bg-theme-surface px-4 py-3.5 sm:flex-row sm:items-center sm:px-5 sm:py-4">
                <p className="text-xs text-theme-text sm:text-sm">{activeItem.caption}</p>
                <div className="flex shrink-0 items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photograph"
                    className="inline-flex h-10 w-10 items-center justify-center rounded border border-theme-border text-theme-heading transition-colors hover:bg-theme-soft"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="inline-flex h-10 w-10 items-center justify-center rounded border border-theme-border text-theme-heading transition-colors hover:bg-theme-soft"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
