"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations";

interface ApiResponse {
  ok: boolean;
  message: string;
  deliveryMode?: "configured" | "pending_email_transport";
}

export function ContactForm() {
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "success" | "error";
    message: string;
    deliveryMode?: string;
  }>({ status: "idle", message: "" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      consent: false,
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: "idle", message: "" });
    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as ApiResponse;

      if (!response.ok || !data.ok) {
        setSubmitState({
          status: "error",
          message:
            data.message ||
            "We could not process your message right now. Please review your details and try again.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message: data.message,
        deliveryMode: data.deliveryMode,
      });
      reset();
    } catch {
      setSubmitState({
        status: "error",
        message:
          "A network error occurred while submitting your enquiry. Please try again in a moment.",
      });
    }
  };

  return (
    <div className="rounded-md border border-theme-border bg-theme-surface p-6 sm:p-8">
      <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-theme-heading">
        Send an Enquiry
      </h2>
      <p className="mt-1.5 text-sm text-theme-muted">
        Fields marked with <span className="font-semibold text-theme-heading">*</span> are
        required.
      </p>

      {submitState.status === "success" && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-md border border-brand-primary/20 bg-theme-soft/65 p-4 text-sm text-theme-heading"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-icon" aria-hidden="true" />
          <div>
            <p className="font-semibold">{submitState.message}</p>
            {submitState.deliveryMode === "pending_email_transport" && (
              <p className="mt-1.5 text-xs text-theme-muted">
                Integration note: Your enquiry passed API validation cleanly; live inbox
                delivery activates once Vital India Trust configures an SMTP or transactional
                email provider in environment settings.
              </p>
            )}
          </div>
        </div>
      )}

      {submitState.status === "error" && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
          <p>{submitState.message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Leave empty</label>
          <input
            id="contact-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.06em] text-theme-heading"
            >
              Your Name <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="Enter your full name"
              {...register("name")}
              className="mt-2 w-full rounded-[4px] border border-theme-border bg-theme-surface px-3.5 py-2.5 text-sm text-theme-text placeholder:text-theme-muted/80 focus:border-brand-primary focus:outline-none"
            />
            {errors.name && (
              <p id="contact-name-error" className="mt-1.5 text-xs text-red-700">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.06em] text-theme-heading"
            >
              Your Email <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              placeholder="you@example.com"
              {...register("email")}
              className="mt-2 w-full rounded-[4px] border border-theme-border bg-theme-surface px-3.5 py-2.5 text-sm text-theme-text placeholder:text-theme-muted/80 focus:border-brand-primary focus:outline-none"
            />
            {errors.email && (
              <p id="contact-email-error" className="mt-1.5 text-xs text-red-700">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.06em] text-theme-heading"
          >
            Subject <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            placeholder="Programme enquiry, volunteering, or partnership"
            {...register("subject")}
            className="mt-2 w-full rounded-[4px] border border-theme-border bg-theme-surface px-3.5 py-2.5 text-sm text-theme-text placeholder:text-theme-muted/80 focus:border-brand-primary focus:outline-none"
          />
          {errors.subject && (
            <p id="contact-subject-error" className="mt-1.5 text-xs text-red-700">
              {errors.subject.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.06em] text-theme-heading"
          >
            Your Message <span className="font-normal text-theme-muted">(Optional)</span>
          </label>
          <textarea
            id="contact-message"
            rows={5}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            placeholder="Share how you would like to connect with Vital India Trust..."
            {...register("message")}
            className="mt-2 w-full rounded-[4px] border border-theme-border bg-theme-surface px-3.5 py-2.5 text-sm text-theme-text placeholder:text-theme-muted/80 focus:border-brand-primary focus:outline-none"
          />
          {errors.message && (
            <p id="contact-message-error" className="mt-1.5 text-xs text-red-700">
              {errors.message.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex items-start gap-3 text-xs leading-relaxed text-theme-text">
            <input
              type="checkbox"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "contact-consent-error" : undefined}
              {...register("consent")}
              className="mt-0.5 h-4 w-4 rounded border-theme-border accent-brand-primary"
            />
            <span>
              I consent to Vital India Trust storing and reviewing the details submitted in this
              form in accordance with the{" "}
              <Link href="/privacy-policy/" className="font-semibold text-link-accent hover:underline">
                Privacy Policy
              </Link>{" "}
              so the team can respond to my enquiry. <span aria-hidden="true">*</span>
            </span>
          </label>
          {errors.consent && (
            <p id="contact-consent-error" className="mt-1.5 text-xs text-red-700">
              {errors.consent.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary-cta inline-flex items-center gap-2 rounded-[4px] px-6 py-3.5 font-[family-name:var(--font-poppins)] text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Message...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
}
