"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import type { PageItem } from "@/lib/page-map";
import { Navbar } from "./navbar";
import { Sidebar } from "./sidebar";

export function DocsShell({
  pageMap,
  children,
}: {
  pageMap: PageItem[];
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="nextra-container main-container flex flex-col">
      <Navbar
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((value) => !value)}
      />

      <div className="flex flex-1 h-full">
        <Sidebar
          pageMap={pageMap}
          pathname={pathname}
          menuOpen={menuOpen}
          onNavigate={() => setMenuOpen(false)}
        />

        <article className="docs-container relative pt-16 pb-16 px-6 md:px-8 w-full max-w-full flex min-w-0">
          <main className="max-w-screen-md mx-auto pt-4 z-10 min-w-0">
            {children}
          </main>
          {/* Reserved gutter the old theme kept for a table of contents. */}
          <div className="w-64 hidden xl:block text-sm pl-4" />
        </article>
      </div>
    </div>
  );
}
