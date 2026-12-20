import { Suspense } from "react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { HospitalForm } from "./hospital-form";

// Only signed-in users get the form; checked at request time.
async function ProtectedForm() {
  await auth.protect();
  return <HospitalForm />;
}

export default function NewHospitalPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 p-6 md:p-10">
      <header>
        <Link href="/dashboard/hospitals" className="text-sm text-zinc-500 hover:text-foreground">
          ← Hospitals
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Add hospital</h1>
        <p className="mt-1 text-sm text-zinc-500">Fields marked optional can be filled in later.</p>
      </header>
      <section className="rounded-xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
        <Suspense fallback={<p className="text-sm text-zinc-500">Loading form…</p>}>
          <ProtectedForm />
        </Suspense>
      </section>
    </main>
  );
}
