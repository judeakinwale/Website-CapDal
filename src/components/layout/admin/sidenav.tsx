"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AdminLinks, links, logoutLink } from "./links";

import { usePathname } from "next/navigation";
import { cn } from "cn";
import { Icon } from "@/components/common/icon";
import { useAuth } from "@/context/auth-context";

export const isActivePath = (pathname: string, href: string): boolean => {
  if (!pathname || !href) return false;
  if (pathname === href) return true;
  if (href !== "/" && pathname.includes(href + "/")) return true;
  return false;
};

interface AdminNavItemProps extends AdminLinks {
  className?: string;
  onClick?: () => void;
}

const AdminNavItem: React.FC<AdminNavItemProps> = ({
  label,
  path,
  icon,
  className,
  onClick,
}) => {
  const pathname = usePathname();
  const isActive = isActivePath(pathname, path);

  const renderedIcon = () => {
    if (typeof icon === "string") {
      return <Icon name={icon} />;
    }
    return icon;
  };

  return (
    <Link
      key={path}
      href={path}
      className={cn(
        "flex items-center gap-4 bg-secondary/10 px-8 py-2 rounded-none hover:bg-primary/90 hover:text-white/90 transition-all duration-300",
        isActive && "bg-primary text-white",
      )}
      onClick={onClick}
    >
      {renderedIcon()} {label}
    </Link>
  );
};

const SideNav = () => {
  const { logout } = useAuth();
  const navRef = React.useRef<HTMLDivElement | null>(null);

  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);

  const handleOutsideClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement;
    if (navRef.current && !navRef.current.contains(target)) {
      setMobileNavOpen(false);
    }
    document.removeEventListener("click", handleOutsideClick);
  };

  const toggleMobileNav = () => {
    mobileNavOpen
      ? document.removeEventListener("click", handleOutsideClick)
      : document.addEventListener("click", handleOutsideClick);
    setMobileNavOpen(!mobileNavOpen);
  };

  return (
    <div
      ref={navRef}
      className={cn(
        "fixed top-0 left-0 h-screen w-1/6 min-w-80 bg-white py-8 rounded-none overflow-y-auto",
        mobileNavOpen && "max-w-full w-full",
      )}
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
    >
      <div className="h-full flex flex-col items-center justify-between gap-12">
        <div className="w-3/4 flex items-center justify-center bg-primary p-4 px-8 rounded-none">
          <Image
            src="/images/logo-capdal.png"
            alt="Logo"
            width={200}
            height={50}
          />
        </div>

        <div className="w-3/4 h-full">
          <nav className="flex flex-col gap-2">
            {links.map((link) => {
              return <AdminNavItem key={link.path} {...link} />;
            })}
          </nav>
        </div>

        <div className="w-3/4">
          <AdminNavItem {...logoutLink} onClick={logout} />
        </div>
      </div>
    </div>
  );
};

export default SideNav;
