import { Suspense } from "react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { OWNERSHIP_OPTIONS } from "@/lib/hospital-form";

const ownershipLabel = Object.fromEntries(OWNERSHIP_OPTIONS.map((o) => [o.value, o.label]));
const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium" });

// Reads the session and database at request time, so it streams in behind Suspense.
async function HospitalList() {
  await auth.protect();

  const hospitals = await prisma.hospital.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  if (hospitals.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-black/15 px-6 py-16 text-center dark:border-white/15">
        <p className="font-medium">No hospitals yet</p>
        <p className="text-sm text-zinc-500">Add the first hospital to start building the register.</p>
        <Link
          href="/dashboard/hospitals/new"
          className="mt-2 h-10 rounded-full bg-foreground px-5 text-sm leading-10 font-medium text-background"
        >
          Add hospital
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-black/10 bg-white dark:border-white/10 dark:bg-zinc-950">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-black/10 text-zinc-500 dark:border-white/10">
          <tr>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">District</th>
            <th className="px-4 py-3 font-medium">Location</th>
            <th className="px-4 py-3 font-medium">Ownership</th>
            <th className="px-4 py-3 font-medium">Responsibility</th>
            <th className="px-4 py-3 text-right font-medium">Beds</th>
            <th className="px-4 py-3 font-medium">Added</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-black/5 dark:divide-white/5">
          {hospitals.map((h) => (
            <tr key={h.id}>
              <td className="px-4 py-3 font-medium">{h.name}</td>
              <td className="px-4 py-3">
                {h.district}
                {h.province && <span className="block text-xs text-zinc-500">{h.province}</span>}
              </td>
              <td className="max-w-56 truncate px-4 py-3" title={h.location}>
                {h.location}
              </td>
              <td className="px-4 py-3">{ownershipLabel[h.ownership]}</td>
              <td className="px-4 py-3">
                {h.responsibility}
                {(h.phone || h.email) && (
                  <span className="block text-xs text-zinc-500">{[h.phone, h.email].filter(Boolean).join(" · ")}</span>
                )}
              </td>
              <td className="px-4 py-3 text-right tabular-nums">{h.bedCapacity ?? "—"}</td>
              <td className="px-4 py-3 whitespace-nowrap text-zinc-500">{dateFormat.format(h.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function HospitalsPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-6 md:p-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Hospitals</h1>
          <p className="mt-1 text-sm text-zinc-500">All registered hospitals, newest first.</p>
        </div>
        <Link
          href="/dashboard/hospitals/new"
          className="h-10 rounded-full bg-foreground px-5 text-sm leading-10 font-medium text-background"
        >
          + Add hospital
        </Link>
      </header>
      <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-black/6 dark:bg-white/8" />}>
        <HospitalList />
      </Suspense>
    </main>
  );
}
