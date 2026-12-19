import type { ReactNode } from "react";
import Link from "next/link";
import { requireInternalUser } from "@/lib/auth-guards";
import AdminSidebar from "@/components/admin/AdminSidebar";
import SignOutButton from "@/components/auth/SignOutButton";
import BrandMark from "@/components/ui/BrandMark";
import { privateMetadata } from "@/lib/seo";

export const metadata = privateMetadata("Administration", "/admin");

export default async function AdminLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const session = await requireInternalUser();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <div className="flex min-h-screen">
        <AdminSidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex min-h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-6">
            <div className="lg:hidden">
              <BrandMark href="/admin" subtitle="Administration" />
            </div>

            <div className="hidden lg:block">
              <p className="text-sm font-medium text-slate-950">
                Administration
              </p>
              <p className="text-xs text-slate-500">
                LoxaMail management system
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-medium text-slate-900">
                  {session.user.email}
                </p>
                <p className="text-xs text-slate-500">Administrator</p>
              </div>
              <SignOutButton />
            </div>
          </header>

          <nav className="flex gap-4 border-b border-slate-200 bg-white px-6 py-3 text-sm lg:hidden">
            <Link href="/admin" className="text-slate-600 hover:text-blue-600">
              Dashboard
            </Link>
            <Link
              href="/admin/clients"
              className="text-slate-600 hover:text-blue-600"
            >
              Clients
            </Link>
          </nav>

          <main className="flex-1 p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
