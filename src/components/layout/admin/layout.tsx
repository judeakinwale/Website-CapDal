"use client";
import ScrollToTop from "../scroll-to-top";
import Header from "./header";
import Sidenav from "./sidenav";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-dvh w-screen flex bg-secondary">
      <Sidenav />
      <div className="w-full md:w-5/6 md:max-w-[calc(100%-20rem)] h-screen flex flex-col ml-auto rounded-none">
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
