import { Suspense } from "react";
import { NavLinks, NavLinksFallback } from "./nav-links";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="flex flex-1 flex-col md:flex-row">
      <aside className="border-b border-black/10 p-4 md:w-56 md:border-r md:border-b-0 dark:border-white/10">
        <nav className="flex gap-1 md:flex-col">
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
        </nav>
      </aside>
      <div className="flex-1 bg-zinc-50 dark:bg-black">{children}</div>
    </div>
  );
}
