"use client";
import { useGetItems } from "@/hooks";
import ScrollToTop from "../scroll-to-top";
import Footer from "./footer";
import Header from "./header";
import { LoaderCircle } from "lucide-react";

interface HomeLayoutProps {
  children: React.ReactNode;
}

const HomeLayout: React.FC<HomeLayoutProps> = ({ children }) => {
  // const _news = useGetItems("/news");
  // const _user = useGetItems("/user");
  const _certificate = useGetItems("/certificate");
  // const _collaborator = useGetItems("/collaborator");
  // const _identity = useGetItems("/identity");
  // const _timeline = useGetItems("/timeline");
  // const _projectCategory = useGetItems("/project-category");
  // const _project = useGetItems("/project");
  const _section = useGetItems("/section");
  // const _newsTag = useGetItems("/news-tag");
  // const _newsCategory = useGetItems("/news-category");
  // const _navLink = useGetItems("/nav-link");
  // const _footerLink = useGetItems("/footer-link");
  // const _socialLink = useGetItems("/social-link");
  // const _stat = useGetItems("/stat");
  // const _inquiry = useGetItems("/inquiry");
  // const _director = useGetItems("/director");
  const _service = useGetItems("/service");
  const _contactInfo = useGetItems("/contact-info");

  const isLoading =
    // _news.isLoading ||
    // _user.isLoading ||
    _certificate.isLoading ||
    // _collaborator.isLoading ||
    // _identity.isLoading ||
    // _timeline.isLoading ||
    // _projectCategory.isLoading ||
    // _project.isLoading ||
    _section.isLoading ||
    // _newsTag.isLoading ||
    // _newsCategory.isLoading ||
    // _navLink.isLoading ||
    // _footerLink.isLoading ||
    // _socialLink.isLoading ||
    // _stat.isLoading ||
    // _inquiry.isLoading ||
    // _director.isLoading ||
    _service.isLoading ||
    _contactInfo.isLoading;

  if (isLoading) {
    return (
      <div className="flex h-dvh w-screen items-center justify-center bg-secondary">
        <LoaderCircle className="animate-spin text-primary" size={50} />
      </div>
    );
  }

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
