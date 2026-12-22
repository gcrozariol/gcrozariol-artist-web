"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions";
import { contactInterests } from "@/data/site";

const field =
  "w-full border-0 border-b border-fg/25 bg-transparent py-3 text-fg placeholder:text-fg/40 focus:border-accent focus:outline-none";
const label = "text-[0.65rem] uppercase tracking-[0.3em] text-fg/55";

const initialState: ContactState = { status: "idle", message: "" };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialState);
  // React clears the form after every submit, so errors restore the typed values.
  const values = state.status === "error" ? state.fields : undefined;

  return (
    <form action={formAction} className="grid gap-7">
      {/* Honeypot: hidden from people, tempting to bots. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className={label}>Name</span>
          <input
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            defaultValue={values?.name}
            className={field}
          />
        </label>
        <label className="grid gap-1">
          <span className={label}>Email</span>
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            defaultValue={values?.email}
            className={field}
          />
        </label>
      </div>
      <label className="grid gap-1">
        <span className={label}>I&apos;m looking for</span>
        <select
          key={values?.interest ?? "empty"}
          name="interest"
          required
          defaultValue={values?.interest ?? ""}
          className={`${field} invalid:text-fg/40 [&>option]:bg-surface [&>option]:text-fg`}
        >
          <option value="" disabled>
            Select one
          </option>
          {contactInterests.map((interest) => (
            <option key={interest}>{interest}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1">
        <span className={label}>Tell me about your project</span>
        <textarea
          name="message"
          required
          rows={5}
          maxLength={5000}
          defaultValue={values?.message}
          className={field}
        />
      </label>
      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer bg-accent px-8 py-4 text-xs uppercase tracking-[0.3em] text-white transition-colors hover:bg-fg hover:text-ink disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}
        </button>
        <p
          role="status"
          className={`text-sm ${state.status === "error" ? "text-accent" : "text-fg/70"}`}
        >
          {state.message}
        </p>
      </div>
    </form>
  );
}
