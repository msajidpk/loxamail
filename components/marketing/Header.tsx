"use client";

import { Search, RefreshCcw, FileText, Globe } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const domainsMenu = [
  { label: "Domain Registration", href: "/domains", sub: "Search a name and register it", icon: Search },
  { label: "Domain Transfer", href: "/domain-transfer", sub: "Move a domain to us and keep its time", icon: RefreshCcw },
  { label: "Domain Pricing", href: "/domain-pricing", sub: "Register, renew and transfer prices", icon: FileText },
  { label: "WHOIS Lookup", href: "/whois", sub: "Read the public record for any domain", icon: Globe },
];

const navigation = [
  ["Domains", "/domains"],
  ["Web Hosting", "/web-hosting"],
  ["Email Hosting", "/business-email"],
  ["Managed Cloud", "/managed-cloud"],
  ["AI & App Services", "/ai-apps-services"],
  ["Contact Us", "/contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-2 px-4 sm:px-8 lg:px-6 xl:px-10">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/brand/loxamail-logo.webp"
            alt="LoxaMail"
            width={2048}
            height={682}
            className="h-auto w-[124px] sm:w-[156px] xl:w-[180px]"
            unoptimized
            loading="eager"
          />
        </Link>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-7">
          <div className="group relative">
            <button className="flex items-center gap-1.5 text-[13px] font-medium text-slate-600 transition hover:text-blue-600">
              Domains
              <svg className="h-3.5 w-3.5 transition group-hover:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg>
            </button>

            <div className="invisible absolute left-0 top-full z-50 w-72 pt-4 opacity-0 transition group-hover:visible group-hover:opacity-100">
              <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                {domainsMenu.map(({ label, href, sub, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    className="flex items-start gap-3.5 rounded-xl px-4 py-3 transition hover:bg-blue-50"
                  >
                    <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-[13px] font-semibold text-slate-900">{label}</span>
                      <span className="mt-0.5 block text-xs text-slate-500">{sub}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {navigation.slice(1).map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="text-[13px] font-medium text-slate-600 transition hover:text-blue-600 relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-blue-600 after:transition-all hover:after:w-full"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <Link
            href="/login"
            className="hidden rounded-full bg-blue-600 px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-blue-700 sm:block"
          >
            Client Login
          </Link>

          <Link
            href="/contact"
            className="rounded-full bg-slate-950 px-3 py-2.5 sm:px-5 text-[13px] font-semibold text-white transition hover:bg-blue-600"
          >
            Get Started
          </Link>

          <button
            type="button"
            className="rounded-md p-2 text-slate-700 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-slate-100 px-6 py-4 lg:hidden">
          {domainsMenu.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-600"
            >
              {label}
            </Link>
          ))}
          {navigation.slice(1).map(([label, href]) => (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-600"
            >
              {label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

