import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IoClose, IoMenu } from "react-icons/io5";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Guides", href: "/guides" },
  { label: "Help", href: "/support" },
  { label: "Feedback", href: "/feedback" },
  { label: "Privacy", href: "/privacy" },
];

/** Guide article routes that should also highlight the "Guides" nav item. */
const GUIDE_ARTICLE_PATHS = ["/how-envelope-budgeting-works", "/debt-snowball-explained"];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href ||
        (href === "/support" && pathname === "/help") ||
        (href === "/guides" && GUIDE_ARTICLE_PATHS.includes(pathname));

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-16 bg-my-black-dark/80 backdrop-blur-md border-b border-my-white-light/15 select-none">
        <div className="max-w-4xl mx-auto h-full px-5 flex items-center justify-between">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 text-xl text-my-white-dark hover:opacity-85 transition-opacity"
          >
            <img
              src="/images/nvelopesIconV2.png"
              alt="Nvelopes"
              className="w-8 h-8 rounded-lg"
            />
            <span className="font-display">Nvelopes</span>
          </Link>

          <nav aria-label="Main navigation" className="hidden sm:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-3.5 py-1.5 rounded-md text-sm transition-colors ${
                    active
                      ? "bg-my-white-dark/15 text-my-white-dark"
                      : "text-my-white-light/80 hover:text-my-white-light hover:bg-my-white-light/10"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="sm:hidden p-2 rounded-md text-my-white-light hover:bg-my-white-light/10 transition-colors cursor-pointer"
          >
            {menuOpen ? <IoClose size={26} /> : <IoMenu size={26} />}
          </button>
        </div>

        {menuOpen && (
          <>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="sm:hidden fixed inset-0 top-16 bg-black/40"
            />
            <nav
              aria-label="Mobile navigation"
              className="sm:hidden relative bg-my-black-dark/95 backdrop-blur-md border-b border-my-white-light/15 px-5 py-3 flex flex-col gap-1"
            >
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-md text-base transition-colors ${
                      active
                        ? "bg-my-white-dark/15 text-my-white-dark"
                        : "text-my-white-light/85 hover:text-my-white-light hover:bg-my-white-light/10"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </>
        )}
      </header>
      <div className="h-16 w-full" />
    </>
  );
}
