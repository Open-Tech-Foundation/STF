import { Navbar } from "@opentf/afw-docs";
import config from "../afw.config.js";
import SiteFooter from "../components/SiteFooter.tsx";

// Site-wide SEO defaults, inherited by every route (least-specific in the metadata
// merge). `titleTemplate` brands child pages ("Syntax — STF"); the home and
// playground pages opt out with absolute titles. The share image is public/og.png
// (1200x630), generated from the landing palette — regenerate it by screenshotting
// an equivalent 1200x630 composition if the branding changes.
export const metadata = {
  titleTemplate: "%s — STF",
  description:
    "STF is a human-readable data format with explicit types: dates, decimals, big integers, and binary are part of the syntax, not string conventions.",
  openGraph: {
    siteName: "STF",
    type: "website",
    image: "/og.png",
  },
  twitter: {
    card: "summary_large_image",
  },
  links: [
    { rel: "icon", type: "image/svg+xml", href: "/img/otf-logo.svg" },
    { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  ],
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "STF",
    alternateName: "Structured Text Format",
    url: "https://stf.opentechf.org",
    description:
      "A human-readable data format whose dates, decimals, big integers, and binary values are explicit in the syntax rather than encoded in strings.",
    publisher: {
      "@type": "Organization",
      name: "Open Tech Foundation",
      url: "https://opentechf.org",
    },
  },
};

export default function Layout(props: { children: unknown }) {
  return (
    <div class="afwd-shell">
      <a href="#main" class="skip-link">
        Skip to content
      </a>
      <Navbar config={config.docs} />
      <div class="afwd-shell-body" id="main" tabindex={-1}>
        {props.children}
      </div>
      {/* The org-wide footer, not the theme's, so every OTF site ends the same way. */}
      <SiteFooter license="CC0 1.0" />
    </div>
  );
}
