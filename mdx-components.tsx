import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import Bleed from "@/components/bleed";
import Callout from "@/components/callout";

/**
 * The old theme styled bare HTML elements via `article ...` selectors in
 * globals.css, so only the extra components need mapping here.
 */
export const mdxComponents: MDXComponents = {
  Callout,
  Bleed,
  Image,
};
