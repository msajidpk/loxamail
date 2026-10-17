const mailRows = [
  { from: "Accounts", subject: "Invoice 2481 approved", time: "09:42", unread: true },
  { from: "Bilal Khan", subject: "Revised proposal, with comments", time: "09:15", unread: true },
  { from: "Booking page", subject: "New meeting: Thursday 3:00 pm", time: "Yesterday", unread: false },
];

export default function BusinessEmailCard() {
  return (
    <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-blue-200/60 blur-3xl animate-glow-pulse" />
      <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-violet-200/50 blur-3xl animate-glow-pulse" />

      <div className="relative rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-[0_30px_80px_-30px_rgba(15,23,42,.25)] animate-float-slow">
        <div className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-950">Inbox</p>
              <p className="mt-0.5 text-xs text-slate-400">ayesha@yourcompany.pk</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600">
              Spam filtered
            </span>
          </div>

          <div className="mt-5 divide-y divide-slate-100">
            {mailRows.map((row) => (
              <div key={row.from} className="flex items-start gap-3 py-3.5">
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                    row.unread ? "bg-blue-600" : "bg-transparent"
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-950">{row.from}</p>
                  <p className="truncate text-xs text-slate-500">{row.subject}</p>
                </div>
                <span className="text-[11px] text-slate-400">{row.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute -bottom-6 right-4 rounded-2xl bg-slate-950 px-6 py-4 shadow-xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            Business email from
          </p>
          <p className="mt-1 font-display text-2xl font-semibold text-blue-400">
            PKR 900
            <span className="ml-2 text-xs font-normal text-slate-400">
              a mailbox / month
            </span>
          </p>
        </div>
      </div>

      <div className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xl sm:block">
        <p className="text-xs font-medium text-slate-400">Migration</p>
        <p className="mt-1 text-sm font-semibold text-slate-900">Free on every plan</p>
      </div>
    </div>
  );
}
