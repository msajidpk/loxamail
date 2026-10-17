import { ShieldCheck } from "lucide-react";

export default function HeroCard({
  panelTitle,
  panelSubtitle,
  status,
  emailHeading,
  emailAddress,
  platform,
  completion,
  checklist,
  floatingLabel,
  floatingText,
}: {
  panelTitle: string;
  panelSubtitle: string;
  status: string;
  emailHeading: string;
  emailAddress: string;
  platform: string;
  completion: string;
  checklist: string[];
  floatingLabel: string;
  floatingText: string;
}) {
  return (
    <div className="relative mx-auto w-full max-w-xl animate-float-slow lg:ml-auto">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-blue-200/60 blur-3xl animate-glow-pulse" />
      <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-violet-200/50 blur-3xl animate-glow-pulse" />

      <div className="relative rounded-[2rem] border border-slate-200 bg-white p-3 shadow-[0_30px_80px_-30px_rgba(15,23,42,.25)]">
        <div className="rounded-[1.5rem] bg-slate-950 p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white">{panelTitle}</p>
              <p className="mt-1 text-xs text-slate-400">{panelSubtitle}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              {status}
            </span>
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[.06] p-5">
            <p className="text-xs font-medium uppercase tracking-[.14em] text-slate-500">
              {emailHeading}
            </p>
            <p className="mt-3 text-xl font-medium text-white">{emailAddress}</p>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
            </div>
            <div className="mt-3 flex justify-between text-xs text-slate-500">
              <span>{platform}</span>
              <span>{completion}</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {checklist.map((label) => (
              <div
                key={label}
                className="rounded-xl bg-white/[.06] p-4 transition hover:bg-white/[.12]"
              >
                <span className="text-sm text-emerald-400">✓</span>
                <p className="mt-2 text-sm font-medium text-slate-200">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xl sm:block">
        <p className="text-xs font-medium text-slate-400">{floatingLabel}</p>
        <p className="mt-1 text-sm font-semibold text-slate-900">{floatingText}</p>
      </div>
    </div>
  );
}
