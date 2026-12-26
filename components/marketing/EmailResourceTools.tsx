"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  calculateEmailCost,
  generateDmarc,
  generateSpf,
  type RecordDraft,
} from "@/lib/email-tools";
import type { CheckResult } from "@/lib/email-security";
import { migrationTasks } from "@/content/email-resources";
import { trackEmailToolCompleted } from "@/lib/email-tool-analytics";

const field =
  "mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-slate-950 focus-visible:outline-2 focus-visible:outline-blue-600";
const button =
  "rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold text-slate-900">
      {label}
      {children}
    </label>
  );
}

function ErrorMessage({ error }: { error: string }) {
  return error ? (
    <p role="alert" className="rounded-xl bg-rose-50 p-4 text-sm text-rose-800">
      {error}
    </p>
  ) : null;
}

function RecordOutput({ record, host }: { record: RecordDraft; host: string }) {
  const [copied, setCopied] = useState("");
  return (
    <div
      className="mt-6 space-y-3 border-t border-slate-200 pt-5"
      aria-live="polite"
    >
      <h2 className="text-xl font-bold text-slate-950">
        Your draft TXT record
      </h2>
      <p className="break-all text-sm text-slate-700">
        <strong>Host:</strong> {host} · <strong>Type:</strong> TXT
      </p>
      <pre className="whitespace-pre-wrap break-all rounded-xl bg-slate-950 p-4 text-sm leading-6 text-white">
        {record.value}
      </pre>
      <button
        type="button"
        className="rounded-lg border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-700"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(record.value);
            setCopied("Copied");
          } catch {
            setCopied(
              "Copy unavailable. Select the record text and copy it manually.",
            );
          }
        }}
      >
        Copy record
      </button>
      <span role="status" className="ml-2 text-sm text-slate-600">
        {copied}
      </span>
      <ul className="list-disc space-y-2 rounded-xl bg-amber-50 py-4 pr-4 pl-8 text-sm leading-6 text-amber-950">
        {record.warnings.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
    </div>
  );
}

