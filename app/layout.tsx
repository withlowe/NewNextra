import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import { DocsShell } from "@/components/docs-shell";
import { getPageMap } from "@/lib/page-map";
import { siteConfig } from "@/site.config";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.defaultTitle}${siteConfig.titleSuffix}`,
    template: `%s${siteConfig.titleSuffix}`,
  },
  description: "Nextra: the next docs builder",
  openGraph: {
    title: "Nextra: the next docs builder",
    description: "Nextra: the next docs builder",
  },
  twitter: {
    card: "summary_large_image",
    site: "@shuding_",
  },
  appleWebApp: {
    title: "Nextra",
  },
  other: {
    "msapplication-TileColor": "#ffffff",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pageMap = getPageMap();

  // No Inter stylesheet here on purpose: the old theme linked one from rsms.me,
  // but its own stylesheet loaded afterwards and reset `html { font-family }`,
  // so Inter never actually rendered. Dropping the dead link keeps the typeface
  // identical and removes a third-party request.
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          storageKey="theme"
        >
          <DocsShell pageMap={pageMap}>{children}</DocsShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
