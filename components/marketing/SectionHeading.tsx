export default function SectionHeading({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-700">
          {eyebrow}
        </p>
      ) : null}

      <h2 className="font-display mt-5 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
        {title}
      </h2>

      {lead ? (
        <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
