"use client";

import { useActionState } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Info, Send } from "lucide-react";

import { submitContactForm } from "@/app/(frontend)/contact/actions";
import {
  initialContactState,
  type ContactField,
} from "@/app/(frontend)/contact/types";

const fieldClasses =
  "mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContactForm,
    initialContactState,
  );

  const errorFor = (field: ContactField) => state.errors?.[field];

  if (state.status === "success") {
    return (
      <div className="mt-8 rounded-3xl border border-emerald-100 bg-emerald-50/60 p-8 shadow-sm">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h3 className="font-display mt-5 text-xl font-semibold text-slate-950">
          Message received
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-700">{state.message}</p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="mt-8 space-y-5 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg">
          <Send className="h-5 w-5" />
        </span>
        <p className="font-display text-lg font-semibold text-slate-950">
          Send us a message
        </p>
      </div>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label htmlFor="contact-name" className="text-sm font-medium text-slate-700">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          aria-invalid={errorFor("name") ? true : undefined}
          aria-describedby={errorFor("name") ? "contact-name-error" : undefined}
          className={fieldClasses}
        />
        {errorFor("name") ? (
          <p
            id="contact-name-error"
            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {errorFor("name")}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-email" className="text-sm font-medium text-slate-700">
          Work email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={errorFor("email") ? true : undefined}
          aria-describedby={errorFor("email") ? "contact-email-error" : undefined}
          className={fieldClasses}
        />
        {errorFor("email") ? (
          <p
            id="contact-email-error"
            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {errorFor("email")}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-message" className="text-sm font-medium text-slate-700">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          aria-invalid={errorFor("message") ? true : undefined}
          aria-describedby={errorFor("message") ? "contact-message-error" : undefined}
          className={fieldClasses}
        />
        {errorFor("message") ? (
          <p
            id="contact-message-error"
            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {errorFor("message")}
          </p>
        ) : null}
      </div>

      {state.status === "error" && state.message ? (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-600/25 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>

      <p className="flex items-start gap-2 text-xs text-slate-400">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Your message goes straight to our team. You can also email
        hello@loxamail.com.
      </p>
    </form>
  );
}
