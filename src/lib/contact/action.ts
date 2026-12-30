"use server";

import { headers } from "next/headers";
import { getContactConfig } from "@/config/env";
import { contactSchema, type ContactField } from "./schema";
import { sendContactEmail } from "./send";
import { createRateLimiter, looksAutomated } from "./spam";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: Partial<Record<ContactField, string>>;
};

const allow = createRateLimiter(5, 60 * 60 * 1000);

export async function submitContact(
  _previous: ContactState,
  form: FormData,
): Promise<ContactState> {
  const field = (name: string) => {
    const value = form.get(name);
    return typeof value === "string" ? value : "";
  };
  const values = {
    name: field("name"),
    email: field("email"),
    subject: field("subject"),
    message: field("message"),
  };
  const fail = (message: string): ContactState => ({ status: "error", message, values });

  const config = getContactConfig();
  if (!config) return fail("The contact form is not available right now.");

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      errors[issue.path[0] as ContactField] ??= issue.message;
    }
    return { ...fail("Check the highlighted fields and try again."), errors };
  }

  if (looksAutomated({ honeypot: field("company"), startedAt: field("startedAt") })) {
    return fail("Your message was not sent. Wait a few seconds, then try again.");
  }

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-real-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  if (!allow(ip)) {
    return fail("You have sent several messages recently. Try again in an hour.");
  }

  try {
    await sendContactEmail(config, parsed.data);
    return {
      status: "success",
      message: "Your message was sent. Thank you for writing.",
    };
  } catch (error) {
    console.error("Contact message could not be sent.", error);
    return fail("Your message could not be sent. Try again in a few minutes.");
  }
}
