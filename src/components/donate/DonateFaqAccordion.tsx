"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FaqItem {
  question: string;
  answer: string;
}

const DONATION_FAQS: FaqItem[] = [
  {
    question: "Why is online payment checkout currently marked as pending?",
    answer:
      "Vital India Trust is confirming official payment gateway credentials, verified bank transfer instructions, and receipt compliance procedures before accepting direct online transactions. Until verified credentials are active, supporters can submit a donation enquiry and receive current official details directly from the team.",
  },
  {
    question: "Are tax exemption certificates (such as 80G/12A) or FCRA approvals listed here?",
    answer:
      "We do not display tax-exemption, registration, or FCRA claims without verified documentary records. Verified legal registration details, PAN/80G/12A/FCRA applicability, and official receipt procedures will be published transparently prior to activating online payments.",
  },
  {
    question: "Can I direct my support toward a specific programme like Education or Healthcare?",
    answer:
      "Yes. You can indicate whether you wish to support Education, Healthcare, Awareness Programmes, Livelihoods, Disaster Preparedness & Response, Clean Water & Essentials, or General Community Support in the enquiry form.",
  },
  {
    question: "How can organizations or families inquire about community partnerships?",
    answer:
      "Use either the Donation Enquiry form on this page (selecting Institutional / Partner) or the Contact page to start a conversation with the Vital India Trust team about current community priorities.",
  },
];

export function DonateFaqAccordion() {
  const prefersReduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-theme-border rounded-md border border-theme-border bg-theme-surface">
      {DONATION_FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-theme-soft/50 sm:px-6 sm:py-5"
            >
              <span className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-theme-heading sm:text-base">
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-theme-heading transition-transform duration-200",
                  isOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden border-t border-theme-border/60 bg-theme-bg/50"
                >
                  <div className="px-5 py-4 text-sm leading-relaxed text-theme-muted sm:px-6">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
