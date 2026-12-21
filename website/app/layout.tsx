import { Navbar } from "@opentf/afw-docs";
import config from "../afw.config.js";
import SiteFooter from "../components/SiteFooter.tsx";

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
