import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="bg-[#F7F4E9] py-16 md:py-24">
      <div className="container-editorial max-w-2xl text-center">
        <span className="inline-block rounded-[3px] bg-[#E6EBD9] px-3 py-1 font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em] text-[#244B35]">
          Page Not Found · 404
        </span>
        <h1 className="heading-page mt-5 text-[#244B35]">
          We Couldn’t Find That Page
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#737B70]">
          The page you are looking for may have moved or is not available. Explore our
          programmes, read community stories, or return to the homepage.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="btn-primary-cta inline-flex items-center gap-2 rounded-[4px] px-6 py-3 font-[family-name:var(--font-poppins)] text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link
            href="/causes/"
            className="btn-secondary-cta inline-flex items-center gap-2 rounded-[4px] px-6 py-3 font-[family-name:var(--font-poppins)] text-sm font-semibold"
          >
            Explore Causes
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
