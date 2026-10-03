import Link from "next/link";

export default function ServiceCard({
  index,
  title,
  text,
  href,
  className = "bg-[#eaf2ff]",
}: {
  index: string;
  title: string;
  text: string;
  href?: string;
  className?: string;
}) {
  const inner = (
    <>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-500">{index}</span>
        <span className="text-xl text-slate-400 transition group-hover:translate-x-1">
          ↗
        </span>
      </div>
      <div className="mt-28">
        <h3 className="text-2xl font-semibold tracking-tight text-slate-950">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
      </div>
    </>
  );

  const classNames = `group block min-h-[300px] rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-1 ${className}`;

  return href ? (
    <Link href={href} className={classNames}>
      {inner}
    </Link>
  ) : (
    <article className={classNames}>{inner}</article>
  );
}
