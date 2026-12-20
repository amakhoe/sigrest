import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { UserProfile } from "@clerk/nextjs";

// Sends signed-out visitors to /sign-in; reads the session at request time.
async function ProtectedProfile() {
  await auth.protect();
  // <UserProfile /> reads the URL for its sub-pages (security, etc.).
  return <UserProfile path="/dashboard/profile" />;
}

export default function ProfilePage() {
  return (
    <main className="flex justify-center p-6 md:p-10">
      <Suspense fallback={<p className="text-sm text-zinc-500">Loading profile…</p>}>
        <ProtectedProfile />
      </Suspense>
    </main>
  );
}
