"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { DEFAULT_AUTHENTICATED_ROUTE } from "@/constants/routes";
import { useAuth } from "@/context/auth-context";

interface AdminAuthGuardProps {
  children: React.ReactNode;
}

const AdminAuthGuard: React.FC<AdminAuthGuardProps> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) router.replace(DEFAULT_AUTHENTICATED_ROUTE);
  }, [isAuthenticated]);

  return <>{children}</>;
};

export default AdminAuthGuard;
