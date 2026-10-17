import { Star } from "lucide-react";

export default function TrustStrip({
  items,
}: {
  items: { quote: string; source: string }[];
}) {
  return (
    <section className="border-b border-slate-100 bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 sm:px-8 md:grid-cols-3 lg:px-10">
        {items.map((item) => (
          <figure
            key={item.quote}
            className="rounded-2xl border border-transparent p-4 text-center transition hover:border-slate-100 hover:bg-slate-50 md:text-left"
          >
            <div className="flex justify-center gap-0.5 text-amber-400 md:justify-start">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-3 text-sm text-slate-600">
              “{item.quote}”
            </blockquote>
            <figcaption className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              {item.source}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
