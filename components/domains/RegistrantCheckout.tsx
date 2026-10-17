"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  clearCart,
  getCart,
  getServerCart,
  removeFromCart,
  replaceCart,
  setCartYears,
  subscribeToCart,
} from "@/lib/domain-cart";
import {
  findTld,
  formatPkr,
  totalCost,
  yearOptions,
} from "@/lib/domain-catalog";
import {
  registerDomainsRequestSchema,
  type DomainRegistrationResult,
} from "@/lib/domain-registration";

type Phase = "form" | "submitting" | "done";

type ContactForm = {
  fullName: string;
  company: string;
  email: string;
  phoneCc: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
};

// ISO 3166-1 alpha-2 codes for the countries LoxaMail's visitors come from.
const COUNTRIES = [
  ["PK", "Pakistan"],
  ["AE", "United Arab Emirates"],
  ["SA", "Saudi Arabia"],
  ["QA", "Qatar"],
  ["KW", "Kuwait"],
  ["OM", "Oman"],
  ["BD", "Bangladesh"],
  ["IN", "India"],
  ["AF", "Afghanistan"],
  ["LK", "Sri Lanka"],
  ["NP", "Nepal"],
  ["MY", "Malaysia"],
  ["SG", "Singapore"],
  ["ID", "Indonesia"],
  ["PH", "Philippines"],
  ["TH", "Thailand"],
  ["VN", "Vietnam"],
  ["CN", "China"],
  ["JP", "Japan"],
  ["KR", "South Korea"],
  ["TR", "Türkiye"],
  ["GB", "United Kingdom"],
  ["US", "United States"],
  ["CA", "Canada"],
  ["AU", "Australia"],
  ["NZ", "New Zealand"],
  ["DE", "Germany"],
  ["FR", "France"],
  ["NL", "Netherlands"],
  ["IT", "Italy"],
  ["ES", "Spain"],
  ["PT", "Portugal"],
  ["IE", "Ireland"],
  ["SE", "Sweden"],
  ["NO", "Norway"],
  ["DK", "Denmark"],
  ["CH", "Switzerland"],
  ["AT", "Austria"],
  ["BE", "Belgium"],
  ["PL", "Poland"],
  ["CZ", "Czechia"],
  ["NG", "Nigeria"],
  ["KE", "Kenya"],
  ["ZA", "South Africa"],
  ["BR", "Brazil"],
  ["MX", "Mexico"],
] as const;

type Props = {
  accountEmail: string;
  accountName: string | null;
};

function fieldIssue(errors: Record<string, string[]>, key: string): string | undefined {
  return errors[key]?.[0];
}

// Stable helpers for useSyncExternalStore: "hydrated" is false on the server
// and during hydration, true on the client afterwards — no effects needed.
const subscribeNothing = () => () => {};
const getClientTrue = () => true;
const getServerFalse = () => false;

const inputClass =
  "w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500";

