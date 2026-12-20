import { Suspense } from "react";
import Link from "next/link";
import { Show, SignInButton, SignUpButton } from "@clerk/nextjs";

function AuthActions() {
  return (
    <>
      <Show when="signed-out">
        <p className="text-zinc-600 dark:text-zinc-400">Sign in to continue.</p>
        <div className="flex gap-3">
          <SignInButton>
            <button className="h-10 rounded-full bg-foreground px-5 text-background">
              Sign in
            </button>
          </SignInButton>
          <SignUpButton>
            <button className="h-10 rounded-full border border-black/10 px-5 dark:border-white/15">
              Create account
            </button>
          </SignUpButton>
        </div>
      </Show>
      <Show when="signed-in">
        <Link
          href="/dashboard"
          className="flex h-10 items-center rounded-full bg-foreground px-5 text-background"
        >
          Go to dashboard
        </Link>
      </Show>
    </>
  );
}

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-zinc-50 p-8 text-center dark:bg-black">
      <h1 className="text-3xl font-semibold tracking-tight">Welcome</h1>
      {/* Show reads the session at request time, so it streams in */}
      <Suspense fallback={<div className="h-10" />}>
        <AuthActions />
      </Suspense>
    </main>
  );
}
