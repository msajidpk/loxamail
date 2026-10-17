import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CtaBanner({
  eyebrow,
  title,
  body,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
      <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-8 py-16 text-center md:px-16">
        <div className="absolute -top-24 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-blue-600/25 blur-3xl animate-glow-pulse" />
        <div className="absolute inset-0 bg-grid opacity-[0.35]" />

        <div className="relative">
          {eyebrow ? (
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              <Sparkles className="h-3.5 w-3.5" />
              {eyebrow}
            </p>
          ) : null}

          <h2 className="font-display mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-white md:text-5xl">
            {title}
          </h2>

          {body ? (
            <p className="mx-auto mt-4 max-w-xl text-base text-slate-400 md:text-lg">
              {body}
            </p>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={ctaHref}
              className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/30"
            >
              {ctaLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            {secondaryLabel && secondaryHref ? (
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
              >
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
