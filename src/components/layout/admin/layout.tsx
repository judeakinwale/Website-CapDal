"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { DEFAULT_UNAUTHENTICATED_ROUTE } from "@/constants/routes";
import { useAuth } from "@/context/auth-context";
import ScrollToTop from "../scroll-to-top";
import Header from "./header";
import Sidenav from "./sidenav";
import { LoaderCircle } from "lucide-react";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const { isAuthenticated, isCheckingAuth } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated && !isCheckingAuth)
      router.replace(DEFAULT_UNAUTHENTICATED_ROUTE);
  }, [isAuthenticated, isCheckingAuth]);

  if (!isAuthenticated)
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <LoaderCircle className="animate-spin" />
      </div>
    );

  return (
    <div className="min-h-dvh w-screen flex bg-secondary">
      <Sidenav />
      <div className="w-full lg:w-5/6 lg:max-w-[calc(100%-20rem)] h-screen flex flex-col ml-auto rounded-none">
        <Header />
        <div
          className="w-full h-full bg-white/40 p-4 rounded-none overflow-y-auto"
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
      <ScrollToTop />
    </div>
  );
};

export default AdminLayout;
