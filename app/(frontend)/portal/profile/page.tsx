import { prisma } from "@/lib/db";
import { requirePortalContext } from "@/lib/portal";
import PageHeader from "@/components/ui/PageHeader";
import StatusBadge from "@/components/ui/StatusBadge";

export default async function PortalProfilePage() {
  const { session, memberships, accountIds } = await requirePortalContext();

  const contacts = await prisma.contact.findMany({
    where: { customerAccountId: { in: accountIds } },
    orderBy: { displayName: "asc" },
    select: {
      id: true,
      displayName: true,
      email: true,
      customerAccountId: true,
      customerAccount: { select: { displayName: true } },
    },
  });

  return (
    <div>
      <PageHeader
        eyebrow="Client portal"
        title="Profile"
        description="Read-only details for your login and the accounts you can access."
      />

      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="font-display text-lg font-semibold text-slate-950">
            Login details
          </h2>
        </div>
        <div className="divide-y divide-slate-100">
          <div className="flex flex-wrap justify-between gap-3 px-6 py-4">
            <span className="text-sm text-slate-500">Email</span>
            <span className="text-sm font-medium text-slate-900">
              {session.user.email}
            </span>
          </div>
          <div className="flex flex-wrap justify-between gap-3 px-6 py-4">
            <span className="text-sm text-slate-500">Status</span>
            <StatusBadge value={session.user.status} />
          </div>
          <div className="flex flex-wrap justify-between gap-3 px-6 py-4">
            <span className="text-sm text-slate-500">Accounts</span>
            <span className="text-sm font-medium text-slate-900">
              {memberships.length}
            </span>
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="font-display text-lg font-semibold text-slate-950">
            Accounts
          </h2>
        </div>
        <div className="divide-y divide-slate-100">
          {memberships.map((membership) => (
            <div
              key={membership.id}
              className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
            >
              <div>
                <p className="text-sm font-medium text-slate-900">
                  {membership.displayName}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {membership.roleKey ?? "Account member"}
                </p>
              </div>
              <StatusBadge value="ACTIVE" />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="font-display text-lg font-semibold text-slate-950">
            Account contacts
          </h2>
        </div>
        {contacts.length === 0 ? (
          <p className="px-6 py-10 text-center text-sm text-slate-500">
            No contacts on file for your accounts.
          </p>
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
