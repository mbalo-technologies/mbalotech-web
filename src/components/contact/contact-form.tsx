"use client";

import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { submitContact, type ContactState } from "@/lib/contact/action";
import type { ContactField } from "@/lib/contact/schema";

const initial: ContactState = { status: "idle" };

type FieldAttributes = {
  id: string;
  name: ContactField;
  defaultValue?: string;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
};

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const startedAt = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (startedAt.current) startedAt.current.value ||= String(Date.now());
    if (state.status === "idle") return;
    // Take people to the first field to fix, or to the outcome.
    const invalid = form.current?.querySelector<HTMLElement>("[aria-invalid]");
    (invalid ?? result.current)?.focus();
  }, [state]);

  const field = (
    name: ContactField,
    label: string,
    control: (attributes: FieldAttributes) => ReactNode,
  ) => {
    const error = state.errors?.[name];
    return (
      <div>
        <Label htmlFor={name}>{label}</Label>
        <div className="mt-2">
          {control({
            id: name,
            name,
            defaultValue: state.values?.[name],
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `${name}-error` : undefined,
          })}
        </div>
        {error && (
          <p id={`${name}-error`} className="text-danger mt-2 text-sm">
            {error}
          </p>
        )}
      </div>
    );
  };

  if (state.status === "success") {
    return (
      <div
        ref={result}
        tabIndex={-1}
        role="status"
        className="bg-surface border p-8 sm:p-10"
      >
        <p className="text-2xl font-semibold tracking-tight">Message sent</p>
        <p className="text-muted mt-3">{state.message}</p>
      </div>
    );
  }

  return (
    <form ref={form} action={action} noValidate className="space-y-6">
      {state.status === "error" && (
        <div
          ref={result}
          tabIndex={-1}
          role="alert"
          className="border-danger text-danger border px-5 py-4"
        >
          {state.message}
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        {field("name", "Name", (attributes) => (
          <Input {...attributes} autoComplete="name" required maxLength={100} />
        ))}
        {field("email", "Email", (attributes) => (
          <Input
            {...attributes}
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        ))}
      </div>
      {field("subject", "Subject", (attributes) => (
        <Input {...attributes} required maxLength={150} />
      ))}
      {field("message", "Message", (attributes) => (
        <Textarea {...attributes} required maxLength={5000} rows={7} />
      ))}
      {/* Hidden from people and assistive technology; bots tend to fill it in. */}
      <div aria-hidden className="hidden">
        <label htmlFor="company">Leave this empty</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={startedAt} type="hidden" name="startedAt" />
      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
