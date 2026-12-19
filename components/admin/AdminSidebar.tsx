"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Search, Users } from "lucide-react";
import BrandMark from "@/components/ui/BrandMark";

const navigation = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Clients", href: "/admin/clients", icon: Users },
  { label: "SEO", href: "/admin/seo", icon: Search },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:block">
      <div className="flex h-full min-h-screen flex-col">
        <div className="border-b border-slate-200 px-6 py-5">
          <BrandMark href="/admin" subtitle="Administration" />
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5">
          {navigation.map(({ label, href, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);

            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 px-6 py-5">
          <p className="text-xs text-slate-400">Business technology services</p>
          <p className="mt-1 text-xs font-medium text-slate-600">by ONLYZER</p>
        </div>
      </div>
    </aside>
  );
}
