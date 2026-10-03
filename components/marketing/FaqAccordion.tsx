"use client";

import { useState } from "react";

export default function FaqAccordion({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {items.map((item, index) => (
        <div key={item.q}>
          <button
            type="button"
            onClick={() => setOpen(open === index ? null : index)}
            className="flex w-full items-center justify-between px-6 py-5 text-left"
            aria-expanded={open === index}
          >
            <span className="text-base font-semibold text-slate-950">
              {item.q}
            </span>
            <span className="text-xl text-slate-400">
              {open === index ? "−" : "+"}
            </span>
          </button>

          {open === index ? (
            <p className="px-6 pb-5 text-sm leading-6 text-slate-600">
              {item.a}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
