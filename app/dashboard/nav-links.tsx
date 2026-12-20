"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/hospitals", label: "Hospitals" },
  { href: "/dashboard/profile", label: "Profile" },
];

// Reads the URL to highlight the active link, so it renders inside Suspense.
export function NavLinks() {
  const pathname = usePathname();

  return links.map(({ href, label }) => {
    const active =
      href === "/dashboard" ? pathname === href : pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={`rounded-md px-3 py-2 text-sm transition-colors ${
          active
            ? "bg-black/6 font-medium dark:bg-white/8"
            : "text-zinc-600 hover:bg-black/4 dark:text-zinc-400 dark:hover:bg-white/5"
        }`}
      >
        {label}
      </Link>
    );
  });
}

// Same links without highlighting: the static fallback while the URL is read.
export function NavLinksFallback() {
  return links.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      className="rounded-md px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400"
    >
      {label}
    </Link>
  ));
}
