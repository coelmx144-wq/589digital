"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  Phone,
  Loader2,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const serviceOptions = [
  "Web Development",
  "Custom Software",
  "AI Integration",
  "Local SEO",
  "Maintenance & Support",
  "Not sure yet",
];

const budgetOptions = [
  "Under $1k",
  "$1k – $5k",
  "$5k – $15k",
  "$15k+",
  "Need to discuss",
];

type FormState = {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  existingWebsite: string;
  service: string;
  budget: string;
  description: string;
};

const initial: FormState = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  existingWebsite: "",
  service: "",
  budget: "",
  description: "",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted">(
    "idle"
  );
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );

  const update = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = "Required";
    if (!form.email.trim()) next.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email";
    if (!form.description.trim()) next.description = "Tell us a bit about your project";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    // Static-site fallback: open the user's mail client with the inquiry
    // pre-filled. To switch to a real submission backend (recommended),
    // see the comment block in src/components/sections/Contact.tsx
    // and replace this block with a fetch() to your endpoint (Formspree, Basin,
    // Web3Forms, Resend, or a custom API route on a separate host).
    const subject = `New 589 Digital inquiry from ${form.fullName}`;
    const body = [
      `Name: ${form.fullName}`,
      `Business: ${form.businessName || "—"}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "—"}`,
      `Existing website: ${form.existingWebsite || "—"}`,
      `Service: ${form.service || "—"}`,
      `Budget: ${form.budget || "—"}`,
      "",
      "Project description:",
      form.description,
    ].join("\n");

    const mailto = `mailto:hello@589digital.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    if (typeof window !== "undefined") {
      window.location.href = mailto;
    }
    setStatus("submitted");
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 border-t border-[var(--border-subtle)] bg-[#131313]"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-block h-px w-10 bg-[var(--gold)]" />
                <span
                  className="text-xs uppercase tracking-[0.22em] text-[var(--gold)]"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  Start a Project
                </span>
              </div>
              <h2
                className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05]"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Tell us about your{" "}
                <span className="gold-text">vision.</span>
              </h2>
              <p className="mt-5 text-[var(--text-secondary)] text-lg leading-relaxed max-w-md">
                The more context you share, the better we can come prepared.
                We respond to every inquiry within one business day.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-10 space-y-4">
                <a
                  href="mailto:hello@589digital.com"
                  className="group flex items-center gap-3 text-[var(--text-primary)] hover:text-[var(--gold)] transition-colors"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--gold)] group-hover:bg-[var(--gold-soft)] transition-colors">
                    <Mail size={16} aria-hidden="true" />
                  </span>
                  <span className="text-sm">hello@589digital.com</span>
                </a>
                <a
                  href="tel:+19073986563"
                  className="group flex items-center gap-3 text-[var(--text-primary)] hover:text-[var(--gold)] transition-colors"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--gold)] group-hover:bg-[var(--gold-soft)] transition-colors">
                    <Phone size={16} aria-hidden="true" />
                  </span>
                  <span className="text-sm">(907) 398-6563</span>
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-7 md:p-10">
                {status === "submitted" ? (
                  <div className="py-10 text-center">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--gold-soft)] text-[var(--gold)] mb-5">
                      <CheckCircle2 size={22} aria-hidden="true" />
                    </div>
                    <h3
                      className="text-2xl font-semibold tracking-tight"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      Thanks — your mail client should be opening.
                    </h3>
                    <p className="mt-3 text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                      If nothing happened, email{" "}
                      <a
                        href="mailto:hello@589digital.com"
                        className="text-[var(--gold)] underline-offset-2 hover:underline"
                      >
                        hello@589digital.com
                      </a>{" "}
                      directly and we&apos;ll get back to you within one business
                      day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus("idle");
                        setForm(initial);
                      }}
                      className="mt-7 inline-flex items-center gap-2 h-11 px-5 rounded-md border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field
                        label="Full name"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={update("fullName")}
                        error={errors.fullName}
                        required
                        autoComplete="name"
                      />
                      <Field
                        label="Business name"
                        name="businessName"
                        type="text"
                        value={form.businessName}
                        onChange={update("businessName")}
                        autoComplete="organization"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field
                        label="Email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={update("email")}
                        error={errors.email}
                        required
                        autoComplete="email"
                      />
                      <Field
                        label="Phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={update("phone")}
                        autoComplete="tel"
                      />
                    </div>

                    <Field
                      label="Existing website"
                      name="existingWebsite"
                      type="url"
                      value={form.existingWebsite}
                      onChange={update("existingWebsite")}
                      placeholder="https://"
                      autoComplete="url"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Select
                        label="Service of interest"
                        name="service"
                        value={form.service}
                        onChange={update("service")}
                        options={serviceOptions}
                      />
                      <Select
                        label="Estimated budget"
                        name="budget"
                        value={form.budget}
                        onChange={update("budget")}
                        options={budgetOptions}
                      />
                    </div>

                    <Textarea
                      label="Project description"
                      name="description"
                      value={form.description}
                      onChange={update("description")}
                      error={errors.description}
                      required
                      rows={5}
                    />

                    <div className="flex items-start gap-3 pt-2">
                      <input
                        id="consent"
                        type="checkbox"
                        required
                        className="mt-1 h-4 w-4 rounded border-[var(--border-medium)] bg-[#1a1a1a] text-[var(--gold)] focus:ring-[var(--gold)] focus:ring-offset-0"
                      />
                      <label
                        htmlFor="consent"
                        className="text-xs text-[var(--text-muted)] leading-relaxed"
                      >
                        I agree to be contacted about this inquiry. No marketing
                        spam, no third-party sharing.
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="group mt-2 inline-flex items-center justify-center gap-2 h-14 w-full sm:w-auto sm:px-8 rounded-md bg-[var(--gold)] hover:bg-[var(--gold-hover)] text-[#181818] font-semibold transition-colors disabled:opacity-60"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Sending
                        </>
                      ) : (
                        <>
                          Request a Consultation
                          <ArrowRight
                            size={16}
                            aria-hidden="true"
                            className="transition-transform group-hover:translate-x-0.5"
                          />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  value,
  onChange,
  placeholder,
  required,
  error,
  autoComplete,
}: {
  label: string;
  name: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] mb-2"
      >
        {label}
        {required && <span className="text-[var(--gold)] ml-1">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className={`w-full h-12 px-4 rounded-md bg-[#1a1a1a] border ${
          error ? "border-red-500/60" : "border-[var(--border-subtle)]"
        } text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold)] focus:outline-none transition-colors`}
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}

function Select({
  label,
  name,
  value,
  onChange,
  options,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] mb-2"
      >
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full h-12 px-4 rounded-md bg-[#1a1a1a] border border-[var(--border-subtle)] text-[var(--text-primary)] focus:border-[var(--gold)] focus:outline-none transition-colors appearance-none cursor-pointer"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23c9a96e' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 1rem center",
          paddingRight: "2.5rem",
        }}
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function Textarea({
  label,
  name,
  value,
  onChange,
  required,
  error,
  rows = 4,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
  error?: string;
  rows?: number;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] mb-2"
      >
        {label}
        {required && <span className="text-[var(--gold)] ml-1">*</span>}
      </label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        rows={rows}
        className={`w-full px-4 py-3 rounded-md bg-[#1a1a1a] border ${
          error ? "border-red-500/60" : "border-[var(--border-subtle)]"
        } text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold)] focus:outline-none transition-colors resize-y`}
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}
