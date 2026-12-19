import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Header from "./Nav/Header";
import Footer from "./Footer";
import { AppStoreBanner } from "./IosAppStoreBanner";
import { GUIDES } from "../data/guides";

interface GuideLayoutProps {
  title: string;
  /** Current guide's slug (no leading slash), used to exclude it from "Related guides" and to build breadcrumbs. */
  slug: string;
  children: ReactNode;
}

/**
 * Shared shell for guide/article pages (`src/Pages/guides/*`). Keeps
 * breadcrumbs, body typography, the related-guide link, and the closing
 * download CTA consistent across guides without repeating them in every
 * article file — add a new guide by writing its content and wrapping it in
 * this layout, same as the existing guides do.
 */
export default function GuideLayout({ title, slug, children }: GuideLayoutProps) {
  const relatedGuides = GUIDES.filter((guide) => guide.slug !== slug);

  return (
    <div className="min-h-screen flex flex-col bg-my-blue-dark text-my-white-dark">
      <Header />
      <div className="flex-1 px-4 pt-10 pb-16">
        <div className="max-w-2xl mx-auto">
          <nav aria-label="Breadcrumb" className="text-xs text-my-white-light/70 mb-6">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-1.5" aria-hidden="true">
              /
            </span>
            <Link to="/guides" className="hover:underline">
              Guides
            </Link>
            <span className="mx-1.5" aria-hidden="true">
              /
            </span>
            <span className="text-my-white-light">{title}</span>
          </nav>

          <article>
            <h1 className="font-display text-2xl sm:text-3xl text-my-white-dark mb-6">
              {title}
            </h1>
            <div className="flex flex-col gap-4 text-sm sm:text-base text-my-white-light leading-relaxed [&_h2]:font-display [&_h2]:text-xl [&_h2]:text-my-white-dark [&_h2]:mt-4 [&_strong]:text-my-white-dark">
              {children}
            </div>
          </article>

          <div className="mt-10 bg-my-black-base/40 rounded-md p-6 flex flex-col items-center gap-4 text-center">
            <p className="text-sm text-my-white-light">
              Ready to put this into practice? Nvelopes is free on the App Store.
            </p>
            <AppStoreBanner message="Download on the App Store" />
          </div>

          {relatedGuides.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-lg text-my-white-dark mb-3">Related guide</h2>
              <div className="flex flex-col gap-3">
                {relatedGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    to={`/${guide.slug}`}
                    className="bg-my-black-base/40 rounded-md p-4 hover:bg-my-black-base/60 transition-colors"
                  >
                    <h3 className="text-my-white-dark mb-1">{guide.title}</h3>
                    <p className="text-sm text-my-white-light">{guide.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
