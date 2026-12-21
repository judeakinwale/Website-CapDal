import React from "react";
import AdminLayout from "@/components/layout/admin/layout";
import { connection } from "next/server";

const Layout: React.FC<{ children: React.ReactNode }> = async ({
  children,
}) => {
  await connection();
  return <AdminLayout>{children}</AdminLayout>;
};

export default Layout;
