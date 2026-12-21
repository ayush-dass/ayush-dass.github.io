"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Loader2,
  MapPin,
  Send,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeading } from "../MotionPrimitives";
import { LocalTimeCard } from "../LocalTimeCard";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusError, setStatusError] = useState<string>("");

  const isComplete = Boolean(name.trim() && email.trim() && message.trim());
  const isSubmitting = status === "submitting";

  const clearBannerOnEdit = () => {
    if (status === "success" || status === "error") {
      setStatus("idle");
      setStatusError("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        "Please share a short message (at least 10 characters).";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (!WEB3FORMS_KEY) {
      setStatus("error");
      setStatusError(
        "Form endpoint is not configured yet. Please check back shortly."
      );
      return;
    }

    setStatus("submitting");
    setStatusError("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: name.trim(),
          email: email.trim(),
          replyto: email.trim(),
          message: message.trim(),
          subject: `Portfolio Inquiry from ${name.trim()}`,
          from_name: "Ayush Das Portfolio",
          botcheck,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        setErrors({});
      } else {
        setStatus("error");
        setStatusError(
          data.message || "Couldn't send your message right now. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setStatusError(
        "Network error while sending your message. Please try again in a moment."
      );
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      {/* Feathered bookend dot fade dissolving into the continuous canvas */}
      <div
        aria-hidden="true"
        className="bg-section-contact-dots pointer-events-none absolute inset-0"
      />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          index="05"
          eyebrow="Contact"
          title="Let's build something reliable together."
          description="Open to thoughtful engineering conversations, collaborations, and new ideas. Send a message directly below or connect on GitHub."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Direct Links & My Time */}
          <Reveal className="flex flex-col justify-between gap-4 lg:col-span-5">
            {/* GitHub Card */}
            <a
              href={portfolioData.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface group flex items-center justify-between rounded-2xl p-5 transition-all sm:p-6"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]">
                  <Github className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    GitHub
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-[var(--ink)] sm:text-[15px]">
                    github.com/ayush-dass
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                strokeWidth={1.8}
              />
            </a>

            {/* Location Card */}
            <div className="card-surface flex items-center gap-3 rounded-2xl p-5 sm:p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)]">
                <MapPin className="h-4 w-4" strokeWidth={1.8} />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Location
                </p>
                <p className="mt-0.5 font-display text-sm font-semibold text-[var(--ink)] sm:text-[15px]">
                  {portfolioData.profile.currentLocation}
                </p>
                <p className="text-xs text-[var(--ink-muted)]">
                  Originally from {portfolioData.profile.homeLocation}
                </p>
              </div>
            </div>

            {/* Live IST Clock */}
            <LocalTimeCard />
          </Reveal>

          {/* In-Page Web3Forms Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="card-surface flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8"
            >
              <div>
                {/* Silent honeypot spam protection */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-[var(--ink)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      disabled={isSubmitting}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearBannerOnEdit();
                        if (errors.name)
                          setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-all duration-200 focus:border-[var(--accent)]/55 focus:ring-2 focus:ring-[var(--accent-soft)] focus:outline-none disabled:opacity-60"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-[var(--ink)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      disabled={isSubmitting}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearBannerOnEdit();
                        if (errors.email)
                          setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-all duration-200 focus:border-[var(--accent)]/55 focus:ring-2 focus:ring-[var(--accent-soft)] focus:outline-none disabled:opacity-60"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[var(--ink)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={message}
                    disabled={isSubmitting}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      clearBannerOnEdit();
                      if (errors.message)
                        setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Tell me a bit about the role, project, or question..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className="w-full resize-y rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-all duration-200 focus:border-[var(--accent)]/55 focus:ring-2 focus:ring-[var(--accent-soft)] focus:outline-none disabled:opacity-60"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[var(--ink-muted)]">
                    Sends directly to my inbox.
                  </p>

                  <button
                    type="submit"
                    disabled={!isComplete || isSubmitting}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-all duration-200 enabled:hover:scale-[1.02] enabled:hover:opacity-95 enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2} />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-3.5 w-3.5" strokeWidth={1.8} />
                      </>
                    )}
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {status === "success" && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.25 }}
                      role="status"
                      className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--metric)]/25 bg-[var(--metric-soft)] px-4 py-3 text-xs text-[var(--metric)]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.9} />
                      <span>
                        Message sent! Thanks for reaching out — I&apos;ll get back to you soon.
                      </span>
                    </motion.div>
                  )}

                  {status === "error" && (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.25 }}
                      role="alert"
                      className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-xs text-red-600 dark:text-red-400"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.9} />
                      <span>{statusError}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
