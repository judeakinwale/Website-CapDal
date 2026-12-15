import ScrollToTop from "../scroll-to-top";
import Header from "./header";
import Sidebar from "./sidebar";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-dvh w-screen bg-secondary">
      <Sidebar />
      <div className="">
        <Header />
        {children}
      </div>
      <ScrollToTop />
    </div>
  );
};

export default AdminLayout;
