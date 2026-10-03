export default function TestimonialWall({
  quotes,
}: {
  quotes: { quote: string; name: string; role: string }[];
}) {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
          Testimonials
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
          What our clients say
        </h2>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {quotes.map((q) => (
            <figure
              key={q.name + q.quote}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <blockquote className="text-sm leading-6 text-slate-600">
                “{q.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-slate-950">
                {q.name}
                <span className="ml-2 text-xs font-normal text-slate-400">
                  {q.role}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
