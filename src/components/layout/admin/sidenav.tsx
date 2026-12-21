"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AdminLinks, links, logoutLink } from "./links";

import { usePathname } from "next/navigation";
import { cn } from "cn";
import { Icon } from "@/components/common/icon";
import { useAuth } from "@/context/auth-context";
import { Menu, X } from "lucide-react";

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
        "group flex items-center justify-between gap-4 bg-secondary/10 px-4 py-2 rounded-none shadow-2xs",
        "hover:bg-primary/10 hover:text-primary hover:shadow-md hover:-translate-y-0.5 transition-all duration-300",
        isActive && "bg-white text-primary border-s-4 border-primary shadow-md",
        // isActive && "bg-primary text-white",
      )}
      onClick={onClick}
    >
      <div className="flex items-center gap-4">
        {renderedIcon()} {label}
      </div>
      {/* Expanding right indicator pill */}
      <span
        aria-hidden="true"
        className={cn(
          "relative z-10 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary-alt/25 transition-all duration-300 group-hover:w-4 group-hover:bg-primary",
          // isActive && "w-4 bg-white",
          isActive && "w-4 bg-primary",
        )}
      />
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
    <>
      <div
        className={cn(
          "fixed top-0 left-0 z-20 flex lg:hidden p-4 rounded-none border border-secondary-alt/10 shadow-2xs",
        )}
        onClick={toggleMobileNav}
      >
        <Menu
          size={24}
          className={cn(
            "text-secondary-alt hover:text-primary cursor-pointer transition-all duration-300",
          )}
        />
      </div>
      {/*  */}
      <div
        ref={navRef}
        className={cn(
          "fixed top-0 left-0 h-screen w-0 lg:w-1/6 lg:min-w-80 bg-white py-8 rounded-none overflow-y-auto",
          mobileNavOpen && "w-3/4 z-50 max-w-md",
        )}
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
      >
        <div
          className={cn(
            "h-full flex flex-col items-center justify-between gap-16",
          )}
        >
          <div className="w-3/4 flex items-center justify-between gap-8 px-0 rounded-none">
            <div className="flex items-center justify-start gap-4">
              <Image
                src="/images/logo-capdal-alt.png"
                alt="Logo"
                width={50}
                height={50}
              />
              <h3 className="text-xl font-bold text-secondary-alt">Admin</h3>
            </div>

            <X
              size={30}
              className="flex lg:hidden text-secondary-alt hover:text-primary cursor-pointer transition-all duration-300"
              onClick={toggleMobileNav}
            />
          </div>

          <div className="w-3/4 h-fit min-h-full flex flex-col justify-between gap-16">
            <nav className="flex flex-col gap-2">
              {links.map((link) => {
                return (
                  <AdminNavItem
                    key={link.path}
                    {...link}
                    onClick={toggleMobileNav}
                  />
                );
              })}
            </nav>
            <div className="w-full py-4">
              <AdminNavItem {...logoutLink} onClick={logout} />
            </div>
          </div>

          {/* <div className="w-3/4 py-4">
          <AdminNavItem {...logoutLink} onClick={logout} />
        </div> */}
        </div>
      </div>
    </>
  );
};

export default SideNav;
