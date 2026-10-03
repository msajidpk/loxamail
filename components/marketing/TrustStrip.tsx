export default function TrustStrip({
  items,
}: {
  items: { quote: string; source: string }[];
}) {
  return (
    <section className="border-b border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <div className="grid items-center gap-6 md:grid-cols-3">
          {items.map((item) => (
            <figure key={item.quote} className="text-center md:text-left">
              <div className="text-sm text-amber-500" aria-label="5 star rating">
                ★★★★★
              </div>
              <blockquote className="mt-2 text-sm text-slate-600">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                {item.source}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
