import fs from "node:fs/promises";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { NavLinks } from "@/components/nav-links";
import { getAllRoutes, findPageFile, getNeighbours } from "@/lib/page-map";
import { mdxComponents } from "@/mdx-components";
import { siteConfig } from "@/site.config";

type PageProps = { params: Promise<{ slug?: string[] }> };

export function generateStaticParams() {
  return getAllRoutes().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug = [] } = await params;
  const file = findPageFile(slug);
  if (!file) return {};

  const source = await fs.readFile(file, "utf8");
  const heading = source.match(/^#\s+(.+)$/m)?.[1];

  return { title: heading ?? siteConfig.defaultTitle };
}

export default async function Page({ params }: PageProps) {
  const { slug = [] } = await params;
  const file = findPageFile(slug);
  if (!file) notFound();

  const source = await fs.readFile(file, "utf8");
  const route = slug.length === 0 ? "/" : `/${slug.join("/")}`;
  const { prev, next } = getNeighbours(route);

  return (
    <>
      <MDXRemote
        source={source}
        components={mdxComponents}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
      />
      <NavLinks prev={prev} next={next} />
    </>
  );
}
