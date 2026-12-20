// The Open Tech Foundation footer, shared across the org's sites — the same
// component (and badge) as the ES-Runtime site: the theme's `afwd-footer` shell and
// inner row, the org logo and licence on the left, the centered policies link, and
// the "Built with AFW" badge on the right. The centered policy link is positioned
// independently of the footer contents (see .site-footer-center in global.css).
import BuiltWithBadge from "./BuiltWithBadge.tsx";

const OTF_ORG = "https://opentechf.org";
const OTF_POLICIES = `${OTF_ORG}/policies`;

export default function SiteFooter(props: { license: string }) {
  return (
    <footer class="afwd-footer border-t border-zinc-800 bg-zinc-950 text-zinc-400">
      <div class="afwd-footer-inner site-footer-inner">
        <div class="site-footer-org">
          <a
            href={OTF_ORG}
            target="_blank"
            rel="noreferrer"
            class="site-footer-org-link text-zinc-400 hover:text-zinc-200"
          >
            <img
              src="/img/otf-logo.svg"
              alt=""
              width={24}
              height={24}
              class="site-footer-org-logo"
            />
            <span>© Open Tech Foundation</span>
          </a>
          <span class="site-footer-license">· {props.license}</span>
        </div>
        <div class="site-footer-center">
          <a
            href={OTF_POLICIES}
            target="_blank"
            rel="noopener noreferrer"
            class="site-footer-policy-link"
            aria-label="Open organization policies in a new tab"
          >
            Organization policies ↗
          </a>
        </div>
        <BuiltWithBadge />
      </div>
      <div class="site-footer-bottomline">No trackers, no analytics.</div>
    </footer>
  );
}
