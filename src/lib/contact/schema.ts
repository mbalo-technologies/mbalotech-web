import { z } from "zod";

const singleLine = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, `Enter your ${label}.`)
    .max(max, `Keep your ${label} under ${max} characters.`)
    .transform((value) => value.replace(/\s+/g, " "));

export const contactSchema = z.object({
  name: singleLine("name", 100),
  email: z
    .string()
    .trim()
    .max(254, "Enter a shorter email address.")
    .pipe(z.email("Enter a valid email address, like name@example.com.")),
  subject: singleLine("subject", 150),
  message: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters.")
    .max(5000, "Keep your message under 5,000 characters."),
});

export type ContactMessage = z.output<typeof contactSchema>;
export type ContactField = keyof ContactMessage;
