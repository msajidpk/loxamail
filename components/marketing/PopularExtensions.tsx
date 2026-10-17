"use client";

import { useState } from "react";

const popular = [
  { ext: ".ai", price: { pkr: "PKR 36,470", usd: "$121.54" }, note: "Registered for 2 years at a time" },
  { ext: ".app", price: { pkr: "PKR 6,780", usd: "$22.59" }, note: "then PKR 8,280/year" },
  { ext: ".biz", price: { pkr: "PKR 8,530", usd: "$28.41" }, note: "then PKR 10,500/year" },
  { ext: ".co", price: { pkr: "PKR 11,280", usd: "$37.59" }, note: "then PKR 13,640/year" },
  { ext: ".com", price: { pkr: "PKR 4,500", usd: "$14.99" }, note: "renews at the same rate" },
  { ext: ".com.pk", price: { pkr: "PKR 2,500", usd: "$8.33" }, note: "Registered for 2 years at a time" },
  { ext: ".info", price: { pkr: "PKR 6,630", usd: "$22.09" }, note: "renews at the same rate" },
  { ext: ".io", price: { pkr: "PKR 21,540", usd: "$71.79" }, note: "then PKR 25,740/year" },
];

const palette = ["bg-[#eaf2ff]", "bg-[#f5f1ff]", "bg-[#eef9f3]", "bg-[#fff4e8]"];

export default function PopularExtensions() {
  const [currency, setCurrency] = useState<"pkr" | "usd">("pkr");

  return (
    <>
      <div className="mt-10 flex gap-2">
        {(["pkr", "usd"] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCurrency(c)}
            aria-pressed={currency === c}
            className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
              currency === c
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
            }`}
          >
            {c.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {popular.map((p, i) => (
          <article
            key={p.ext}
            className={`relative rounded-2xl border border-slate-200 p-6 text-center transition hover:-translate-y-1 hover:shadow-lg ${palette[i % 4]}`}
          >
            <span className="absolute right-3 top-3 rounded-full bg-blue-600 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
              Popular
            </span>
            <p className="font-display text-2xl font-semibold text-slate-950">{p.ext}</p>
            <p className="mt-2 text-sm font-semibold text-blue-600">
              {p.price[currency]}
              <span className="text-slate-400">/year</span>
            </p>
            <p className="mt-1 text-xs text-slate-400">{p.note}</p>
          </article>
        ))}
      </div>
    </>
  );
}
