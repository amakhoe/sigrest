import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { getDashboardData } from "@/lib/user";

const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium" });
const dateTimeFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeStyle: "short",
});

function StatCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-zinc-950">
      <p className="text-sm text-zinc-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
      {hint && <p className="mt-1 text-xs text-zinc-500">{hint}</p>}
    </div>
  );
}

// Reads the session and the database at request time, so the page streams it
// in behind Suspense (required with cacheComponents).
async function Overview() {
  // Signed-out visitors are sent to /sign-in before any database work.
  await auth.protect();

  const data = await getDashboardData();
  if (!data) redirect("/sign-in");
  const { user, stats } = data;

  const name = [user.firstName, user.lastName].filter(Boolean).join(" ");

  return (
    <>
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome back{user.firstName ? `, ${user.firstName}` : ""}
        </h1>
        <p className="mt-1 text-sm text-zinc-500">Here’s an overview of your account.</p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Member since" value={dateFormat.format(user.createdAt)} />
        <StatCard
          label="Last sign-in"
          value={user.lastLoginAt ? dateFormat.format(user.lastLoginAt) : "—"}
          hint={user.lastLoginAt ? dateTimeFormat.format(user.lastLoginAt) : undefined}
        />
        <StatCard
          label="Email"
          value={user.emailVerified ? "Verified" : "Unverified"}
          hint={user.email}
        />
        <StatCard
          label="Total members"
          value={stats.totalMembers.toLocaleString("en")}
          hint={`${stats.newThisWeek} joined in the last 7 days`}
        />
      </section>

      <section className="rounded-xl border border-black/10 bg-white dark:border-white/10 dark:bg-zinc-950">
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-4 dark:border-white/10">
          <h2 className="font-medium">Account details</h2>
          <Link href="/dashboard/profile" className="text-sm text-zinc-500 hover:text-foreground">
            Edit profile →
          </Link>
        </div>
        <dl className="grid gap-x-6 gap-y-3 p-5 text-sm sm:grid-cols-[max-content_1fr]">
          <dt className="text-zinc-500">Name</dt>
          <dd>{name || "—"}</dd>
          <dt className="text-zinc-500">Email</dt>
          <dd>{user.email}</dd>
          <dt className="text-zinc-500">Account id</dt>
          <dd className="font-mono text-xs">{user.id}</dd>
          <dt className="text-zinc-500">Last updated</dt>
          <dd>{dateTimeFormat.format(user.updatedAt)}</dd>
        </dl>
      </section>
    </>
  );
}

function OverviewSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-8" aria-label="Loading dashboard">
      <div className="h-8 w-64 rounded bg-black/6 dark:bg-white/8" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-28 rounded-xl bg-black/6 dark:bg-white/8" />
        ))}
      </div>
      <div className="h-56 rounded-xl bg-black/6 dark:bg-white/8" />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 p-6 md:p-10">
      <Suspense fallback={<OverviewSkeleton />}>
        <Overview />
      </Suspense>
    </main>
  );
}
