import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * React Router doesn't reset scroll position on navigation the way a normal
 * multi-page site does, so without this, clicking from the bottom of Home
 * into a Guide page (or back) leaves the new page scrolled to wherever the
 * old one was. Renders nothing; just scrolls to top whenever the path
 * changes. Mount once, inside the Router.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
