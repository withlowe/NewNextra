"use client";

import Link from "next/link";
import { useState } from "react";
import type { PageItem } from "@/lib/page-map";
import { Search } from "./search";
import { siteConfig } from "@/site.config";

function Folder({
  item,
  pathname,
  onNavigate,
}: {
  item: PageItem;
  pathname: string;
  onNavigate: () => void;
}) {
  // The previous theme expanded every folder and always tagged it `active`.
  const [open, setOpen] = useState(true);

  return (
    <li className="active">
      <button onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        {item.title}
      </button>
      <div style={{ display: open ? "initial" : "none" }}>
        <Tree
          items={item.children ?? []}
          pathname={pathname}
          onNavigate={onNavigate}
        />
      </div>
    </li>
  );
}

function Tree({
  items,
  pathname,
  onNavigate,
}: {
  items: PageItem[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <ul>
      {items.map((item) =>
        item.children ? (
          <Folder
            key={item.route}
            item={item}
            pathname={pathname}
            onNavigate={onNavigate}
          />
        ) : (
          <li key={item.route} className={item.route === pathname ? "active" : ""}>
            <Link href={item.route} onClick={onNavigate}>
              {item.title}
            </Link>
          </li>
        ),
      )}
    </ul>
  );
}

export function Sidebar({
  pageMap,
  pathname,
  menuOpen,
  onNavigate,
}: {
  pageMap: PageItem[];
  pathname: string;
  menuOpen: boolean;
  onNavigate: () => void;
}) {
  return (
    <aside
      className={`fixed h-screen bg-white dark:bg-dark flex-shrink-0 w-full md:w-64 md:sticky z-20 ${
        menuOpen ? "" : "hidden md:block"
      }`}
      style={{ top: "4rem", height: "calc(100vh - 4rem)" }}
    >
      <div className="sidebar border-gray-200 dark:border-gray-900 w-full p-4 pb-40 md:pb-16 h-full overflow-y-auto">
        {siteConfig.search && (
          <div className="mb-4 block md:hidden">
            <Search />
          </div>
        )}
        <div className="hidden md:block">
          <Tree items={pageMap} pathname={pathname} onNavigate={onNavigate} />
        </div>
        <div className="md:hidden">
          <Tree items={pageMap} pathname={pathname} onNavigate={onNavigate} />
        </div>
      </div>
    </aside>
  );
}
