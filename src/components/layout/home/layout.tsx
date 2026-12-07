import ScrollToTop from "../scroll-to-top";
import Footer from "./footer";
import Header from "./header";

interface HomeLayoutProps {
  children: React.ReactNode;
}

const HomeLayout: React.FC<HomeLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-dvh w-screen bg-secondary">
      <Header />
      {children}
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default HomeLayout;
