import "server-only";
import type { ContactConfig } from "@/config/env";
import type { ContactMessage } from "./schema";

/** Send through Resend's HTTP API. Throws when the message was not accepted. */
export async function sendContactEmail(
  config: ContactConfig,
  message: ContactMessage,
): Promise<void> {
  const response = await fetch(config.apiUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      reply_to: message.email,
      subject: `[Website] ${message.subject}`,
      text: `From: ${message.name} <${message.email}>\n\n${message.message}`,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Resend responded with ${response.status}`);
}
