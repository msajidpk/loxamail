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
          className={`flex gap-5 p-5 ${index !== 0 ? "border-t border-slate-100" : ""}`}
        >
          <span className="pt-1 text-xs font-bold text-blue-600">{number}</span>
          <div>
            <h3 className="font-semibold text-slate-950">{title}</h3>
            <p className="mt-1 text-sm text-slate-500">{description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
