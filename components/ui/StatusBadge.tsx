const styles: Record<string, string> = {
  ACTIVE: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  INACTIVE: "bg-slate-100 text-slate-600 ring-slate-500/20",
  SUSPENDED: "bg-amber-50 text-amber-700 ring-amber-600/20",
  COMPANY: "bg-blue-50 text-blue-700 ring-blue-600/20",
  INDIVIDUAL: "bg-violet-50 text-violet-700 ring-violet-600/20",
};

function label(value: string) {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function StatusBadge({ value }: { value: string }) {
  const className =
    styles[value] ?? "bg-slate-100 text-slate-600 ring-slate-500/20";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${className}`}
    >
      {label(value)}
    </span>
  );
}
