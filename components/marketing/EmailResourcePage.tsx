import Link from "next/link";
import type { ReactNode } from "react";
import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import SeoPageExtras from "@/components/seo/SeoPageExtras";
import { emailResources } from "@/content/email-resources";
import EmailResourceContactLink from "@/components/marketing/EmailResourceContactLink";

export function EmailResourceLinks({ current }: { current?: string }) {
  return (
    <nav
      aria-label="Related email resources"
      className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
    >
      {current !== "/tools/email-security-checker" && (
        <Link
          href="/tools/email-security-checker"
          className="rounded-xl border border-slate-200 bg-white p-4 font-semibold text-blue-700 hover:border-blue-500"
        >
          Email security checker →
        </Link>
      )}
      {emailResources
        .filter((item) => item.path !== current)
        .map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className="rounded-xl border border-slate-200 bg-white p-4 font-semibold text-blue-700 hover:border-blue-500"
          >
            {item.heading} →
          </Link>
        ))}
    </nav>
  );
}

export function FreeEmailToolsSection() {
  return (
    <section className="border-y border-slate-200 bg-slate-50" aria-labelledby="free-email-tools">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-10">
        <h2 id="free-email-tools" className="text-3xl font-bold tracking-tight text-slate-950">
          Free business email tools and migration guide
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          Check your email DNS, draft SPF and DMARC records, find your mail
          servers, calculate email costs and plan a Microsoft 365 migration.
          No account is required.
        </p>
        <div className="mt-6">
          <EmailResourceLinks />
        </div>
      </div>
    </section>
  );
}

export default function EmailResourcePage({
  path,
  children,
}: {
  path: string;
  children: ReactNode;
}) {
  const resource = emailResources.find((item) => item.path === path);
  if (!resource) throw new Error("Unknown email resource");
  return (
    <>
      <SeoPageExtras path={path} />
      <Header />
      <main className="bg-slate-50 text-slate-950">
        <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-10 lg:py-20">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap gap-2 text-sm text-slate-600"
          >
            <Link href="/" className="hover:text-blue-700">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/business-email" className="hover:text-blue-700">
              Business email
            </Link>
            <span aria-hidden="true">/</span>
            <span>{resource.heading}</span>
          </nav>
          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                {resource.heading}
              </h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                {resource.intro}
              </p>
              <p className="mt-6 text-sm font-medium text-slate-700">
                Free to use. No account required.
              </p>
              {path === "/guides/microsoft-365-migration" && (
                <p className="mt-6 text-sm leading-6 text-slate-600">
                  Reference:{" "}
                  <a
                    className="font-semibold text-blue-700 underline"
                    href="https://learn.microsoft.com/exchange/mailbox-migration/mailbox-migration"
                  >
                    Microsoft Learn migration methods
                  </a>
                  .
                </p>
              )}
              {path === "/tools/dmarc-record-generator" && (
                <p className="mt-6 text-sm leading-6 text-slate-600">
                  Reference:{" "}
                  <a className="font-semibold text-blue-700 underline" href="https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure">
                    Microsoft Learn DMARC configuration
                  </a>.
                </p>
              )}
              {path === "/tools/spf-record-generator" && (
                <p className="mt-6 text-sm leading-6 text-slate-600">
                  Reference:{" "}
                  <a
                    className="font-semibold text-blue-700 underline"
                    href="https://learn.microsoft.com/en-us/microsoft-365/security/office-365-security/email-authentication-spf-configure"
                  >
                    Microsoft Learn SPF configuration
                  </a>
                  . Verify the correct include for your cloud environment.
                </p>
              )}
            </div>
            <div className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {children}
            </div>
          </div>
        </section>
        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-10">
            <h2 className="text-3xl font-bold tracking-tight">
              What you need to know
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {resource.sections.map(([heading, body]) => (
                <article
                  key={heading}
                  className="rounded-2xl border border-slate-200 p-6"
                >
                  <h3 className="text-lg font-semibold">{heading}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl space-y-8 px-6 py-14 sm:px-8 lg:px-10">
          <h2 className="text-2xl font-bold">
            More free email tools and guides
          </h2>
          <EmailResourceLinks current={path} />
          <div className="rounded-3xl bg-slate-950 p-8 text-white sm:p-10">
            <h2 className="text-2xl font-bold">
              Need professional help with business email?
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-300">
              Talk to LoxaMail about Microsoft 365 setup, migration, security
              and support for your business.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <EmailResourceContactLink source={path} />
              <Link
                href="/business-email"
                className="font-medium text-blue-200 underline underline-offset-4"
              >
                Explore business email
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
