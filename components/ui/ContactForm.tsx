"use client";

import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { LIMITS, validateContact, type ContactErrors } from "@/lib/contact";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-base placeholder:text-muted/70 focus:border-accent focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-accent/30 aria-[invalid=true]:border-red-600 dark:aria-[invalid=true]:border-red-400";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const { errors: clientErrors } = validateContact(values);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      setStatus("error");
      setMessage("Please fix the highlighted fields.");
      const firstInvalid = Object.keys(clientErrors)[0];
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; errors?: ContactErrors };
      if (!res.ok) {
        setErrors(json.errors ?? {});
        throw new Error(json.error ?? "Something went wrong.");
      }
      form.reset();
      setStatus("success");
      setMessage("Thanks! Your message is on its way — I'll reply soon.");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const field = (name: keyof ContactErrors) => ({
    name,
    id: `contact-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  const fieldError = (name: keyof ContactErrors) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input
            {...field("name")}
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            className={inputClass}
          />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input
            {...field("email")}
            type="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email}
            className={inputClass}
          />
          {fieldError("email")}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea {...field("message")} rows={6} required maxLength={LIMITS.message} className={inputClass} />
        {fieldError("message")}
      </div>

      {/* Honeypot field for bots — hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          {status === "sending" ? "Sending…" : "Send message"}
        </button>

        <p role="status" aria-live="polite" className="text-sm">
          {status === "success" && (
            <span className="inline-flex items-center gap-1.5 text-green-700 dark:text-green-400">
              <CircleCheck className="size-4" aria-hidden="true" />
              {message}
            </span>
          )}
          {status === "error" && message && (
            <span className="inline-flex items-center gap-1.5 text-red-700 dark:text-red-400">
              <CircleAlert className="size-4" aria-hidden="true" />
              {message}
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
