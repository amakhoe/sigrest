import { Suspense } from "react";
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 p-6 dark:bg-black">
      {/* <SignUp /> reads the URL (usePathname) for its catch-all route,
          so it must render inside Suspense with cacheComponents enabled. */}
      <Suspense fallback={<p className="text-sm text-zinc-500">Loading…</p>}>
        <SignUp />
      </Suspense>
    </main>
  );
}
