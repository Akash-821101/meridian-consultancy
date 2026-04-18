"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormData } from "@/lib/validation";

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "var(--color-bg-raised)",
  border: "1px solid var(--color-rule)",
  borderRadius: "var(--radius-sm)",
  padding: "0.875rem 1rem",
  fontFamily: "var(--font-body)",
  fontSize: "var(--text-sm)",
  color: "var(--color-text)",
  outline: "none",
  transition: "border-color var(--duration-fast)",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-xs)",
  color: "var(--color-text-subtle)",
  textTransform: "uppercase",
  letterSpacing: "0.1em",
  marginBottom: "0.5rem",
};

const errorStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-xs)",
  color: "var(--color-error)",
  marginTop: "0.375rem",
};

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    const subject = encodeURIComponent(`Engagement Enquiry — ${data.company}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nCompany: ${data.company}\nEmail: ${data.email}\nBudget: ${data.budget}\n\n${data.message}`
    );
    window.location.href = `mailto:advisory@meridian-group.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="py-16 text-center"
        role="status"
        aria-live="polite"
        style={{
          border: "1px solid var(--color-rule)",
          borderRadius: "var(--radius-md)",
          padding: "3rem",
        }}
      >
        <span
          className="block mb-4 uppercase tracking-widest"
          style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-accent)" }}
        >
          Received
        </span>
        <h3
          className="mb-4"
          style={{ fontFamily: "var(--font-headline)", fontSize: "var(--text-2xl)", fontWeight: 400, color: "var(--color-text)" }}
        >
          Thank you for reaching out.
        </h3>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-text-muted)", lineHeight: 1.7 }}>
          A member of the Meridian partnership will be in touch within 2 business days to discuss your
          engagement needs.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" style={labelStyle}>Full Name</label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            {...register("name")}
            style={{
              ...inputStyle,
              borderColor: errors.name ? "var(--color-error)" : "var(--color-rule)",
            }}
            onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "var(--color-accent)"; }}
            onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = errors.name ? "var(--color-error)" : "var(--color-rule)"; }}
          />
          {errors.name && <p style={errorStyle} role="alert">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="company" style={labelStyle}>Company</label>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            {...register("company")}
            style={{
              ...inputStyle,
              borderColor: errors.company ? "var(--color-error)" : "var(--color-rule)",
            }}
            onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "var(--color-accent)"; }}
            onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = errors.company ? "var(--color-error)" : "var(--color-rule)"; }}
          />
          {errors.company && <p style={errorStyle} role="alert">{errors.company.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="email" style={labelStyle}>Email Address</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          {...register("email")}
          style={{
            ...inputStyle,
            borderColor: errors.email ? "var(--color-error)" : "var(--color-rule)",
          }}
          onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "var(--color-accent)"; }}
          onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = errors.email ? "var(--color-error)" : "var(--color-rule)"; }}
        />
        {errors.email && <p style={errorStyle} role="alert">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="budget" style={labelStyle}>Engagement Budget</label>
        <select
          id="budget"
          {...register("budget")}
          style={{
            ...inputStyle,
            borderColor: errors.budget ? "var(--color-error)" : "var(--color-rule)",
            cursor: "pointer",
          }}
        >
          <option value="">Select a range</option>
          <option value="under-250k">Under $250K</option>
          <option value="250k-1m">$250K – $1M</option>
          <option value="1m-5m">$1M – $5M</option>
          <option value="above-5m">Above $5M</option>
        </select>
        {errors.budget && <p style={errorStyle} role="alert">{errors.budget.message}</p>}
      </div>

      <div>
        <label htmlFor="message" style={labelStyle}>Tell us about the engagement</label>
        <textarea
          id="message"
          rows={6}
          {...register("message")}
          style={{
            ...inputStyle,
            borderColor: errors.message ? "var(--color-error)" : "var(--color-rule)",
            resize: "vertical",
          }}
          onFocus={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = "var(--color-accent)"; }}
          onBlur={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = errors.message ? "var(--color-error)" : "var(--color-rule)"; }}
        />
        {errors.message && <p style={errorStyle} role="alert">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="self-start uppercase tracking-widest px-8 py-3.5 transition-opacity hover:opacity-80 disabled:opacity-50"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "var(--text-xs)",
          letterSpacing: "0.1em",
          background: "var(--color-accent)",
          color: "var(--color-bg)",
          borderRadius: "var(--radius-sm)",
          border: "none",
          cursor: isSubmitting ? "not-allowed" : "pointer",
        }}
      >
        {isSubmitting ? "Sending…" : "Submit Enquiry"}
      </button>
    </form>
  );
}
