import React from "react";
import AdminAuthGuard from "@/components/layout/admin/auth-guard";

const Layout: React.FC<{ children: React.ReactNode }> = async ({
  children,
}) => {
  return <AdminAuthGuard>{children}</AdminAuthGuard>;
};

export default Layout;
