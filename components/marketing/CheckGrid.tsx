export default function CheckGrid({ items }: { items: string[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {items.map((item) => (
        <div
          key={item}
          className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4"
        >
          <span className="text-green-600" aria-hidden>
            ✓
          </span>
          <p className="text-sm font-medium text-slate-800">{item}</p>
        </div>
      ))}
    </div>
  );
}
