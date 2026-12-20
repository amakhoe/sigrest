import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import Link from "next/link";
import { ClerkProvider, Show, UserButton } from "@clerk/nextjs";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sigrest",
  description: "Sign in with Clerk, data in Supabase via Prisma",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <header className="flex h-14 items-center justify-between border-b border-black/10 px-6 dark:border-white/10">
            <Link href="/" className="font-semibold">
              Sigrest
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              {/* Show reads the session at request time, so it streams in */}
              <Suspense fallback={null}>
                <Show when="signed-out">
                  <Link href="/sign-in">Sign in</Link>
                </Show>
                <Show when="signed-in">
                  <Link href="/dashboard">Dashboard</Link>
                  <UserButton />
                </Show>
              </Suspense>
            </nav>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
