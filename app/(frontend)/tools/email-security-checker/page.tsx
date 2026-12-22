import Link from "next/link";
import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import { EmailResourceLinks } from "@/components/marketing/EmailResourcePage";
import EmailSecurityChecker from "@/components/marketing/EmailSecurityChecker";
import SeoPageExtras from "@/components/seo/SeoPageExtras";
import { managedPathMetadata } from "@/lib/seo-store";

const path = "/tools/email-security-checker";

export async function generateMetadata() {
  return managedPathMetadata(path);
}

const checks = [
  {
    name: "MX records",
    body: "Identify the servers that receive email for a domain and their priorities. An MX record does not prove that every mailbox is working.",
  },
  {
    name: "SPF records",
    body: "Find the TXT policy that declares permitted sending sources. Duplicate policies and an overly permissive final rule deserve attention.",
  },
  {
    name: "DKIM records",
    body: "Look up a published public key using a selector supplied by your email provider. The key's presence alone cannot prove outgoing messages are signed.",
  },
  {
    name: "DMARC records",
    body: "Inspect the published policy for the entered domain. Monitoring, quarantine and rejection policies have different effects; a parent-domain policy may also apply.",
  },
];

export default function EmailSecurityPage() {
  return (
    <>
      <SeoPageExtras path={path} />
      <Header />
      <main className="bg-slate-50">
        <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 sm:px-8 lg:px-10 lg:pt-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600">
            <Link href="/" className="hover:text-blue-700">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <span>Email security checker</span>
          </nav>
          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                Free email security checker
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">
                Check the public MX, SPF, DKIM and DMARC records for your
                business domain. Find configuration issues before they become
                email delivery problems.
              </p>
              <p className="mt-5 text-sm font-medium text-slate-700">
                Free to use. No account required.
              </p>
              <p className="mt-6 text-sm leading-6 text-slate-600">
                Already using Microsoft 365 or another email provider? You can
                check your domain here without changing any DNS records.
              </p>
            </div>
            <EmailSecurityChecker />
          </div>
        </section>
        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-10">
            <h2 className="text-3xl font-bold tracking-tight text-slate-950">
              What does this email DNS checker test?
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {checks.map((item) => (
                <article
                  key={item.name}
                  className="rounded-2xl border border-slate-200 p-5"
                >
                  <h3 className="font-semibold text-slate-950">{item.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-8 max-w-3xl space-y-5">
              <h2 className="text-2xl font-bold text-slate-950">
                Frequently asked questions
              </h2>
              <h3 className="font-semibold text-slate-950">
                Why does my DKIM check need a selector?
              </h3>
              <p className="leading-7 text-slate-600">
                Email providers publish DKIM keys under selector-specific DNS
                names. Use the selector assigned in your provider&apos;s setup
                documentation or administration console. A missing key for one
                selector does not mean the entire domain lacks DKIM.
              </p>
              <h3 className="font-semibold text-slate-950">
                Does a published record mean my email is secure?
              </h3>
              <p className="leading-7 text-slate-600">
                No. These results are an initial check of public DNS, not a
                complete security or deliverability audit. They do not test
                message signing, sender alignment, mail server availability or
                account security. DNS records can also take time to update.
              </p>
              <h3 className="font-semibold text-slate-950">
                What should I do if a record is missing?
              </h3>
              <p className="leading-7 text-slate-600">
                Confirm your email provider&apos;s required settings before
                editing DNS. Review all legitimate senders before changing SPF
                or enforcing DMARC. A lookup failure is not the same as a
                missing record; retry if the DNS service is unavailable.
              </p>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-10">
          <h2 className="mb-6 text-2xl font-bold text-slate-950">
            More free email resources
          </h2>
          <EmailResourceLinks current={path} />
          <div className="mt-8 rounded-3xl bg-slate-950 p-8 text-white sm:p-10">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Need help configuring your business email?
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-300">
              LoxaMail can help with Microsoft 365 setup, email migration and
              DNS configuration. Get professional support before making changes
              that could affect your business email.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700"
              >
                Contact LoxaMail
              </Link>
              <Link
                href="/business-email"
                className="font-medium text-blue-200 underline underline-offset-4"
              >
                Explore business email
              </Link>
              <Link
                href="/microsoft-365"
                className="font-medium text-blue-200 underline underline-offset-4"
              >
                Microsoft 365 services
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
