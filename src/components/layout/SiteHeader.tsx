"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { ScrollProgressBar } from "@/components/common/MotionWrapper";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { PRIMARY_NAVIGATION } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileCausesOpen, setMobileCausesOpen] = useState(false);
  const [desktopCausesPath, setDesktopCausesPath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mobileOpen = mobileOpenPath === pathname;
  const desktopCausesOpen = desktopCausesPath === pathname;

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDesktopCausesPath(null);
        setMobileOpenPath(null);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDesktopCausesPath(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const openDesktopMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setDesktopCausesPath(pathname);
  };

  const scheduleCloseDesktopMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setDesktopCausesPath(null);
    }, 150);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-theme-border bg-theme-header/95 backdrop-blur-sm transition-colors">
      <div className="container-editorial flex h-[68px] items-center justify-between gap-2 sm:h-[74px] sm:gap-4 md:h-[82px]">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 focus-visible:rounded-sm"
          aria-label="Vital India Trust — Home"
        >
          <Image
            src={SITE_CONFIG.logo.url}
            alt={SITE_CONFIG.logo.alt}
            width={SITE_CONFIG.logo.width}
            height={SITE_CONFIG.logo.height}
            priority
            className="h-8 w-auto object-contain sm:h-10 xl:h-11"
          />
        </Link>

        {/* Desktop Navigation — carefully tuned at 1024px+ so zero wrapping occurs */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-3.5 lg:flex xl:gap-6"
        >
          {PRIMARY_NAVIGATION.map((item) => {
            if (item.children) {
              const causesActive =
                pathname.startsWith("/causes") || pathname.startsWith("/category");
              return (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={openDesktopMenu}
                  onMouseLeave={scheduleCloseDesktopMenu}
                >
                  <div className="flex items-center gap-0.5">
                    <Link
                      href={item.href}
                      className={cn(
                        "whitespace-nowrap font-[family-name:var(--font-poppins)] text-[13.5px] font-medium transition-colors hover:text-link-accent xl:text-[14.5px]",
                        causesActive
                          ? "font-semibold text-brand-primary"
                          : "text-theme-heading"
                      )}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={desktopCausesOpen}
                      aria-haspopup="true"
                      aria-label="Toggle Causes programme menu"
                      onClick={() =>
                        setDesktopCausesPath((prev) =>
                          prev === pathname ? null : pathname
                        )
                      }
                      className="rounded p-1 text-theme-heading transition-colors hover:bg-theme-soft hover:text-link-accent"
                    >
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          desktopCausesOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {desktopCausesOpen && (
                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        role="region"
                        aria-label="Causes programmes submenu"
                        className="absolute left-1/2 top-full z-50 mt-3 w-[560px] -translate-x-1/2 rounded-md border border-theme-border bg-theme-surface p-4 shadow-lg"
                      >
                        <div className="mb-3 flex items-center justify-between border-b border-theme-border pb-2.5">
                          <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.12em] text-theme-muted">
                            Our Programmes
                          </span>
                          <Link
                            href="/causes/"
                            onClick={() => setDesktopCausesPath(null)}
                            className="group inline-flex items-center gap-1 text-xs font-semibold text-link-accent hover:underline"
                          >
                            View All Causes
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setDesktopCausesPath(null)}
                              className={cn(
                                "group rounded p-2.5 transition-all duration-150 hover:translate-x-0.5 hover:bg-theme-soft",
                                pathname === child.href && "bg-theme-soft"
                              )}
                            >
                              <div className="font-[family-name:var(--font-poppins)] text-[13.5px] font-semibold text-theme-heading transition-colors group-hover:text-link-accent">
                                {child.label}
                              </div>
                              <p className="mt-0.5 text-xs leading-snug text-theme-muted">
                                {child.description}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative whitespace-nowrap py-1 font-[family-name:var(--font-poppins)] text-[13.5px] font-medium transition-colors hover:text-link-accent xl:text-[14.5px]",
                  isActive(item.href)
                    ? "font-semibold text-brand-primary after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-brand-secondary"
                    : "text-theme-heading after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-brand-secondary after:transition-transform after:duration-200 hover:after:scale-x-100"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Theme Switcher + Donate CTA */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <ThemeToggle className="hidden lg:inline-flex" />

          <Link
            href="/donate/"
            className="btn-primary-cta hidden whitespace-nowrap rounded-[4px] px-4 py-2.5 font-[family-name:var(--font-poppins)] text-sm font-semibold lg:inline-flex xl:px-5"
          >
            Donate Now
          </Link>

          <ThemeToggle compact className="h-9 w-9 sm:h-10 sm:w-10 lg:hidden" />

          <Link
            href="/donate/"
            className="btn-primary-cta whitespace-nowrap rounded-[4px] px-2.5 py-2 font-[family-name:var(--font-poppins)] text-xs font-semibold sm:px-3.5 sm:text-sm lg:hidden"
          >
            Donate
          </Link>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-theme-border bg-theme-surface text-theme-heading transition-colors hover:bg-theme-soft sm:h-10 sm:w-10 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() =>
              setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
            }
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-theme-border bg-theme-surface lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="container-editorial flex max-h-[calc(100vh-72px)] flex-col gap-1 overflow-y-auto py-5"
            >
              <div className="mb-3 flex items-center justify-between border-b border-theme-border pb-3">
                <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.1em] text-theme-muted">
                  Theme Style
                </span>
                <ThemeToggle />
              </div>

              {PRIMARY_NAVIGATION.map((item) => {
                if (item.children) {
                  return (
                    <div
                      key={item.label}
                      className="border-b border-theme-border/70 py-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpenPath(null)}
                          className="py-2 font-[family-name:var(--font-poppins)] text-base font-medium text-theme-heading"
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-expanded={mobileCausesOpen}
                          aria-label="Expand Causes submenu"
                          onClick={() => setMobileCausesOpen((prev) => !prev)}
                          className="flex h-10 w-10 items-center justify-center rounded text-theme-heading hover:bg-theme-soft"
                        >
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform duration-200",
                              mobileCausesOpen && "rotate-180"
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                      <AnimatePresence>
                        {mobileCausesOpen && (
                          <motion.div
                            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="mb-2 ml-3 flex flex-col gap-1 overflow-hidden border-l-2 border-brand-secondary pl-3.5"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={() => setMobileOpenPath(null)}
                                className="py-2 text-sm font-medium text-theme-text hover:text-link-accent"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpenPath(null)}
                    className={cn(
                      "border-b border-theme-border/70 py-3 font-[family-name:var(--font-poppins)] text-base font-medium transition-colors",
                      isActive(item.href)
                        ? "font-semibold text-brand-primary"
                        : "text-theme-text"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-4">
                <Link
                  href="/donate/"
                  onClick={() => setMobileOpenPath(null)}
                  className="btn-primary-cta flex w-full items-center justify-center gap-2 rounded-[4px] px-5 py-3.5 font-[family-name:var(--font-poppins)] text-sm font-semibold"
                >
                  Donate Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Reading Progress Bar */}
      <ScrollProgressBar />
    </header>
  );
}
