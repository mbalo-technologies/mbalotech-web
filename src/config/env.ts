import "server-only";
import { z } from "zod";

const optional = z
  .string()
  .trim()
  .transform((value) => value || undefined)
  .optional();

const schema = z.object({
  GITHUB_SYNC: z.enum(["on", "off"]).catch("on"),
  GITHUB_TOKEN: optional,
  RESEND_API_KEY: optional,
  RESEND_API_URL: z.url().catch("https://api.resend.com/emails"),
  CONTACT_TO_EMAIL: optional,
  CONTACT_FROM_EMAIL: optional,
});

export const env = schema.parse(process.env);

export type ContactConfig = { apiKey: string; apiUrl: string; to: string; from: string };

/** Mail settings, or null when any is missing. The form is hidden while this is null. */
export function getContactConfig(): ContactConfig | null {
  const { RESEND_API_KEY, RESEND_API_URL, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) return null;
  return {
    apiKey: RESEND_API_KEY,
    apiUrl: RESEND_API_URL,
    to: CONTACT_TO_EMAIL,
    from: CONTACT_FROM_EMAIL,
  };
}