export function MxLookup() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{
    domain: string;
    results: CheckResult[];
  } | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const domain = String(
      new FormData(event.currentTarget).get("domain") ?? "",
    );
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch(
        "/api/tools/email-security?" +
          new URLSearchParams({ domain, type: "mx" }),
        { signal: AbortSignal.timeout(12000) },
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Lookup failed");
      setResult(data);
      trackEmailToolCompleted("mx-record-lookup");
    } catch (e) {
      setError(
        e instanceof Error && e.name !== "TimeoutError"
          ? e.message
          : "DNS lookup timed out. Please retry.",
      );
    } finally {
      setBusy(false);
    }
  }
  const mx = result?.results[0];
  return (
    <>
      <form onSubmit={submit} className="space-y-4">
        <Field label="Domain name">
          <input
            name="domain"
            required
            maxLength={253}
            placeholder="example.com"
            autoComplete="off"
            spellCheck={false}
            className={field}
            disabled={busy}
            onChange={() => {
              setResult(null);
              setError("");
            }}
          />
        </Field>
        <button className={button} disabled={busy}>
          {busy ? "Looking up DNS…" : "Look up MX records"}
        </button>
        <p className="text-xs leading-5 text-slate-500">
          Only public DNS is queried. No DNS changes are made.
        </p>
      </form>
      <div className="mt-4" aria-live="polite">
        <ErrorMessage error={error} />
        {mx && (
          <div className="space-y-4">
            <h2 className="break-all text-xl font-bold">
              Results for {result?.domain}
            </h2>
            <p
              className={
                mx.status === "found"
                  ? "rounded-lg bg-emerald-50 p-3 text-emerald-900"
                  : "rounded-lg bg-amber-50 p-3 text-amber-950"
              }
            >
              {mx.summary}
            </p>
            {mx.records.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="p-3">Priority</th>
                      <th className="p-3">Mail server</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mx.records.map((record, i) => (
                      <tr key={i} className="border-b border-slate-200">
                        <td className="p-3">{record.split(" ")[0]}</td>
                        <td className="break-all p-3 font-mono">
                          {record.slice(record.indexOf(" ") + 1)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {mx.records.length === 10 && (
              <p className="text-xs text-slate-500">
                Up to ten records are shown.
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export function RecordGenerator({ kind }: { kind: "spf" | "dmarc" }) {
  const [error, setError] = useState("");
  const [out, setOut] = useState<(RecordDraft & { host: string }) | null>(null);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setOut(null);
    const f = new FormData(event.currentTarget);
    const get = (key: string) => String(f.get(key) ?? "");
    try {
      setOut(
        kind === "spf"
          ? {
              ...generateSpf({
                microsoft: f.has("microsoft"),
                includes: get("includes"),
                addresses: get("addresses"),
                policy: get("policy"),
              }),
              host: "@ (sending domain)",
            }
          : generateDmarc({
              domain: get("domain"),
              policy: get("policy"),
              email: get("email"),
              alignment: get("alignment"),
            }),
      );
      trackEmailToolCompleted(kind === "spf" ? "spf-record-generator" : "dmarc-record-generator");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid input.");
    }
  }
  return (
    <>
      <form
        onSubmit={submit}
        onChange={() => {
          setOut(null);
          setError("");
        }}
        className="space-y-4"
      >
        {kind === "spf" ? (
          <>
            <label className="flex items-start gap-3 rounded-xl bg-blue-50 p-4 text-sm font-medium text-slate-900">
              <input
                type="checkbox"
                name="microsoft"
                className="mt-1 size-4 accent-blue-600"
              />
              Microsoft 365 (standard commercial cloud)
            </label>
            <Field label="Other provider include domains">
              <textarea
                name="includes"
                rows={3}
                maxLength={450}
                placeholder="spf.example.com"
                className={field}
              />
              <span className="mt-1 block text-xs font-normal text-slate-500">
                Separate with commas or spaces. Use exact include domains from
                your provider.
              </span>
            </Field>
            <Field label="Authorized IP addresses or CIDR ranges">
              <textarea
                name="addresses"
                rows={2}
                maxLength={450}
                placeholder="192.0.2.10, 2001:db8::/48"
                className={field}
              />
            </Field>
            <Field label="Final SPF policy">
              <select name="policy" className={field}>
                <option value="~all">Soft fail (~all)</option>
                <option value="-all">Hard fail (-all)</option>
              </select>
            </Field>
          </>
        ) : (
          <>
            <Field label="Domain name">
              <input
                name="domain"
                required
                placeholder="example.com"
                maxLength={246}
                className={field}
              />
            </Field>
            <Field label="Policy">
              <select name="policy" className={field}>
                <option value="none">Monitor (none)</option>
                <option value="quarantine">Quarantine</option>
                <option value="reject">Reject</option>
              </select>
            </Field>
            <Field label="Aggregate report email (optional)">
              <input
                name="email"
                type="email"
                maxLength={254}
                placeholder="dmarc@example.com"
                className={field}
              />
            </Field>
            <Field label="SPF and DKIM alignment">
              <select name="alignment" className={field}>
                <option value="r">Relaxed</option>
                <option value="s">Strict</option>
              </select>
            </Field>
          </>
        )}
        <button className={button}>Generate {kind.toUpperCase()} record</button>
        <p className="text-xs text-slate-500">
          Generated locally in your browser. Nothing is published to DNS.
        </p>
        <ErrorMessage error={error} />
      </form>
      {out && <RecordOutput key={out.value} record={out} host={out.host} />}
    </>
  );
}

export function EmailCostCalculator() {
  const [error, setError] = useState("");
  const [out, setOut] = useState<
    | (ReturnType<typeof calculateEmailCost> & {
        currency: string;
        compare: boolean;
      })
    | null
  >(null);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setOut(null);
    const f = new FormData(event.currentTarget);
    const get = (key: string) => String(f.get(key) ?? "");
    try {
      setOut({
        ...calculateEmailCost({
          users: get("users"),
          license: get("license"),
          support: get("support"),
          migration: get("migration"),
          setup: get("setup"),
          existing: get("existing") || "0",
        }),
        currency: get("currency"),
        compare: get("existing") !== "",
      });
      trackEmailToolCompleted("business-email-cost-calculator");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid cost.");
    }
  }
  const format = (value: number) =>
    new Intl.NumberFormat("en", {
      style: "currency",
      currency: out?.currency || "USD",
      currencyDisplay: "code",
    }).format(value);
  return (
    <>
      <form
        onSubmit={submit}
        onChange={() => {
          setOut(null);
          setError("");
        }}
        className="grid gap-4 sm:grid-cols-2"
      >
        <Field label="Currency">
          <select name="currency" className={field}>
            {["USD", "PKR", "GBP", "EUR", "AED", "SAR", "CAD", "AUD"].map(
              (x) => (
                <option key={x}>{x}</option>
              ),
            )}
          </select>
        </Field>
        <Field label="Number of users">
          <input
            name="users"
            type="number"
            required
            min="1"
            max="10000"
            step="1"
            defaultValue="10"
            className={field}
          />
        </Field>
        {(
          [
            ["license", "License per user / month"],
            ["support", "Total monthly support"],
            ["migration", "Migration per user (one-time)"],
            ["setup", "Other one-time setup"],
            ["existing", "Current monthly total (optional)"],
          ] as const
        ).map(([name, label]) => (
          <Field key={name} label={label}>
            <input
              name={name}
              type="number"
              min="0"
              max="9999999.99"
              step="0.01"
              required={name !== "existing"}
              defaultValue={
                name === "license" || name === "existing" ? "" : "0"
              }
              placeholder={name === "license" ? "Enter your quote" : "0.00"}
              className={field}
            />
          </Field>
        ))}
        <div className="sm:col-span-2 space-y-3">
          <button className={button}>Calculate estimate</button>
          <ErrorMessage error={error} />
        </div>
      </form>
      {out && (
        <div
          aria-live="polite"
          className="mt-6 space-y-4 rounded-xl bg-slate-950 p-5 text-white"
        >
          <div>
            <p className="text-sm text-slate-300">Estimated first-year cost</p>
            <p className="mt-1 break-words text-3xl font-bold">
              {format(out.firstYear)}
            </p>
          </div>
          <dl className="grid gap-4 border-t border-slate-700 pt-4 text-sm sm:grid-cols-2">
            {[
              ["Monthly recurring", out.monthly],
              ["One-time costs", out.oneTime],
              ["Subsequent year (same rate)", out.ongoingYear],
              ...(out.compare
                ? [
                    [
                      out.difference >= 0
                        ? "First-year savings vs current"
                        : "Additional first-year cost vs current",
                      Math.abs(out.difference),
                    ],
                  ]
                : []),
            ].map(([label, value]) => (
              <div key={String(label)}>
                <dt className="text-slate-300">{label}</dt>
                <dd className="mt-1 break-words font-semibold">
                  {format(Number(value))}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-xs text-slate-300">
            Estimate only; not a LoxaMail quote. No tax or currency conversion
            included.
          </p>
        </div>
      )}
    </>
  );
}

export function MigrationChecklist() {
  const [done, setDone] = useState<number[]>([]);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">Migration checklist</h2>
        <span className="text-sm font-medium text-blue-700">
          {done.length} / {migrationTasks.length} complete
        </span>
      </div>
      <progress
        value={done.length}
        max={migrationTasks.length}
        className="h-2 w-full accent-blue-600"
        aria-label="Migration progress"
      />
      {migrationTasks.map((task, i) => (
        <label
          key={task}
          className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3 text-sm leading-6"
        >
          <input
            type="checkbox"
            checked={done.includes(i)}
            className="mt-1 size-4 shrink-0 accent-blue-600"
            onChange={(e) =>
              setDone((current) =>
                e.target.checked
                  ? [...current, i]
                  : current.filter((x) => x !== i),
              )
            }
          />
          <span
            className={
              done.includes(i)
                ? "text-slate-500 line-through"
                : "text-slate-800"
            }
          >
            {task}
          </span>
        </label>
      ))}
      <button
        type="button"
        className="text-sm font-semibold text-blue-700 underline"
        onClick={() => setDone([])}
      >
        Reset checklist
      </button>
      <p className="text-xs text-slate-500">
        Progress is kept for this page session only.
      </p>
    </div>
  );
}
