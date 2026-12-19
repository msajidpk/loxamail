import { redirect } from "next/navigation";
import { auth } from "@/auth";
import LoginForm from "@/components/auth/LoginForm";
import BrandMark from "@/components/ui/BrandMark";
import { privateMetadata } from "@/lib/seo";

export const metadata = privateMetadata("Client Login", "/login");

export default async function LoginPage() {
  const session = await auth();

  if (session?.user?.id) {
    redirect(
      session.user.internalRoles.length
        ? "/admin"
        : session.user.memberships.length
          ? "/portal"
          : "/no-access",
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen lg:grid-cols-2">
        <section className="relative hidden overflow-hidden bg-slate-950 px-12 py-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-blue-600/25 blur-3xl" />
          <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative">
            <BrandMark
              href="/"
              subtitle="Client & administration"
              tone="dark"
            />
          </div>

          <div className="relative max-w-md">
            <h2 className="font-display text-4xl leading-tight font-semibold tracking-tight">
              Your business technology, in one place.
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              Sign in to manage your LoxaMail account, services and support
              requests.
            </p>

            <div className="mt-10 grid gap-3">
              {[
                "Domains and hosting",
                "Business email and Microsoft 365",
                "Managed services and support",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <p className="relative text-xs text-slate-500">
            Business technology services by ONLYZER.
          </p>
        </section>

        <section className="flex items-center justify-center px-6 py-12 sm:px-10">
          <div className="w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <BrandMark href="/" subtitle="Client & administration" />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/50">
              <p className="text-xs font-semibold tracking-[0.16em] text-blue-600 uppercase">
                Welcome back
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950">
                Sign in
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Access your LoxaMail account.
              </p>

              <div className="mt-8">
                <LoginForm />
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-slate-400">
              Need access? Contact your LoxaMail administrator.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
