import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { prisma } from "@/lib/db";
import PageHeader from "@/components/ui/PageHeader";
import StatusBadge from "@/components/ui/StatusBadge";

export default async function AdminDashboardPage() {
  const [accounts, users, memberships, contacts, recentAccounts] =
    await Promise.all([
      prisma.customerAccount.count(),
      prisma.user.count(),
      prisma.customerMembership.count(),
      prisma.contact.count(),
      prisma.customerAccount.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          displayName: true,
          type: true,
          status: true,
          _count: { select: { memberships: true } },
        },
      }),
    ]);

  const stats = [
    { label: "Customer accounts", value: accounts },
    { label: "Users", value: users },
    { label: "Account memberships", value: memberships },
    { label: "Contacts", value: contacts },
  ];

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="Manage customer accounts, client logins and portal access."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-950">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-950">
              Recent accounts
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Newest customer accounts in this workspace.
            </p>
          </div>
          <Link
            href="/admin/clients"
            className="flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Manage clients
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {recentAccounts.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-900">
              No customer accounts yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Create one from the Clients page to get started.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentAccounts.map((account) => (
              <div
                key={account.id}
                className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
              >
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {account.displayName}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {account._count.memberships} linked user
                    {account._count.memberships === 1 ? "" : "s"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge value={account.type} />
                  <StatusBadge value={account.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
