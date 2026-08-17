import fs from "node:fs";
import path from "node:path";

export type PageItem = {
  name: string;
  route: string;
  title: string;
  children?: PageItem[];
};

export const CONTENT_DIR = path.join(process.cwd(), "content");

const titleFromName = (name: string) =>
  name.charAt(0).toUpperCase() + name.slice(1);

function readMeta(dir: string): Record<string, string> {
  try {
    return JSON.parse(fs.readFileSync(path.join(dir, "meta.json"), "utf8"));
  } catch {
    return {};
  }
}

function buildTree(dir: string, basePath: string): PageItem[] {
  const meta = readMeta(dir);
  const found = new Map<string, PageItem>();

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const children = buildTree(
        path.join(dir, entry.name),
        `${basePath}/${entry.name}`,
      );
      if (children.length === 0) continue;
      found.set(entry.name, {
        name: entry.name,
        route: `${basePath}/${entry.name}`,
        title: meta[entry.name] ?? titleFromName(entry.name),
        children,
      });
    } else if (/\.mdx?$/.test(entry.name)) {
      const name = entry.name.replace(/\.mdx?$/, "");
      found.set(name, {
        name,
        route: name === "index" ? basePath || "/" : `${basePath}/${name}`,
        title: meta[name] ?? titleFromName(name),
      });
    }
  }

  // meta.json decides both titles and order; anything it omits follows alphabetically.
  const ordered = Object.keys(meta).filter((key) => found.has(key));
  const rest = [...found.keys()]
    .filter((key) => !ordered.includes(key))
    .sort();

  return [...ordered, ...rest].map((key) => found.get(key)!);
}

export function getPageMap(): PageItem[] {
  return buildTree(CONTENT_DIR, "");
}

/** Depth-first list of linkable pages — the order the prev/next links follow. */
export function flattenPages(items: PageItem[]): PageItem[] {
  return items.flatMap((item) =>
    item.children ? flattenPages(item.children) : [item],
  );
}

export function getAllRoutes(): string[][] {
  return flattenPages(getPageMap()).map((page) =>
    page.route === "/" ? [] : page.route.slice(1).split("/"),
  );
}

export function findPageFile(slug: string[]): string | null {
  // Guard against traversal even though slugs come from generateStaticParams.
  if (slug.some((part) => part === ".." || part.includes(path.sep))) return null;

  const base = path.join(CONTENT_DIR, ...slug);
  if (!base.startsWith(CONTENT_DIR)) return null;

  const candidates = [
    `${base}.mdx`,
    `${base}.md`,
    path.join(base, "index.mdx"),
    path.join(base, "index.md"),
  ];

  return candidates.find((file) => fs.existsSync(file)) ?? null;
}

export function getNeighbours(route: string): {
  prev: PageItem | null;
  next: PageItem | null;
} {
  const pages = flattenPages(getPageMap());
  const index = pages.findIndex((page) => page.route === route);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: pages[index - 1] ?? null,
    next: pages[index + 1] ?? null,
  };
}
