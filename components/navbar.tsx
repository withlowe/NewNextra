"use client";

import Link from "next/link";
import { siteConfig } from "@/site.config";
import { MenuIcon } from "./icons";
import { Search } from "./search";
import { ThemeSwitch } from "./theme-switch";

export function Navbar({
  menuOpen,
  onToggleMenu,
}: {
  menuOpen: boolean;
  onToggleMenu: () => void;
}) {
  return (
    <nav className="flex items-center bg-white z-20 fixed top-0 left-0 right-0 h-16 border-b border-gray-200 px-6 dark:bg-dark dark:border-gray-900 bg-opacity-[.97] dark:bg-opacity-100">
      <div className="w-full flex items-center mr-2">
        <Link
          href="/"
          className="no-underline text-current inline-flex items-center hover:opacity-75"
        >
          {siteConfig.logo}
        </Link>
      </div>

      <div className="flex-1">
        {siteConfig.search && (
          <div className="hidden md:inline-block mr-2">
            <Search />
          </div>
        )}
      </div>

      <ThemeSwitch />

      <button
        className="block md:hidden p-2"
        onClick={onToggleMenu}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        <MenuIcon />
      </button>

      <div className="-mr-2" />
    </nav>
  );
}
