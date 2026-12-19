import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { requirePortalContext } from "@/lib/portal";
import BrandMark from "@/components/ui/BrandMark";
import SignOutButton from "@/components/auth/SignOutButton";
import PortalNav from "@/components/portal/PortalNav";
import { privateMetadata } from "@/lib/seo";

export const metadata = privateMetadata("Client Portal", "/portal");

export default async function PortalLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const { session, memberships } = await requirePortalContext();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <BrandMark href="/portal" subtitle="Client portal" />

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-slate-900">
                {session.user.email}
              </p>
              <p className="text-xs text-slate-500">Client user</p>
            </div>
            <SignOutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8 lg:flex-row">
        <aside className="flex shrink-0 flex-col gap-6 lg:w-60">
          <PortalNav />

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Your accounts
            </p>
            <div className="mt-3 space-y-3">
              {memberships.map((membership) => (
                <div key={membership.id} className="text-sm">
                  <p className="font-medium text-slate-900">
                    {membership.displayName}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {membership.roleKey ?? "Account member"}
                  </p>
                </div>
              ))}
            </div>
            <Link
              href="/portal/profile"
              className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
            >
              View details
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
