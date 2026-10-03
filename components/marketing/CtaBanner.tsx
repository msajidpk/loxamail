import Link from "next/link";

export default function CtaBanner({
  eyebrow,
  title,
  body,
  ctaLabel,
  ctaHref,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
      <div className="rounded-3xl bg-slate-950 px-8 py-16 text-center md:px-16">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            {eyebrow}
          </p>
        ) : null}

        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-white md:text-4xl">
          {title}
        </h2>

        {body ? (
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-400 md:text-lg">
            {body}
          </p>
        ) : null}

        <Link
          href={ctaHref}
          className="mt-8 inline-flex items-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          {ctaLabel} →
        </Link>
      </div>
    </section>
  );
}
