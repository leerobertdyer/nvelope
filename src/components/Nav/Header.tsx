import { useState } from "react";
import { Link } from "react-router-dom";
import NavMenu from "./NavMenu";

export default function Header({ links }: { links: { label: string; href: string }[] }) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-9990 flex items-center justify-between px-6 w-full py-4 h-[5rem] bg-my-white-base border-b-2 select-none">
        <Link
          to="/"
          className="text-2xl text-my-black-dark hover:opacity-80 transition-opacity"
        >
          Nvelopes
        </Link>
        <NavMenu showMenu={showMenu} setShowMenu={setShowMenu} links={links} />
      </div>
      <div className="h-[5rem] w-full"></div>
    </>
  );
}
