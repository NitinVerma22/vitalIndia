"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";
import {
  donationEnquirySchema,
  type DonationEnquiryValues,
} from "@/lib/validations";
import { cn } from "@/lib/utils";

const PROGRAMME_OPTIONS: {
  value: DonationEnquiryValues["programmeArea"];
  label: string;
  hint: string;
}[] = [
  {
    value: "general-support",
    label: "General Community Support",
    hint: "Directed where community needs are most immediate across programmes.",
  },
  {
    value: "education",
    label: "Education & Community Centres",
    hint: "Supports learning spaces, children’s schooling, and adult literacy.",
  },
  {
    value: "healthcare",
    label: "Healthcare & Camps",
    hint: "Supports health outreach, preventive drives, and urgent medical aid.",
  },
  {
    value: "awareness-programme",
    label: "Awareness Programme",
    hint: "Supports parent counselling, guardian sessions, and scheme access.",
  },
  {
    value: "livelihoods",
    label: "Livelihoods & Micro-Enterprise",
    hint: "Supports evaluation and guidance for family economic stability.",
  },
  {
    value: "disaster-preparedness-and-response",
    label: "Disaster Preparedness & Response",
    hint: "Supports seasonal winter blankets, food relief, and shelter outreach.",
  },
  {
    value: "clean-water-and-essentials",
    label: "Clean Water & Essential Infrastructure",
    hint: "Supports hand pump installations and direct household necessities.",
  },
];

