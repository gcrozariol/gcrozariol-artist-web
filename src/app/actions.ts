"use server";

import { Resend } from "resend";
import { contactInterests, site } from "@/data/site";

export type ContactFields = {
  name: string;
  email: string;
  interest: string;
  message: string;
};

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  fields?: ContactFields;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (data: FormData, key: string) =>
  String(data.get(key) ?? "").trim();

const singleLine = (value: string) => value.replace(/[\r\n]+/g, " ");

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  if (text(formData, "website")) {
    return { status: "success", message: "Thanks, your message was sent." };
  }

  const fields: ContactFields = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    interest: text(formData, "interest"),
    message: text(formData, "message"),
  };

  const fail = (message: string): ContactState => ({
    status: "error",
    message,
    fields,
  });

  if (!fields.name || fields.name.length > 100) {
    return fail("Please enter your name.");
  }
  if (!emailPattern.test(fields.email) || fields.email.length > 200) {
    return fail("Please enter a valid email address.");
  }
  if (!contactInterests.includes(fields.interest)) {
    return fail("Please choose what you're looking for.");
  }
  if (!fields.message || fields.message.length > 5000) {
    return fail("Please write a message (up to 5000 characters).");
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set.");
    return fail(
      `The contact form isn't available right now. Please email ${site.email}.`,
    );
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from:
      process.env.CONTACT_FROM_EMAIL ??
      "Website Contact <onboarding@resend.dev>",
    to: process.env.CONTACT_TO_EMAIL ?? site.email,
    replyTo: fields.email,
    subject: singleLine(`${fields.interest} — ${fields.name}`),
    text: `${fields.message}\n\n—\n${singleLine(fields.name)}\n${fields.email}\nLooking for: ${fields.interest}`,
  });

  if (error) {
    console.error("Contact form: Resend error", error);
    return fail(
      `Your message couldn't be sent. Please try again or email ${site.email}.`,
    );
  }

  return { status: "success", message: "Thanks, your message was sent." };
}
