# Nextra (old style)

A static docs site on **Next.js 16 / React 19 / TypeScript 7**, carrying the
original `nextra-theme-docs@1.x` design forward verbatim.

Nextra itself is no longer a dependency. The docs machinery it used to provide —
page map, sidebar, prev/next links, callouts — now lives in this repo, so the
2021 look is pinned and no longer moves when an upstream theme is redesigned.

![](/public/demo.png)

## Development

```bash
npm install
npm run dev
```

`npm run build` produces a fully static export; `npm start` serves it.

Requires Node 24 (see `.nvmrc`).

## Layout

| Path                  | Purpose                                                        |
| :-------------------- | :------------------------------------------------------------- |
| `content/`            | The docs themselves — `.mdx` files, routed by file path          |
| `content/**/meta.json`| Sidebar titles and ordering for a folder                        |
| `app/[[...slug]]/`    | Catch-all route that renders `content/` and prerenders each page |
| `app/globals.css`     | The original theme stylesheet, unmodified                        |
| `components/`         | Navbar, sidebar, prev/next links, callout, bleed                 |
| `lib/page-map.ts`     | Builds the page tree from `content/`                             |
| `site.config.tsx`     | Logo and feature flags (replaces the old `theme.config.js`)      |

### Adding a page

Drop an `.mdx` file into `content/`. It picks up a route, a sidebar entry, and
prev/next links automatically. To set its title or position, add a `meta.json`
next to it:

```json
{
  "code-highlighting": "Code Highlighting",
  "get-started": "Get Started"
}
```

Keys listed there are ordered first, in that order; anything omitted follows
alphabetically.

### Components in MDX

`Callout`, `Bleed`, and `Image` are available in any `.mdx` file without an
import — they are injected via `mdx-components.tsx`. Add more there.

## Notes

- `app/globals.css` is the compiled Tailwind 2 bundle shipped by the old theme.
  It is treated as a vendored asset — edit it only to change the design.
- Code blocks are not syntax highlighted, matching the previous build.
- The search box in the navbar is presentational, matching the previous build.

---

Design by [@shuding](https://github.com/shuding) and
[@pacocoursey](https://github.com/pacocoursey) at [Vercel](https://vercel.com).
Released under the MIT license.
