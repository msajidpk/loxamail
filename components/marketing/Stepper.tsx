export default function Stepper({
  steps,
}: {
  steps: { number: string; title: string; description: string }[];
}) {
  return (
    <div className="rounded-[2rem] border border-blue-100 bg-white p-5 shadow-xl shadow-blue-900/5 sm:p-7">
      {steps.map(({ number, title, description }, index) => (
        <div
          key={number}
          className="group flex gap-5 p-5 transition hover:bg-blue-50/40 rounded-2xl"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
            {number}
          </span>
          <div>
            <h3 className="font-semibold text-slate-950">{title}</h3>
            <p className="mt-1 text-sm text-slate-500">{description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
