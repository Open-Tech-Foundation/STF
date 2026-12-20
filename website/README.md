# STF website

The marketing site, documentation, and playground, built with
[AFW](https://afw.opentechf.org) — the Open Tech Foundation's own framework —
through the esdev toolchain (`@opentf/esdev-plugin-afw`).

```sh
pnpm install
pnpm run dev      # dev server (esdev start, port 3001)
pnpm run build    # static site into dist/ (esdev build, prerendered)
```

## Deploying (Cloudflare)

| Setting | Value | Where |
| :--- | :--- | :--- |
| Build command | `pnpm install --frozen-lockfile && pnpm run build` | Dashboard |
| Root directory | `website` | Dashboard |
| Assets directory | `./dist` | [`wrangler.jsonc`](wrangler.jsonc) |

## Layout

| Path | What it is |
| :--- | :--- |
| `app/page.tsx` | Landing page. |
| `app/docs/` | Documentation, as MDX. `_meta.js` sets the sidebar order. |
| `app/playground/` | Playground: CodeMirror plus the JavaScript reference implementation. |
| `app/spec/` | The generated specification page (`page.mdx`, `contents.ts`) — see `scripts/gen-spec.ts`. |
| `app/_config.js` | Every route prerenders to static HTML (`render: "static"`). |
| `lib/convert.ts` | The playground's conversions, testable without a browser. |
| `lib/codemirror-stf.ts` | CodeMirror's STF language, colours, theme, and parser-backed linter. |
| `afw.config.js` | Site origin, navbar, footer, and the repository the "Edit this page" links point at. |
| `entry.js` / `esdev.json` / `ssg.js` | The AFW client entry and the esdev build/prerender wiring. |
| `app/global.css` | Landing-page styles. The docs shell comes from `@opentf/afw-docs/theme`. |

## Still to do

- **Syntax highlighting detail.** Docs fences, the landing panels, and the playground's STF
  output all highlight through `@opentf/syntax-highlighter`'s built-in `stf` language. Its
  generic definition tokenizes keys as `variable` and does not scope constructor payloads, so
  panels colour by semantic type (`--sh-*`) rather than STF-specific token kinds; enriching
  the upstream definition is open.
- **Docs are written from `doc/*.md`, not generated from them.** The normative documents remain
  the source of truth, so a change to the specification needs a matching edit here. Whether to
  generate instead is still open. (`app/spec/` *is* generated — run `tsr spec` after editing
  `doc/`.)
- **The playground converts to JSON, JSON5, JSONC, YAML, TOML, and NDJSON, plus tagged kinds,
  canonical form, and formatted STF.** MessagePack and CBOR are not wired up yet, and neither
  is a share link.
- **The playground depends on `../ref-impl/js` through a `file:` dependency.** When that package
  is published, only `website/package.json` changes.
- **`site.url`** in `afw.config.js` is provisional (`stf.opentechf.org`), and no workflow
  deploys the site yet.
