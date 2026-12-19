import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import BrandMark from "@/components/ui/BrandMark";
import SignOutButton from "@/components/auth/SignOutButton";
import { privateMetadata } from "@/lib/seo";

export const metadata = privateMetadata("No Access", "/no-access");

export default async function NoAccessPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm shadow-slate-200/50">
        <div className="flex justify-center">
          <BrandMark href="/" />
        </div>

        <h1 className="mt-8 font-display text-2xl font-semibold tracking-tight text-slate-950">
          No client account linked
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          {session.user.email} is signed in but has no active customer account
          membership. Ask your LoxaMail administrator to link this login to a
          customer account.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/"
            className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Back to website
          </Link>
          <SignOutButton className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 transition hover:text-slate-950" />
        </div>
      </div>
    </main>
  );
}
