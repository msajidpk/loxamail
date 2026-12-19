import Link from "next/link";

export default function BrandMark({
  href = "/",
  subtitle,
  tone = "light",
}: {
  href?: string;
  subtitle?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <Link href={href} className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-base font-bold text-white shadow-sm shadow-blue-600/25">
        L
      </span>
      <span className="block">
        <span
          className={`block font-display text-xl leading-none font-semibold tracking-tight ${dark ? "text-white" : "text-slate-950"}`}
        >
          LoxaMail
        </span>
        {subtitle ? (
          <span
            className={`mt-1 block text-[10px] leading-none font-semibold tracking-[0.18em] uppercase ${dark ? "text-slate-400" : "text-slate-400"}`}
          >
            {subtitle}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
