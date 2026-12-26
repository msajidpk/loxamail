"use client";

import { useState, type FormEvent } from "react";
import type { CheckResult } from "@/lib/email-security";
import { trackEmailToolCompleted } from "@/lib/email-tool-analytics";

const statusLabels: Record<CheckResult["status"], string> = {
  found: "Published",
  warning: "Review",
  missing: "Not found",
  unavailable: "Lookup failed",
  skipped: "Not checked",
};

const statusClasses: Record<CheckResult["status"], string> = {
  found: "bg-emerald-50 text-emerald-800",
  warning: "bg-amber-50 text-amber-900",
  missing: "bg-rose-50 text-rose-800",
  unavailable: "bg-slate-100 text-slate-700",
  skipped: "bg-slate-100 text-slate-700",
};

export default function EmailSecurityChecker() {
  const [domain, setDomain] = useState("");
  const [selector, setSelector] = useState("");
  const [result, setResult] = useState<{
    domain: string;
    results: CheckResult[];
  } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const params = new URLSearchParams({
        domain: domain.trim(),
        selector: selector.trim(),
      });
      const response = await fetch(`/api/tools/email-security?${params}`, {
        signal: AbortSignal.timeout(12000),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(
          typeof data.error === "string" ? data.error : "Lookup failed.",
        );
      setResult(data);
      trackEmailToolCompleted("email-security-checker");
    } catch (err) {
      setError(
        err instanceof Error && err.name === "TimeoutError"
          ? "The lookup timed out. Try again."
          : err instanceof Error
            ? err.message
            : "Unable to check DNS.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      aria-label="Email DNS checker"
    >
      <form onSubmit={submit} className="space-y-5">
        <div>
          <label
            htmlFor="email-domain"
            className="block text-sm font-semibold text-slate-900"
          >
            Domain name
          </label>
          <input
            id="email-domain"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            required
            maxLength={253}
            placeholder="example.com"
            autoComplete="off"
            spellCheck={false}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-950 focus-visible:outline-2 focus-visible:outline-blue-600"
          />
        </div>
        <div>
          <label
            htmlFor="dkim-selector"
            className="block text-sm font-semibold text-slate-900"
          >
            DKIM selector (optional)
          </label>
          <input
            id="dkim-selector"
            value={selector}
            onChange={(e) => setSelector(e.target.value)}
            maxLength={63}
            placeholder="selector1"
            autoComplete="off"
            spellCheck={false}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-950 focus-visible:outline-2 focus-visible:outline-blue-600"
          />
          <p className="mt-2 text-sm text-slate-600">
            Find the selector in your email provider&apos;s DNS setup
            instructions.
          </p>
        </div>
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white hover:bg-blue-700 disabled:cursor-wait disabled:opacity-60 sm:w-auto"
        >
          {busy ? "Checking public DNS…" : "Check email security"}
        </button>
        <p className="text-xs leading-5 text-slate-500">
          Only public DNS is queried via public DNS resolvers. Do not enter
          private hostnames, email addresses or passwords.
        </p>
      </form>
      <div aria-live="polite" aria-busy={busy}>
        {error && (
          <p
            role="alert"
            className="mt-6 rounded-xl bg-rose-50 p-4 text-sm text-rose-800"
          >
            {error}
          </p>
        )}
        {result && (
          <div className="mt-8 border-t border-slate-200 pt-6">
            <h2 className="break-all text-xl font-bold text-slate-950">
              Results for {result.domain}
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {result.results.map((item) => (
                <article
                  key={item.name}
                  className="min-w-0 rounded-2xl border border-slate-200 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-slate-950">
                      {item.name}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClasses[item.status]}`}
                    >
                      {statusLabels[item.status]}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.summary}
                  </p>
                  {item.records.length > 0 && (
                    <details className="mt-3 text-sm">
                      <summary className="cursor-pointer font-medium text-blue-700">
                        View DNS records
                      </summary>
                      <ul className="mt-2 space-y-2">
                        {item.records.map((record, index) => (
                          <li
                            key={index}
                            className="break-all rounded-lg bg-slate-50 p-2 font-mono text-xs text-slate-700"
                          >
                            {record}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
