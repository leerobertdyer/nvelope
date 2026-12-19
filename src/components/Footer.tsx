import { Link } from "react-router-dom";
import { SUPPORT_EMAIL } from "../config/site";

/**
 * Shared site footer. Used on every page so the Privacy Policy, Guides, and
 * contact links are always one click away — previously each page
 * (Privacy/Support/Feedback) hand-rolled its own slightly different footer.
 * Add a link here once rather than copy-pasting into each page.
 */
export default function Footer() {
  return (
    <footer className="mt-12 py-8 text-center text-sm text-my-white-light">
      <nav
        aria-label="Footer"
        className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2"
      >
        <Link to="/guides" className="text-my-green-base hover:underline px-1">
          Guides
        </Link>
        <span aria-hidden="true">·</span>
        <Link to="/support" className="text-my-green-base hover:underline px-1">
          Help &amp; FAQ
        </Link>
        <span aria-hidden="true">·</span>
        <Link to="/feedback" className="text-my-green-base hover:underline px-1">
          Feedback
        </Link>
        <span aria-hidden="true">·</span>
        <Link to="/privacy" className="text-my-green-base hover:underline px-1">
          Privacy
        </Link>
        <span aria-hidden="true">·</span>
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="text-my-green-base hover:underline px-1"
        >
          {SUPPORT_EMAIL}
        </a>
      </nav>
    </footer>
  );
}