export default function RegistrantCheckout({ accountEmail, accountName }: Props) {
  const router = useRouter();
  const hydrated = useSyncExternalStore(subscribeNothing, getClientTrue, getServerFalse);
  const cart = useSyncExternalStore(subscribeToCart, getCart, getServerCart);
  const [phase, setPhase] = useState<Phase>("form");
  const [results, setResults] = useState<DomainRegistrationResult[]>([]);
  const [submitError, setSubmitError] = useState("");
  const [issues, setIssues] = useState<Record<string, string[]>>({});
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [contact, setContact] = useState<ContactForm>({
    fullName: "",
    company: accountName ?? "",
    email: accountEmail,
    phoneCc: "92",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    country: "PK",
    zipcode: "",
  });

  function setField(key: keyof ContactForm, value: string) {
    setContact((current) => ({ ...current, [key]: value }));
  }

  function updateYears(domain: string, years: number) {
    setCartYears(domain, years);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitError("");
    setIssues({});

    const payload = {
      domains: cart.map((item) => ({ domain: item.domain, years: item.years })),
      contact,
      acceptTerms,
    };

    const parsed = registerDomainsRequestSchema.safeParse(payload);

    if (!parsed.success) {
      const next: Record<string, string[]> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path.join(".");
        (next[key] ??= []).push(issue.message);
      }
      setIssues(next);
      setSubmitError("Please fix the highlighted fields.");
      return;
    }

    setPhase("submitting");

    try {
      const res = await fetch("/api/domains/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.status === 401) {
        router.push(`/login?callbackUrl=${encodeURIComponent("/domains/register")}`);
        return;
      }

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setSubmitError(
          typeof data.error === "string" && data.error ? data.error : "Registration failed.",
        );
        setPhase("form");
        return;
      }

      const next: DomainRegistrationResult[] = Array.isArray(data.results) ? data.results : [];
      const succeeded = new Set(
        next.filter((item) => item.success).map((item) => item.domain),
      );
      const allSucceeded = next.length > 0 && succeeded.size === next.length;

      setResults(next);

      if (allSucceeded) {
        clearCart();
      } else {
        replaceCart(cart.filter((item) => !succeeded.has(item.domain)));
      }

      setPhase("done");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Registration failed.");
      setPhase("form");
    }
  }

  if (!hydrated) {
    return <div className="h-96 animate-pulse rounded-3xl bg-slate-100" aria-hidden="true" />;
  }

  if (phase === "done") {
    const failed = results.filter((item) => !item.success);

    return (
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[.2em] text-blue-600">
          Registration {failed.length === 0 ? "complete" : "partially complete"}
        </p>
        <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          {failed.length === 0 ? "Your domains are registered." : "Some domains could not be registered."}
        </h1>

        <ul className="mt-8 divide-y divide-slate-100 rounded-3xl border border-slate-200 bg-white">
          {results.map((item) => (
            <li key={item.domain} className="flex items-start justify-between gap-4 px-5 py-4">
              <div>
                <p className="font-medium text-slate-900">{item.domain}</p>
                {item.success ? (
                  <p className="mt-0.5 text-xs text-slate-500">
                    {item.orderId ? `Order ID ${item.orderId}` : "Submitted to the registry"}
                  </p>
                ) : (
                  <p className="mt-0.5 text-xs text-red-600">{item.error}</p>
                )}
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  item.success ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                }`}
              >
                {item.success ? "Registered" : "Failed"}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          {failed.length > 0 ? (
            <button
              type="button"
              onClick={() => {
                setSubmitError("");
                setPhase("form");
              }}
              className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Try the failed domains again
            </button>
          ) : null}
          <Link
            href="/domains"
            className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
          >
            Register more domains
          </Link>
        </div>

        {failed.length === 0 ? (
          <p className="mt-6 text-sm leading-6 text-slate-600">
            Keep the order numbers above. Your invoice follows, and payment is by bank transfer or
            in cash at our office — the names stay yours from here.
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[.2em] text-blue-600">
        Domain registration
      </p>
      <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
        Complete your registration.
      </h1>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm text-slate-600">Your cart is empty.</p>
          <Link
            href="/domains"
            className="mt-4 inline-block rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Search for a domain
          </Link>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 space-y-8">
          <section className="rounded-3xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-semibold text-slate-950">Your domains</h2>

            <ul className="mt-4 space-y-4">
              {cart.map((item) => {
                const tldInfo = findTld(item.domain);
                if (!tldInfo) return null;

                const total = totalCost(tldInfo, item.years);

                return (
                  <li key={item.domain} className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                    <div>
                      <p className="font-medium text-slate-900">{item.domain}</p>
                      <p className="text-xs text-slate-500">
                        {item.years > 1
                          ? `Year 1 ${formatPkr(tldInfo.pricePkr)}, then ${formatPkr(tldInfo.renewalPkr)}/year`
                          : `${formatPkr(tldInfo.pricePkr)}/year`}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <select
                        value={item.years}
                        onChange={(event) => updateYears(item.domain, Number(event.target.value))}
                        aria-label={`Registration period for ${item.domain}`}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none"
                      >
                        {yearOptions(tldInfo).map((years) => (
                          <option key={years} value={years}>
                            {years} {years === 1 ? "year" : "years"}
                          </option>
                        ))}
                      </select>

                      <span className="w-28 text-right text-sm font-semibold text-slate-900">
                        {formatPkr(total.pkr)}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.domain)}
                        aria-label={`Remove ${item.domain}`}
                        className="text-slate-400 transition hover:text-red-500"
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-sm font-semibold text-slate-950">Total</span>
              <span className="text-sm font-semibold text-slate-950">
                {formatPkr(
                  cart.reduce((sum, item) => {
                    const tldInfo = findTld(item.domain);
                    return tldInfo ? sum + totalCost(tldInfo, item.years).pkr : sum;
                  }, 0),
                )}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Priced in rupees; the dollar equivalent on your invoice uses the rate of the day.
            </p>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-semibold text-slate-950">Registrant details</h2>
            <p className="mt-1 text-sm text-slate-600">
              The registry publishes these details in WHOIS unless privacy protection is available
              for the extension.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-700">Full name</span>
                <input
                  value={contact.fullName}
                  onChange={(event) => setField("fullName", event.target.value)}
                  className={inputClass}
                  autoComplete="name"
                />
                {fieldIssue(issues, "contact.fullName") ? (
                  <span className="mt-1 block text-xs text-red-600">
                    {fieldIssue(issues, "contact.fullName")}
                  </span>
                ) : null}
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-700">
                  Company <span className="font-normal text-slate-400">(optional)</span>
                </span>
                <input
                  value={contact.company}
                  onChange={(event) => setField("company", event.target.value)}
                  className={inputClass}
                  autoComplete="organization"
                />
              </label>

              <label className="block text-sm sm:col-span-2">
                <span className="mb-1.5 block font-medium text-slate-700">Email</span>
                <input
                  type="email"
                  value={contact.email}
                  onChange={(event) => setField("email", event.target.value)}
                  className={inputClass}
                  autoComplete="email"
                />
                {fieldIssue(issues, "contact.email") ? (
                  <span className="mt-1 block text-xs text-red-600">
                    {fieldIssue(issues, "contact.email")}
                  </span>
                ) : null}
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-700">Phone country code</span>
                <input
                  value={contact.phoneCc}
                  onChange={(event) => setField("phoneCc", event.target.value)}
                  className={inputClass}
                  inputMode="numeric"
                  placeholder="92"
                />
                {fieldIssue(issues, "contact.phoneCc") ? (
                  <span className="mt-1 block text-xs text-red-600">
                    {fieldIssue(issues, "contact.phoneCc")}
                  </span>
                ) : null}
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-700">Phone number</span>
                <input
                  value={contact.phone}
                  onChange={(event) => setField("phone", event.target.value)}
                  className={inputClass}
                  inputMode="tel"
                  autoComplete="tel"
                />
                {fieldIssue(issues, "contact.phone") ? (
                  <span className="mt-1 block text-xs text-red-600">
                    {fieldIssue(issues, "contact.phone")}
                  </span>
                ) : null}
              </label>

              <label className="block text-sm sm:col-span-2">
                <span className="mb-1.5 block font-medium text-slate-700">Address</span>
                <input
                  value={contact.addressLine1}
                  onChange={(event) => setField("addressLine1", event.target.value)}
                  className={inputClass}
                  autoComplete="address-line1"
                />
                {fieldIssue(issues, "contact.addressLine1") ? (
                  <span className="mt-1 block text-xs text-red-600">
                    {fieldIssue(issues, "contact.addressLine1")}
                  </span>
                ) : null}
              </label>

              <label className="block text-sm sm:col-span-2">
                <span className="mb-1.5 block font-medium text-slate-700">
                  Address line 2 <span className="font-normal text-slate-400">(optional)</span>
                </span>
                <input
                  value={contact.addressLine2}
                  onChange={(event) => setField("addressLine2", event.target.value)}
                  className={inputClass}
                  autoComplete="address-line2"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-700">City</span>
                <input
                  value={contact.city}
                  onChange={(event) => setField("city", event.target.value)}
                  className={inputClass}
                  autoComplete="address-level2"
                />
                {fieldIssue(issues, "contact.city") ? (
                  <span className="mt-1 block text-xs text-red-600">
                    {fieldIssue(issues, "contact.city")}
                  </span>
                ) : null}
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-700">
                  State / province <span className="font-normal text-slate-400">(optional)</span>
                </span>
                <input
                  value={contact.state}
                  onChange={(event) => setField("state", event.target.value)}
                  className={inputClass}
                  autoComplete="address-level1"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-700">Country</span>
                <select
                  value={contact.country}
                  onChange={(event) => setField("country", event.target.value)}
                  className={inputClass}
                >
                  {COUNTRIES.map(([code, label]) => (
                    <option key={code} value={code}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-700">Postal code</span>
                <input
                  value={contact.zipcode}
                  onChange={(event) => setField("zipcode", event.target.value)}
                  className={inputClass}
                  autoComplete="postal-code"
                />
                {fieldIssue(issues, "contact.zipcode") ? (
                  <span className="mt-1 block text-xs text-red-600">
                    {fieldIssue(issues, "contact.zipcode")}
                  </span>
                ) : null}
              </label>
            </div>
          </section>

          <label className="flex items-start gap-3 rounded-3xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(event) => setAcceptTerms(event.target.checked)}
              className="mt-0.5 h-4 w-4"
            />
            <span>
              I agree to the LoxaMail <Link href="/terms" className="text-blue-600 underline">Terms</Link> and to the
              domain Registration Agreement that applies while the registry holds my details.
              {fieldIssue(issues, "acceptTerms") ? (
                <span className="mt-1 block text-xs text-red-600">
                  {fieldIssue(issues, "acceptTerms")}
                </span>
              ) : null}
            </span>
          </label>

          {submitError ? (
            <p className="rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
              {submitError}
            </p>
          ) : null}

          <div>
            <button
              type="submit"
              disabled={phase === "submitting"}
              className="rounded-full bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {phase === "submitting" ? "Registering…" : "Register domains"}
            </button>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              Registration is sent to the registry the moment you submit. You receive the order
              numbers immediately, and payment is by bank transfer or in cash at our office.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
