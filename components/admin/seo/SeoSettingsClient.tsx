"use client";

import { FormEvent, type ReactNode, useState } from "react";
import { useRouter } from "next/navigation";
import { Save, TriangleAlert } from "lucide-react";

type Settings = {
  siteName: string;
  defaultDescription: string;
  canonicalUrl: string;
  googleVerification: string;
  bingVerification: string;
  yandexVerification: string;
  ga4MeasurementId: string;
  headCode: string;
  bodyCode: string;
  robotsExtra: string;
};

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10";
const textareaClass = `${inputClass} min-h-32 font-mono text-xs leading-5`;
const labelClass = "mb-1.5 block text-xs font-medium text-slate-600";
const submitClass =
  "flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60";

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      {children}
      {hint ? <span className="mt-1.5 block text-xs text-slate-500">{hint}</span> : null}
    </label>
  );
}

export default function SeoSettingsClient({ settings }: { settings: Settings }) {
  const router = useRouter();
  const [form, setForm] = useState(settings);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function update(key: keyof Settings, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");

    try {
      const response = await fetch("/api/admin/seo/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error ?? "Could not save settings.");
      }

      setNotice("SEO settings saved and sitemap refreshed.");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save settings.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="space-y-6">
      {error || notice ? (
        <div
          role="status"
          className={`rounded-lg border px-4 py-3 text-sm ${
            error
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {error || notice}
        </div>
      ) : null}

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold text-slate-950">
          Site identity
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Site name">
            <input
              className={inputClass}
              value={form.siteName}
              onChange={(event) => update("siteName", event.target.value)}
              required
            />
          </Field>
          <Field label="Canonical domain">
            <input
              className={inputClass}
              value={form.canonicalUrl}
              onChange={(event) => update("canonicalUrl", event.target.value)}
              placeholder="https://loxamail.com"
              required
            />
          </Field>
        </div>
        <div className="mt-4">
          <Field
            label="Default description"
            hint="Used on pages that do not have a custom description."
          >
            <textarea
              className={textareaClass}
              value={form.defaultDescription}
              onChange={(event) => update("defaultDescription", event.target.value)}
              required
            />
          </Field>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold text-slate-950">
          Verification and analytics
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Google verification code">
            <input
              className={inputClass}
              value={form.googleVerification}
              onChange={(event) => update("googleVerification", event.target.value)}
              placeholder="Google Search Console meta value"
            />
          </Field>
          <Field label="Bing verification code">
            <input
              className={inputClass}
              value={form.bingVerification}
              onChange={(event) => update("bingVerification", event.target.value)}
            />
          </Field>
          <Field label="Yandex verification code">
            <input
              className={inputClass}
              value={form.yandexVerification}
              onChange={(event) => update("yandexVerification", event.target.value)}
            />
          </Field>
          <Field label="Google Analytics 4 ID">
            <input
              className={inputClass}
              value={form.ga4MeasurementId}
              onChange={(event) => update("ga4MeasurementId", event.target.value)}
              placeholder="G-XXXXXXXXXX"
            />
          </Field>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <TriangleAlert className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-950">
              Custom code
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Rendered only on public pages. Only internal admins can edit this.
            </p>
          </div>
        </div>
        <div className="mt-5 space-y-4">
          <Field
            label="Head code"
            hint="Scripts, pixels and verification tags. Critical meta tags should use the fields above."
          >
            <textarea
              className={textareaClass}
              value={form.headCode}
              onChange={(event) => update("headCode", event.target.value)}
              placeholder='<meta name="example" content="value">'
            />
          </Field>
          <Field label="Body code" hint="Placed after page content.">
            <textarea
              className={textareaClass}
              value={form.bodyCode}
              onChange={(event) => update("bodyCode", event.target.value)}
            />
          </Field>
          <Field
            label="Extra robots.txt rules"
            hint="One directive per line, for example: Disallow: /private/"
          >
            <textarea
              className={textareaClass}
              value={form.robotsExtra}
              onChange={(event) => update("robotsExtra", event.target.value)}
            />
          </Field>
        </div>
      </section>

      <button className={submitClass} disabled={busy}>
        <Save className="h-4 w-4" />
        {busy ? "Saving…" : "Save SEO settings"}
      </button>
    </form>
  );
}
