import Link from "next/link";
import { ArrowUpRight, Building2, Contact } from "lucide-react";
import { prisma } from "@/lib/db";
import { requirePortalContext } from "@/lib/portal";
import PageHeader from "@/components/ui/PageHeader";
import StatusBadge from "@/components/ui/StatusBadge";

export default async function PortalOverviewPage() {
  const { session, memberships, accountIds } = await requirePortalContext();

  const [accounts, contacts] = await Promise.all([
    prisma.customerAccount.findMany({
      where: { id: { in: accountIds } },
      orderBy: { displayName: "asc" },
      select: {
        id: true,
        displayName: true,
        type: true,
        status: true,
        _count: { select: { contacts: true } },
      },
    }),
    prisma.contact.findMany({
      where: { customerAccountId: { in: accountIds } },
      orderBy: { displayName: "asc" },
      take: 10,
      select: {
        id: true,
        displayName: true,
        email: true,
        customerAccount: { select: { displayName: true } },
      },
    }),
  ]);

  const stats = [
    { label: "Accounts", value: accounts.length, icon: Building2 },
    { label: "Contacts", value: contacts.length, icon: Contact },
    { label: "Portal access", value: memberships.length, icon: ArrowUpRight },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Client portal"
        title="Overview"
        description={`Signed in as ${session.user.email}. These are the accounts you can access.`}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{label}</p>
              <Icon className="h-4 w-4 text-blue-600" />
            </div>
            <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-950">
              {value}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="font-display text-lg font-semibold text-slate-950">
            Your accounts
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Accounts linked to your login.
          </p>
        </div>

        <div className="grid gap-4 p-6 sm:grid-cols-2">
          {accounts.map((account) => (
            <div
              key={account.id}
              className="rounded-xl border border-slate-200 p-5 transition hover:border-blue-200 hover:bg-blue-50/30"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-slate-900">
                    {account.displayName}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {account._count.contacts} contact
                    {account._count.contacts === 1 ? "" : "s"}
                  </p>
                </div>
                <StatusBadge value={account.type} />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <StatusBadge value={account.status} />
                <Link
                  href="/portal/profile"
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                >
                  View profile
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="font-display text-lg font-semibold text-slate-950">
            Contacts
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            People associated with your accounts.
          </p>
        </div>

        {contacts.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-900">
              No contacts yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Your LoxaMail administrator can add contacts to your account.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {contacts.map((contact) => (
              <div
                key={contact.id}
                className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
              >
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {contact.displayName}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {contact.customerAccount.displayName}
                  </p>
                </div>
                <p className="text-sm text-slate-600">
                  {contact.email ?? "No email on file"}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
