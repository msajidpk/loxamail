"use client";

import { FormEvent, type ReactNode, useState } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw, Save } from "lucide-react";
import type { SeoChangeFrequency } from "@/lib/seo";

type Override = {
  title: string;
  description: string;
  canonicalUrl: string;
  indexable: boolean;
  follow: boolean;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  jsonLd: string;
  headCode: string;
  bodyCode: string;
  updatedAt: string;
};

type PageRow = {
  path: string;
  title: string;
  description: string;
  changeFrequency: SeoChangeFrequency;
  priority: number;
  override: Override | null;
};

type FormState = Omit<Override, "updatedAt"> & { path: string };

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10";
const textareaClass = `${inputClass} min-h-24 text-xs leading-5`;
const codeClass = `${inputClass} min-h-28 font-mono text-xs leading-5`;
const labelClass = "mb-1.5 block text-xs font-medium text-slate-600";
const submitClass =
  "flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60";

function toForm(row: PageRow): FormState {
  return {
    path: row.path,
    title: row.override?.title || row.title,
    description: row.override?.description || row.description,
    canonicalUrl: row.override?.canonicalUrl || "",
    indexable: row.override?.indexable ?? true,
    follow: row.override?.follow ?? true,
    ogTitle: row.override?.ogTitle || "",
    ogDescription: row.override?.ogDescription || "",
    ogImage: row.override?.ogImage || "",
    jsonLd: row.override?.jsonLd || "",
    headCode: row.override?.headCode || "",
    bodyCode: row.override?.bodyCode || "",
  };
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      {children}
    </label>
  );
}

export default function SeoPagesClient({ pages }: { pages: PageRow[] }) {
  const router = useRouter();
  const [selectedPath, setSelectedPath] = useState(pages[0]?.path ?? "");
  const [form, setForm] = useState<FormState>(() =>
    pages[0] ? toForm(pages[0]) : ({} as FormState),
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const selected = pages.find((page) => page.path === selectedPath);

  function select(row: PageRow) {
    setSelectedPath(row.path);
    setForm(toForm(row));
    setError("");
    setNotice("");
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function request(url: string, method: "PUT" | "DELETE", body?: object) {
    setBusy(true);
    setError("");
    setNotice("");

    try {
      const response = await fetch(url, {
        method,
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error ?? "Something went wrong.");
      }

      router.refresh();
      return true;
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ok = await request("/api/admin/seo/pages", "PUT", form);
    if (ok) setNotice("Page SEO saved and refreshed.");
  }

  async function reset() {
    const ok = await request(
      `/api/admin/seo/pages?path=${encodeURIComponent(form.path)}`,
      "DELETE",
    );
    if (ok) {
      const row = pages.find((page) => page.path === form.path);
      if (row) setForm(toForm({ ...row, override: null }));
      setNotice("Page reset to its built-in SEO defaults.");
    }
  }

  return (
    <div className="space-y-6">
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

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <section className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="px-3 pb-2 pt-2 text-xs font-semibold tracking-wide text-slate-500 uppercase">
            Public pages
          </p>
          <div className="space-y-1">
            {pages.map((page) => (
              <button
                key={page.path}
                type="button"
                onClick={() => select(page)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition ${
                  page.path === selectedPath
                    ? "bg-blue-50 font-medium text-blue-700"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span className="truncate">{page.path}</span>
                {page.override ? (
                  <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    Edited
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </section>

        {selected ? (
          <form onSubmit={save} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-950">
                  {selected.path}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Built-in title: {selected.title}
                </p>
              </div>
              {selected.override ? (
                <button
                  type="button"
                  onClick={reset}
                  disabled={busy}
                  className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:border-slate-300 disabled:opacity-60"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset to default
                </button>
              ) : null}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Meta title">
                <input
                  className={inputClass}
                  value={form.title}
                  onChange={(event) => update("title", event.target.value)}
                />
              </Field>
              <Field label="Canonical URL">
                <input
                  className={inputClass}
                  value={form.canonicalUrl}
                  onChange={(event) => update("canonicalUrl", event.target.value)}
                  placeholder={selected.path}
                />
              </Field>
            </div>

            <Field label="Meta description">
              <textarea
                className={textareaClass}
                value={form.description}
                onChange={(event) => update("description", event.target.value)}
              />
            </Field>

            <div className="flex flex-wrap gap-6 rounded-lg bg-slate-50 p-4">
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={form.indexable}
                  onChange={(event) => update("indexable", event.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600"
                />
                Index this page
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={form.follow}
                  onChange={(event) => update("follow", event.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600"
                />
                Follow links
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Open Graph title">
                <input
                  className={inputClass}
                  value={form.ogTitle}
                  onChange={(event) => update("ogTitle", event.target.value)}
                />
              </Field>
              <Field label="Open Graph image URL">
                <input
                  className={inputClass}
                  value={form.ogImage}
                  onChange={(event) => update("ogImage", event.target.value)}
                />
              </Field>
            </div>
            <Field label="Open Graph description">
              <textarea
                className={textareaClass}
                value={form.ogDescription}
                onChange={(event) => update("ogDescription", event.target.value)}
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Page head code">
                <textarea
                  className={codeClass}
                  value={form.headCode}
                  onChange={(event) => update("headCode", event.target.value)}
                />
              </Field>
              <Field label="Page body code">
                <textarea
                  className={codeClass}
                  value={form.bodyCode}
                  onChange={(event) => update("bodyCode", event.target.value)}
                />
              </Field>
            </div>

            <Field label="Extra JSON-LD">
              <textarea
                className={codeClass}
                value={form.jsonLd}
                onChange={(event) => update("jsonLd", event.target.value)}
                placeholder='{"@context":"https://schema.org","@type":"...", ...}'
              />
            </Field>

            <button className={submitClass} disabled={busy}>
              <Save className="h-4 w-4" />
              {busy ? "Saving…" : "Save page SEO"}
            </button>
          </form>
        ) : null}
      </div>
    </div>
  );
}
