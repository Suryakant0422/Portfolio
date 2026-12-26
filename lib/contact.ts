/** Shared contact-form validation, used by both the form and the API route. */

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

export const LIMITS = { name: 100, email: 200, message: 5000 } as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(input: Partial<Record<keyof ContactPayload, unknown>>): {
  data: ContactPayload;
  errors: ContactErrors;
} {
  const data: ContactPayload = {
    name: typeof input.name === "string" ? input.name.trim() : "",
    email: typeof input.email === "string" ? input.email.trim() : "",
    message: typeof input.message === "string" ? input.message.trim() : "",
  };
  const errors: ContactErrors = {};

  if (!data.name) errors.name = "Please enter your name.";
  else if (data.name.length > LIMITS.name) errors.name = "Name is too long.";

  if (!data.email) errors.email = "Please enter your email.";
  else if (data.email.length > LIMITS.email || !EMAIL_RE.test(data.email))
    errors.email = "Please enter a valid email address.";

  if (!data.message) errors.message = "Please write a message.";
  else if (data.message.length < 10) errors.message = "Message should be at least 10 characters.";
  else if (data.message.length > LIMITS.message) errors.message = "Message is too long.";

  return { data, errors };
}
