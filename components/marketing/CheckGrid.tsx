import { Check } from "lucide-react";

export default function CheckGrid({ items }: { items: string[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item}
          className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-50 text-green-600 transition group-hover:scale-110">
            <Check className="h-4 w-4" />
          </span>
          <p className="text-sm font-medium text-slate-800">{item}</p>
        </div>
      ))}
    </div>
  );
}
