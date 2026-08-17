import Link from "next/link";
import type { PageItem } from "@/lib/page-map";
import { siteConfig } from "@/site.config";
import { ArrowRight } from "./icons";

const linkClass =
  "text-lg font-medium p-4 -m-4 no-underline text-gray-600 hover:text-blue-600 flex items-center";

export function NavLinks({
  prev,
  next,
}: {
  prev: PageItem | null;
  next: PageItem | null;
}) {
  return (
    <footer className="mt-24">
      <div className="flex flex-row items-center justify-between">
        <div>
          {siteConfig.prevLinks && prev && (
            <Link
              href={prev.route}
              title={prev.title}
              className={`${linkClass} mr-2`}
            >
              <ArrowRight className="transform inline flex-shrink-0 rotate-180 mr-1" />
              {prev.title}
            </Link>
          )}
        </div>
        <div>
          {siteConfig.nextLinks && next && (
            <Link
              href={next.route}
              title={next.title}
              className={`${linkClass} ml-2`}
            >
              {next.title}
              <ArrowRight className="transform inline flex-shrink-0 ml-1" />
            </Link>
          )}
        </div>
      </div>
      <hr />
    </footer>
  );
}
