// Syntax highlighting for the code panels on this site, via the
// `@opentf/syntax-highlighter` package and its built-in `stf` language.
//
// This used to be a hand-written tokenizer (`tokenize`/`TokenKind`, with the panel
// colours keyed by our own token names). The package now ships STF — constructors as
// `keyword`, `@directives` as `decorator`, `T`/`F`/`N` as `boolean`/`null`, keys as
// `variable` — so the panels render its semantic `sh-*` spans instead, coloured by
// `--sh-*` variables scoped to the panel in global.css (the afw-docs theme supplies
// the `.sh-*` selectors and the default values elsewhere).
//
// Presentation only, as before: this never decides whether a document is valid —
// that is the parser's job, and the playground uses the real one.
import { createHighlighter, renderHTML } from "@opentf/syntax-highlighter";

// `createHighlighter` is async because languages load lazily; STF is a small
// definition, so resolve it once at module load and highlight synchronously after.
const highlighter = await createHighlighter({ language: "stf" });

export function highlightToHtml(source: string): string {
  return renderHTML(source, highlighter.highlight(source));
}
