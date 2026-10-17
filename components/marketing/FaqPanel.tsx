"use client";

import { useState } from "react";

export default function FaqPanel({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
      <div className="divide-y divide-slate-200">
        {items.map((item, index) => (
          <button
            key={item.q}
            type="button"
            onClick={() => setActive(index)}
            aria-current={active === index}
            className={`flex w-full items-baseline gap-4 py-4 text-left transition hover:pl-1 ${
              active === index ? "text-blue-600" : "text-slate-700"
            }`}
          >
            <span className="font-mono text-xs font-bold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-[15px] font-semibold">{item.q}</span>
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Answer{" "}
          <span className="text-blue-600">
            {String(active + 1).padStart(2, "0")}
          </span>
        </p>
        <h3 className="font-display mt-3 text-xl font-semibold text-slate-950">
          {items[active].q}
        </h3>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          {items[active].a}
        </p>

        <div className="mt-8 flex items-center gap-4 border-t border-slate-200 pt-6">
          <p className="text-xs text-slate-400">Still deciding?</p>
          <a
            href="/contact"
            className="text-sm font-semibold text-blue-600 transition hover:underline"
          >
            Talk to an expert →
          </a>
        </div>
      </div>
    </div>
  );
}
