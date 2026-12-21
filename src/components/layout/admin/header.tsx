"use client";
import { usePathname } from "next/navigation";
import { links } from "./links";
import { isActivePath } from "./sidenav";
import { useAuth } from "@/context/auth-context";

interface HeaderProps {
  title?: string;
  description?: string;
}

const Header = ({ title, description }: HeaderProps) => {
  const pathname = usePathname();
  const relatedPage = links.find((link) => isActivePath(pathname, link.path));

  const { user } = useAuth();

  return (
    <div className="w-full min-h-10 flex items-center justify-between bg-white py-4 px-8 border-b border-s border-secondary-alt/10  ">
      <h3 className="px-8 lg:px-0 text-lg font-semibold text-secondary-alt">
        {title || relatedPage?.label || "..."}
      </h3>
      <div className="flex items-center gap-4 text-secondary-alt/75 text-sm">
        <h5>Welcome Back, {user?.name || "Admin"}</h5>
        {!!user?.roles?.length && (
          <h6 className="flex items-center gap-2 px-4 text-secondary-alt border-s-2 border-secondary-alt/50">
            {user?.roles}
          </h6>
        )}
      </div>
    </div>
  );
};

export default Header;
