import type { ReactNode } from "react";

/** Replaces the old theme.config.js — same knobs, same values. */
export const siteConfig: {
  titleSuffix: string;
  defaultTitle: string;
  search: boolean;
  prevLinks: boolean;
  nextLinks: boolean;
  footer: boolean;
  logo: ReactNode;
} = {
  titleSuffix: " – Nextra",
  defaultTitle: "Untitled",
  search: true,
  prevLinks: true,
  nextLinks: true,
  footer: false,
  logo: (
    <>
      <span className="mr-2 font-extrabold md:inline">Nextra</span>
      <span className="text-gray-600 font-normal hidden md:inline">
        The Next Site Builder (v1.0)
      </span>
    </>
  ),
};
