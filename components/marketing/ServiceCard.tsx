import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export default function ServiceCard({
  index,
  title,
  text,
  href,
  icon,
  className = "bg-[#eaf2ff]",
}: {
  index: string;
  title: string;
  text: string;
  href?: string;
  icon?: ReactNode;
  className?: string;
}) {
  const inner = (
    <>
      <div className="flex items-center justify-between">
        {icon ? (
          <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/70 text-blue-600 transition duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
            {icon}
          </span>
        ) : (
          <span className="font-mono text-sm font-semibold text-slate-500">
            {index}
          </span>
        )}
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-slate-500 transition group-hover:rotate-45 group-hover:bg-blue-600 group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-16">
        <h3 className="font-display text-2xl font-semibold tracking-tight text-slate-950">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
      </div>
    </>
  );

  const classNames = `group block min-h-[300px] rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-900/10 ${className}`;

  return href ? (
    <Link href={href} className={classNames}>
      {inner}
    </Link>
  ) : (
    <article className={classNames}>{inner}</article>
  );
}
