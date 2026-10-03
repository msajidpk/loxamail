export default function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="divide-y divide-slate-200">
      {items.map((item, index) => (
        <li key={item} className="flex items-center gap-5 py-4">
          <span className="font-mono text-sm font-semibold text-blue-600">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="text-base text-slate-700">{item}</p>
        </li>
      ))}
    </ol>
  );
}
