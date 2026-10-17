"use server";

import nodemailer from "nodemailer";
import { z } from "zod";

import type { ContactFormState } from "./types";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(120, "That name is a little too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("That email address does not look right.")
    .max(200, "That email address is a little too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail.")
    .max(5000, "That message is a little too long."),
});

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot: a real person never sees or fills this field. Bots usually do.
  // Report success so the bot has nothing to learn from, but store nothing.
  const honeypot = formData.get("company");
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return {
      status: "success",
      message: "Thanks — your message is with us. We reply within one working day.",
    };
  }

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      errors: {
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        message: fieldErrors.message?.[0],
      },
    };
  }

  const { name, email, message } = parsed.data;
  const to = process.env.CONTACT_TO_EMAIL || "hello@loxamail.com";

  // Notification email. When no SMTP provider is configured the message is
  // logged to the server console instead, so the enquiry is never lost even
  // before delivery is set up.
  try {
    if (!process.env.SMTP_HOST) {
      console.info(
        `Contact form: message from ${name} <${email}> to ${to} — ` +
          `simulating delivery (no SMTP_HOST configured).\n${message}`,
      );
      return {
        status: "success",
        message: "Thanks — your message is with us. We reply within one working day.",
      };
    }

    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth:
        process.env.SMTP_USER && process.env.SMTP_PASS
          ? {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            }
          : undefined,
    });

    await transport.sendMail({
      from: {
        name: process.env.MAIL_FROM_NAME || "LoxaMail",
        address: process.env.MAIL_FROM_ADDRESS || "hello@loxamail.com",
      },
      to,
      replyTo: email,
      subject: `New contact form message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    return {
      status: "success",
      message: "Thanks — your message is with us. We reply within one working day.",
    };
  } catch (error) {
    console.error("Contact form: could not send the notification email.", error);
    return {
      status: "error",
      message:
        "Sorry, something went wrong sending your message. Please email hello@loxamail.com directly.",
    };
  }
}