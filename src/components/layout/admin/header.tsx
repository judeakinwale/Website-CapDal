"use client";
import { usePathname } from "next/navigation";
import { links } from "./links";
import { isActivePath } from "./sidenav";

const Header = () => {
  const pathname = usePathname();
  const relatedPage = links.find((link) => isActivePath(pathname, link.path));
  return (
    <div className="w-full min-h-10 flex items-center justify-between bg-white py-4 px-8 border-b border-s border-secondary-alt/10  ">
      <h3 className="text-lg font-semibold text-secondary-alt">
        {relatedPage?.label}
      </h3>
    </div>
  );
};

export default Header;
