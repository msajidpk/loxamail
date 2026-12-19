import { prisma } from "@/lib/db";
import PageHeader from "@/components/ui/PageHeader";
import ClientsClient from "@/components/admin/clients/ClientsClient";

export default async function ClientsPage() {
  const [accounts, users, memberships] = await Promise.all([
    prisma.customerAccount.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        displayName: true,
        type: true,
        status: true,
        createdAt: true,
        _count: { select: { memberships: true, contacts: true } },
      },
    }),
    prisma.user.findMany({
      orderBy: { email: "asc" },
      select: {
        id: true,
        email: true,
        status: true,
        createdAt: true,
        _count: { select: { memberships: true } },
      },
    }),
    prisma.customerMembership.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        status: true,
        userId: true,
        customerAccountId: true,
        user: { select: { email: true } },
        customerAccount: { select: { displayName: true } },
      },
    }),
  ]);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="Clients"
        title="Client access"
        description="Create customer accounts, manage client logins, link users to accounts and reset passwords."
      />

      <ClientsClient
        accounts={accounts.map((account) => ({
          ...account,
          createdAt: account.createdAt.toISOString(),
        }))}
        users={users.map((user) => ({
          ...user,
          createdAt: user.createdAt.toISOString(),
        }))}
        memberships={memberships.map((membership) => ({
          id: membership.id,
          status: membership.status,
          userId: membership.userId,
          customerAccountId: membership.customerAccountId,
          userEmail: membership.user.email,
          accountName: membership.customerAccount.displayName,
        }))}
      />
    </div>
  );
}
