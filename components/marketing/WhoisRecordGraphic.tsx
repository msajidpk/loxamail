import {
  Activity,
  BadgeCheck,
  CalendarDays,
  Clock,
  Globe,
  Lock,
  Search,
  Server,
  ShieldCheck,
} from "lucide-react";

const stats = [
  { icon: Globe, label: "Registrar", value: "Example Registrar" },
  { icon: Server, label: "Nameservers", value: "ns1 · ns2" },
  { icon: Clock, label: "Last updated", value: "02 Feb 2026" },
  { icon: ShieldCheck, label: "DNSSEC", value: "Signed" },
];

const statuses = ["clientTransferProhibited", "signedDelegation"];

export default function WhoisRecordGraphic() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-blue-300/40 blur-3xl animate-glow-pulse" />
      <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-violet-300/40 blur-3xl animate-glow-pulse" />

      <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_40px_90px_-40px_rgba(15,23,42,.4)]">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />

          <div className="ml-3 flex flex-1 items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5">
            <Lock className="h-3 w-3 text-slate-400" />
            <span className="text-[11px] text-slate-400">whois.loxamail.com</span>
          </div>

          <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </span>
        </div>

        <div className="relative p-5">
          <div className="absolute inset-0 bg-grid opacity-30" />

          <div className="relative">
            {/* Search bar */}
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
              <Search className="ml-2 h-4 w-4 shrink-0 text-slate-400" />
              <span className="flex flex-1 items-center text-sm font-medium text-slate-800">
                yourcompany.com
                <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-blue-600 align-middle" />
              </span>
              <span className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white">Look it up</span>
            </div>

            {/* Result */}
            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white">
                    <Globe className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold text-slate-950">yourcompany.com</p>
                    <p className="text-[11px] text-slate-500">Registered since 2014</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Registered
                </span>
              </div>

              {/* Term timeline */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-slate-500">
                    Registered <span className="text-slate-900">2014</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-blue-600 shadow-sm">
                    <Activity className="h-3 w-3" />2 yrs left
                  </span>
                  <span className="text-slate-500">
                    Expires <span className="text-slate-900">2029</span>
                  </span>
                </div>
                <div className="relative mt-2 h-2.5 rounded-full bg-slate-200">
                  <div className="absolute inset-y-0 left-0 w-[84%] rounded-full bg-gradient-to-r from-blue-500 via-blue-600 to-violet-500" />
                  <span className="absolute -top-1 left-0 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white bg-blue-600 shadow" />
                  <span className="absolute -top-1 left-[84%] h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white bg-violet-500 shadow" />
                </div>
              </div>

              {/* Stat tiles */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                {stats.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="rounded-xl border border-slate-200 bg-white p-3">
                    <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                      <Icon className="h-3 w-3 text-blue-600" />
                      {label}
                    </span>
                    <p className="mt-1 truncate text-xs font-semibold text-slate-900">{value}</p>
                  </div>
                ))}
              </div>

              {/* Status chips */}
              <div className="mt-3 flex flex-wrap gap-2">
                {statuses.map((s) => (
                  <span key={s} className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 font-mono text-[10px] text-slate-600 ring-1 ring-slate-200">
                    <Lock className="h-3 w-3 text-blue-600" />
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating chips */}
      <div className="absolute -bottom-5 left-4 hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl sm:block">
        <p className="flex items-center gap-2 text-xs font-semibold text-slate-900">
          <CalendarDays className="h-4 w-4 text-blue-600" />
          Renews 18 Mar 2029
        </p>
      </div>

      <div className="absolute top-1/2 -right-5 hidden rounded-2xl bg-slate-950 px-4 py-3 text-white shadow-xl sm:block">
        <p className="flex items-center gap-2 text-xs font-semibold">
          <ShieldCheck className="h-4 w-4 text-blue-400" />
          Transfer locked
        </p>
      </div>
    </div>
  );
}
