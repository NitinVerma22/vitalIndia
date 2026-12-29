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
    <div className="rounded-md border border-[#E4E5DA] bg-white p-6 sm:p-8">
      <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#244B35]">
        Send an Enquiry
      </h2>
      <p className="mt-1.5 text-sm text-[#737B70]">
        Fields marked with <span className="font-semibold text-[#244B35]">*</span> are
        required.
      </p>

      {submitState.status === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-md border border-[#244B35]/20 bg-[#E6EBD9]/70 p-4 text-sm text-[#244B35]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#244B35]" aria-hidden="true" />
          <div>
            <p className="font-semibold">{submitState.message}</p>
            {submitState.deliveryMode === "pending_email_transport" && (
              <p className="mt-1.5 text-xs text-[#737B70]">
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
          className="mt-5 flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
          <p>{submitState.message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 space-y-4">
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.06em] text-[#244B35]"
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
              className="mt-1.5 w-full rounded-[4px] border border-[#E4E5DA] bg-white px-3.5 py-2.5 text-sm text-[#343A32] placeholder:text-[#737B70]/80 focus:border-[#244B35] focus:outline-none"
            />
            {errors.name && (
              <p id="contact-name-error" className="mt-1 text-xs text-red-700">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.06em] text-[#244B35]"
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
              className="mt-1.5 w-full rounded-[4px] border border-[#E4E5DA] bg-white px-3.5 py-2.5 text-sm text-[#343A32] placeholder:text-[#737B70]/80 focus:border-[#244B35] focus:outline-none"
            />
            {errors.email && (
              <p id="contact-email-error" className="mt-1 text-xs text-red-700">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.06em] text-[#244B35]"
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
            className="mt-1.5 w-full rounded-[4px] border border-[#E4E5DA] bg-white px-3.5 py-2.5 text-sm text-[#343A32] placeholder:text-[#737B70]/80 focus:border-[#244B35] focus:outline-none"
          />
          {errors.subject && (
            <p id="contact-subject-error" className="mt-1 text-xs text-red-700">
              {errors.subject.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.06em] text-[#244B35]"
          >
            Your Message <span className="font-normal text-[#737B70]">(Optional)</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            placeholder="Share how you would like to connect with Vital India Trust..."
            {...register("message")}
            className="mt-1.5 w-full rounded-[4px] border border-[#E4E5DA] bg-white px-3.5 py-2.5 text-sm text-[#343A32] placeholder:text-[#737B70]/80 focus:border-[#244B35] focus:outline-none"
          />
          {errors.message && (
            <p id="contact-message-error" className="mt-1 text-xs text-red-700">
              {errors.message.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex items-start gap-3 text-xs leading-relaxed text-[#343A32]">
            <input
              type="checkbox"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "contact-consent-error" : undefined}
              {...register("consent")}
              className="mt-0.5 h-4 w-4 rounded border-[#E4E5DA] accent-[#244B35]"
            />
            <span>
              I consent to Vital India Trust storing and reviewing the details submitted in this
              form in accordance with the{" "}
              <Link href="/privacy-policy/" className="font-semibold text-[#244B35] hover:underline">
                Privacy Policy
              </Link>{" "}
              so the team can respond to my enquiry. <span aria-hidden="true">*</span>
            </span>
          </label>
          {errors.consent && (
            <p id="contact-consent-error" className="mt-1 text-xs text-red-700">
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
