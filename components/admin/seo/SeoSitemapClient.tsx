"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, RefreshCw, Save } from "lucide-react";
import type { SeoChangeFrequency } from "@/lib/seo";

type Entry = {
  path: string;
  included: boolean;
  changeFrequency: SeoChangeFrequency;
  priority: number;
  lastModified: string;
  isCustom: boolean;
  defaultChangeFrequency: SeoChangeFrequency;
  defaultPriority: number;
};

const frequencies = [
  "ALWAYS",
  "HOURLY",
  "DAILY",
  "WEEKLY",
  "MONTHLY",
  "YEARLY",
  "NEVER",
] as const;

const inputClass =
  "rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10";
const labelClass = "mb-1.5 block text-xs font-medium text-slate-600";
const buttonClass =
  "flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60";

function toDateInput(value: string) {
  return value ? value.slice(0, 10) : "";
}

function toIsoDate(value: string) {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString();
}

export default function SeoSitemapClient({ entries }: { entries: Entry[] }) {
  const router = useRouter();
  const [rows, setRows] = useState(entries);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [customPath, setCustomPath] = useState("");

  function update(path: string, patch: Partial<Entry>) {
    setRows((current) =>
      current.map((row) => (row.path === path ? { ...row, ...patch } : row)),
    );
  }

  async function request(
    key: string,
    url: string,
    method: "POST" | "PUT" | "DELETE",
    body?: object,
    message?: string,
  ) {
    setBusy(key);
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

      if (message) setNotice(message);
      router.refresh();
      return true;
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
      return false;
    } finally {
      setBusy("");
    }
  }

  async function saveRow(row: Entry) {
    await request(
      row.path,
      "/api/admin/seo/sitemap",
      "PUT",
      {
        path: row.path,
        included: row.included,
        changeFrequency: row.changeFrequency.toUpperCase(),
        priority: Number(row.priority),
        lastModified: toIsoDate(toDateInput(row.lastModified)),
      },
      `Saved ${row.path}.`,
    );
  }

  async function resetRow(row: Entry) {
    const ok = await request(
      `reset:${row.path}`,
      `/api/admin/seo/sitemap?path=${encodeURIComponent(row.path)}`,
      "DELETE",
      undefined,
      `Reset ${row.path} to its built-in sitemap settings.`,
    );

    if (!ok) return;

    setRows((current) =>
      row.isCustom
        ? current.filter((item) => item.path !== row.path)
        : current.map((item) =>
            item.path === row.path
              ? {
                  ...item,
                  included: true,
                  changeFrequency: item.defaultChangeFrequency,
                  priority: item.defaultPriority,
                  lastModified: new Date().toISOString(),
                }
              : item,
          ),
    );
  }

  async function addCustom(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ok = await request(
      "custom",
      "/api/admin/seo/sitemap",
      "PUT",
      {
        path: customPath,
        included: true,
        changeFrequency: "MONTHLY",
        priority: 0.5,
        lastModified: "",
      },
      `Added ${customPath} to the sitemap.`,
    );

    if (ok) {
      setRows((current) => [
        ...current.filter((item) => item.path !== customPath),
        {
          path: customPath,
          included: true,
          changeFrequency: "monthly",
          priority: 0.5,
          lastModified: new Date().toISOString(),
          isCustom: true,
          defaultChangeFrequency: "monthly",
          defaultPriority: 0.5,
        },
      ]);
      setCustomPath("");
    }
  }

  async function rebuild() {
    await request(
      "rebuild",
      "/api/admin/seo/sitemap",
      "POST",
      undefined,
      "Sitemap rebuilt and refreshed.",
    );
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

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-950">
            Build sitemap
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Refresh /sitemap.xml after changing entries.
          </p>
        </div>
        <button className={buttonClass} onClick={rebuild} disabled={Boolean(busy)}>
          <RefreshCw className="h-4 w-4" />
          {busy === "rebuild" ? "Rebuilding…" : "Rebuild sitemap"}
        </button>
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
              <tr>
                <th className="px-4 py-3 font-medium">URL path</th>
                <th className="px-4 py-3 font-medium">Include</th>
                <th className="px-4 py-3 font-medium">Frequency</th>
                <th className="px-4 py-3 font-medium">Priority</th>
                <th className="px-4 py-3 font-medium">Last modified</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={row.path}>
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-900">{row.path}</div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {row.isCustom ? "Custom URL" : "Built-in page"}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={row.included}
                        onChange={(event) =>
                          update(row.path, { included: event.target.checked })
                        }
                        className="h-4 w-4 rounded border-slate-300 text-blue-600"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <select
                        className={inputClass}
                        value={row.changeFrequency.toUpperCase()}
                        onChange={(event) =>
                          update(row.path, {
                            changeFrequency: event.target.value.toLowerCase() as SeoChangeFrequency,
                          })
                        }
                      >
                        {frequencies.map((frequency) => (
                          <option key={frequency} value={frequency}>
                            {frequency.toLowerCase()}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min="0"
                        max="1"
                        step="0.1"
                        className={`${inputClass} w-20`}
                        value={row.priority}
                        onChange={(event) =>
                          update(row.path, { priority: Number(event.target.value) })
                        }
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="date"
                        className={inputClass}
                        value={toDateInput(row.lastModified)}
                        onChange={(event) =>
                          update(row.path, { lastModified: event.target.value })
                        }
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => saveRow(row)}
                          disabled={Boolean(busy)}
                          className="rounded-lg bg-slate-950 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-600 disabled:opacity-60"
                        >
                          <Save className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => resetRow(row)}
                          disabled={Boolean(busy)}
                          className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:border-slate-300 disabled:opacity-60"
                        >
                          Reset
                        </button>
                      </div>
                    </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold text-slate-950">
          Add custom URL
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Use this for public URLs that are not part of the built-in page list.
        </p>
        <form onSubmit={addCustom} className="mt-4 flex flex-wrap items-end gap-3">
          <label className="min-w-64 flex-1">
            <span className={labelClass}>Path</span>
            <input
              className={`${inputClass} w-full`}
              value={customPath}
              onChange={(event) => setCustomPath(event.target.value)}
              placeholder="/example-page"
              required
            />
          </label>
          <button className={buttonClass} disabled={Boolean(busy)}>
            <Plus className="h-4 w-4" />
            Add URL
          </button>
        </form>
      </section>
    </div>
  );
}