export function DonationEnquiryForm() {
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const {
    register,
    control,
    setValue,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DonationEnquiryValues>({
    resolver: zodResolver(donationEnquirySchema),
    defaultValues: {
      programmeArea: "general-support",
      supportFrequency: "one-time",
      name: "",
      email: "",
      phone: "",
      message: "",
      consent: false,
      website: "",
    },
  });

  const selectedProgramme = useWatch({ control, name: "programmeArea" });
  const selectedFrequency = useWatch({ control, name: "supportFrequency" });

  const onSubmit = async (values: DonationEnquiryValues) => {
    setSubmitState({ status: "idle", message: "" });
    try {
      const response = await fetch("/api/donation-enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as { ok: boolean; message: string };
      if (!response.ok || !data.ok) {
        setSubmitState({
          status: "error",
          message:
            data.message ||
            "Unable to submit your support enquiry right now. Please verify your entries.",
        });
        return;
      }
      setSubmitState({
        status: "success",
        message: data.message,
      });
      reset();
    } catch {
      setSubmitState({
        status: "error",
        message: "A network error occurred. Please try again shortly.",
      });
    }
  };

  return (
    <div className="rounded-md border border-theme-border bg-theme-surface p-6 sm:p-8">
      <div className="mb-6 flex items-start gap-3 rounded-md border border-brand-secondary/60 bg-theme-soft/65 p-4 text-xs leading-relaxed text-theme-text">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-icon" aria-hidden="true" />
        <div>
          <strong className="font-semibold text-theme-heading">
            Online Payment Integration Pending Verification:
          </strong>{" "}
          Official payment gateway credentials, verified bank transfer details, receipt workflows,
          and statutory registration disclosures are awaiting confirmation from Vital India Trust.
          No card or UPI payment is processed on this page yet. Submit a support enquiry below to
          connect directly with the team regarding current project needs.
        </div>
      </div>

      {submitState.status === "success" && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-md border border-brand-primary/20 bg-theme-soft/65 p-4 text-sm text-theme-heading"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-icon" aria-hidden="true" />
          <p className="font-medium">{submitState.message}</p>
        </div>
      )}

      {submitState.status === "error" && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
          <p>{submitState.message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="donate-website">Leave empty</label>
          <input
            id="donate-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        {/* Support Frequency */}
        <div>
          <span className="block font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.06em] text-theme-heading">
            Type of Contribution Interest
          </span>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {[
              { value: "one-time", label: "One-Time Support" },
              { value: "monthly", label: "Ongoing / Monthly" },
              { value: "institutional-csr", label: "Institutional / Partner" },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  setValue(
                    "supportFrequency",
                    opt.value as DonationEnquiryValues["supportFrequency"],
                    { shouldValidate: true }
                  )
                }
                className={cn(
                  "rounded-[4px] border px-3.5 py-2.5 text-center font-[family-name:var(--font-poppins)] text-xs font-semibold transition-colors",
                  selectedFrequency === opt.value
                    ? "border-brand-primary bg-brand-primary text-white"
                    : "border-theme-border bg-theme-bg text-theme-text hover:border-brand-primary"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Programme Designation */}
        <div>
          <label
            htmlFor="donate-programme"
            className="block font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.06em] text-theme-heading"
          >
            Preferred Programme Area <span aria-hidden="true">*</span>
          </label>
          <select
            id="donate-programme"
            {...register("programmeArea")}
            className="mt-2 w-full rounded-[4px] border border-theme-border bg-theme-surface px-3.5 py-2.5 text-sm text-theme-text focus:border-brand-primary focus:outline-none"
          >
            {PROGRAMME_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-theme-muted">
            {PROGRAMME_OPTIONS.find((p) => p.value === selectedProgramme)?.hint}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="donate-name"
              className="block font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.06em] text-theme-heading"
            >
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              id="donate-name"
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "donate-name-error" : undefined}
              placeholder="Your name"
              {...register("name")}
              className="mt-2 w-full rounded-[4px] border border-theme-border bg-theme-surface px-3.5 py-2.5 text-sm text-theme-text focus:border-brand-primary focus:outline-none"
            />
            {errors.name && (
              <p id="donate-name-error" className="mt-1.5 text-xs text-red-700">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="donate-email"
              className="block font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.06em] text-theme-heading"
            >
              Email Address <span aria-hidden="true">*</span>
            </label>
            <input
              id="donate-email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "donate-email-error" : undefined}
              placeholder="you@example.com"
              {...register("email")}
              className="mt-2 w-full rounded-[4px] border border-theme-border bg-theme-surface px-3.5 py-2.5 text-sm text-theme-text focus:border-brand-primary focus:outline-none"
            />
            {errors.email && (
              <p id="donate-email-error" className="mt-1.5 text-xs text-red-700">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="donate-phone"
            className="block font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.06em] text-theme-heading"
          >
            Phone Number <span className="font-normal text-theme-muted">(Optional)</span>
          </label>
          <input
            id="donate-phone"
            type="tel"
            autoComplete="tel"
            placeholder="Optional contact number"
            {...register("phone")}
            className="mt-2 w-full rounded-[4px] border border-theme-border bg-theme-surface px-3.5 py-2.5 text-sm text-theme-text focus:border-brand-primary focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-700">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="donate-message"
            className="block font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.06em] text-theme-heading"
          >
            Enquiry Details <span className="font-normal text-theme-muted">(Optional)</span>
          </label>
          <textarea
            id="donate-message"
            rows={4}
            placeholder="Share if you would like details about a specific community project, in-kind support, or verified bank/receipt details..."
            {...register("message")}
            className="mt-2 w-full rounded-[4px] border border-theme-border bg-theme-surface px-3.5 py-2.5 text-sm text-theme-text focus:border-brand-primary focus:outline-none"
          />
        </div>

        <div>
          <label className="flex items-start gap-3 text-xs leading-relaxed text-theme-text">
            <input
              type="checkbox"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "donate-consent-error" : undefined}
              {...register("consent")}
              className="mt-0.5 h-4 w-4 rounded border-theme-border accent-brand-primary"
            />
            <span>
              I understand this form submits a donation support enquiry rather than an instant
              card payment, and I consent to Vital India Trust contacting me regarding current
              contribution options. <span aria-hidden="true">*</span>
            </span>
          </label>
          {errors.consent && (
            <p id="donate-consent-error" className="mt-1.5 text-xs text-red-700">
              {errors.consent.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary-cta inline-flex w-full items-center justify-center gap-2 rounded-[4px] px-6 py-3.5 font-[family-name:var(--font-poppins)] text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting Enquiry...
            </>
          ) : (
            "Submit Donation Enquiry"
          )}
        </button>
      </form>
    </div>
  );
}
