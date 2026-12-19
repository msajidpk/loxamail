"use client";

import { FormEvent, ReactNode, useState } from "react";
import { useRouter } from "next/navigation";
import { Link2, Plus, RotateCcw, Trash2, UserPlus } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";

type Account = {
  id: string;
  type: string;
  displayName: string;
  status: string;
  createdAt: string;
  _count: { memberships: number; contacts: number };
};

type UserRecord = {
  id: string;
  email: string;
  status: string;
  createdAt: string;
  _count: { memberships: number };
};

type Membership = {
  id: string;
  status: string;
  userId: string;
  customerAccountId: string;
  userEmail: string;
  accountName: string;
};

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10";
const labelClass = "mb-1.5 block text-xs font-medium text-slate-600";
const submitClass =
  "flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60";
const statuses = ["ACTIVE", "SUSPENDED", "INACTIVE"];

function ActionCard({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description: string;
  icon: typeof Plus;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-5 flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <Icon className="h-4 w-4" />
        </span>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            {description}
          </p>
        </div>
      </div>
      {children}
    </section>
  );
}

export default function ClientsClient({
  accounts,
  users,
  memberships,
}: {
  accounts: Account[];
  users: UserRecord[];
  memberships: Membership[];
}) {
  const router = useRouter();
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function run(
    key: string,
    url: string,
    method: "POST" | "DELETE",
    payload: object | undefined,
    message: string,
  ) {
    setBusy(key);
    setError("");
    setNotice("");

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: payload ? JSON.stringify(payload) : undefined,
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error ?? "Something went wrong.");
      }

      setNotice(message);
      router.refresh();
      return true;
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Something went wrong.",
      );
      return false;
    } finally {
      setBusy("");
    }
  }

  async function createAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const ok = await run(
      "account",
      "/api/admin/clients/accounts",
      "POST",
      {
        type: data.get("type"),
        displayName: data.get("displayName"),
        status: data.get("status"),
      },
      "Customer account created.",
    );

    if (ok) form.reset();
  }

  async function createUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const ok = await run(
      "user",
      "/api/admin/clients/users",
      "POST",
      {
        email: data.get("email"),
        password: data.get("password"),
        status: data.get("status"),
        customerAccountId: data.get("customerAccountId"),
      },
      "User created.",
    );

    if (ok) form.reset();
  }

  async function resetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const userId = String(data.get("userId"));

    const ok = await run(
      "password",
      `/api/admin/clients/users/${userId}/password`,
      "POST",
      { password: data.get("password") },
      "Password reset.",
    );

    if (ok) form.reset();
  }

  async function addMembership(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const ok = await run(
      "membership",
      "/api/admin/clients/memberships",
      "POST",
      {
        userId: data.get("userId"),
        customerAccountId: data.get("customerAccountId"),
        status: data.get("status"),
      },
      "User linked to account.",
    );

    if (ok) form.reset();
  }

  return (
    <div className="space-y-6">
      {error || notice ? (
        <div
          role="status"
          className={`rounded-lg border px-4 py-3 text-sm ${
            error
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {error || notice}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <ActionCard
          title="New account"
          description="Create a customer account that client users can belong to."
          icon={Plus}
        >
          <form onSubmit={createAccount} className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="account-name">
                Account name
              </label>
              <input
                id="account-name"
                name="displayName"
                required
                minLength={2}
                placeholder="e.g. Acme Ltd"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="account-type">
                Type
              </label>
              <select id="account-type" name="type" className={inputClass}>
                <option value="COMPANY">Company</option>
                <option value="INDIVIDUAL">Individual</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="account-status">
                Status
              </label>
              <select id="account-status" name="status" className={inputClass}>
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={busy === "account"}
              className={submitClass}
            >
              <Plus className="h-4 w-4" />
              {busy === "account" ? "Creating..." : "Create account"}
            </button>
          </form>
        </ActionCard>

        <ActionCard
          title="New client user"
          description="Create a login and optionally link it to an account immediately."
          icon={UserPlus}
        >
          <form onSubmit={createUser} className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="user-email">
                Email
              </label>
              <input
                id="user-email"
                name="email"
                type="email"
                required
                placeholder="client@company.com"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="user-password">
                Initial password
              </label>
              <input
                id="user-password"
                name="password"
                type="password"
                required
                minLength={8}
                placeholder="At least 8 characters"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="user-account">
                Customer account
              </label>
              <select
                id="user-account"
                name="customerAccountId"
                className={inputClass}
                defaultValue=""
              >
                <option value="">No account yet</option>
                {accounts.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.displayName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="user-status">
                Status
              </label>
              <select id="user-status" name="status" className={inputClass}>
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={busy === "user"}
              className={submitClass}
            >
              <UserPlus className="h-4 w-4" />
              {busy === "user" ? "Creating..." : "Create user"}
            </button>
          </form>
        </ActionCard>

        <ActionCard
          title="Link user"
          description="Give an existing user access to another customer account."
          icon={Link2}
        >
          <form onSubmit={addMembership} className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="link-user">
                User
              </label>
              <select
                id="link-user"
                name="userId"
                required
                className={inputClass}
                defaultValue=""
              >
                <option value="">Select a user</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.email}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="link-account">
                Customer account
              </label>
              <select
                id="link-account"
                name="customerAccountId"
                required
                className={inputClass}
                defaultValue=""
              >
                <option value="">Select an account</option>
                {accounts.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.displayName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="link-status">
                Status
              </label>
              <select id="link-status" name="status" className={inputClass}>
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={busy === "membership" || users.length === 0 || accounts.length === 0}
              className={submitClass}
            >
              <Link2 className="h-4 w-4" />
              {busy === "membership" ? "Linking..." : "Link user"}
            </button>
          </form>
        </ActionCard>

        <ActionCard
          title="Reset password"
          description="Set a new password for an existing client user."
          icon={RotateCcw}
        >
          <form onSubmit={resetPassword} className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="reset-user">
                User
              </label>
              <select
                id="reset-user"
                name="userId"
                required
                className={inputClass}
                defaultValue=""
              >
                <option value="">Select a user</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.email}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="reset-password">
                New password
              </label>
              <input
                id="reset-password"
                name="password"
                type="password"
                required
                minLength={8}
                placeholder="At least 8 characters"
                className={inputClass}
              />
            </div>
            <button
              type="submit"
              disabled={busy === "password" || users.length === 0}
              className={submitClass}
            >
              <RotateCcw className="h-4 w-4" />
              {busy === "password" ? "Resetting..." : "Reset password"}
            </button>
          </form>
        </ActionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-6 py-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Customer accounts
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {accounts.length} account{accounts.length === 1 ? "" : "s"}
            </p>
          </div>
          {accounts.length === 0 ? (
            <p className="px-6 py-10 text-center text-sm text-slate-500">
              No accounts yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {accounts.map((account) => (
                <div
                  key={account.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {account.displayName}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {account._count.memberships} user
                      {account._count.memberships === 1 ? "" : "s"} ·{" "}
                      {account._count.contacts} contact
                      {account._count.contacts === 1 ? "" : "s"} ·{" "}
                      {account.createdAt.slice(0, 10)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge value={account.type} />
                    <StatusBadge value={account.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-6 py-4">
            <h2 className="text-sm font-semibold text-slate-900">Users</h2>
            <p className="mt-1 text-xs text-slate-500">
              {users.length} login{users.length === 1 ? "" : "s"}
            </p>
          </div>
          {users.length === 0 ? (
            <p className="px-6 py-10 text-center text-sm text-slate-500">
              No users yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {user.email}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {user._count.memberships} account
                      {user._count.memberships === 1 ? "" : "s"} ·{" "}
                      {user.createdAt.slice(0, 10)}
                    </p>
                  </div>
                  <StatusBadge value={user.status} />
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-sm font-semibold text-slate-900">
            Account memberships
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Only active memberships grant portal access.
          </p>
        </div>
        {memberships.length === 0 ? (
          <p className="px-6 py-10 text-center text-sm text-slate-500">
            No users are linked to an account yet.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {memberships.map((membership) => (
              <div
                key={membership.id}
                className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
              >
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {membership.userEmail}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {membership.accountName}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge value={membership.status} />
                  <button
                    type="button"
                    disabled={busy === membership.id}
                    onClick={() =>
                      run(
                        membership.id,
                        `/api/admin/clients/memberships/${membership.id}`,
                        "DELETE",
                        undefined,
                        "Membership removed.",
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:opacity-60"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
