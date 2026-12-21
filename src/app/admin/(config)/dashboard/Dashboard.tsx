"use client";

import DashboardCard from "@/components/dashboard/dashboard-card";
import { useGetItems } from "@/hooks";
import InquiryTable from "@/modules/admin/cms/inquiry-table";
import { cn } from "cn";
import Link from "next/link";
import { BsGrid3X3Gap } from "react-icons/bs";

const DashboardClient = () => {
  const cmsSections = [
    { label: "News", path: "/news", data: useGetItems("/news") },
    { label: "User", path: "/user", data: useGetItems("/user") },
    {
      label: "Certificate",
      path: "/certificate",
      data: useGetItems("/certificate"),
    },
    {
      label: "Collaborator",
      path: "/collaborator",
      data: useGetItems("/collaborator"),
    },
    { label: "Identity", path: "/identity", data: useGetItems("/identity") },
    { label: "Timeline", path: "/timeline", data: useGetItems("/timeline") },
    {
      label: "Project Category",
      path: "/project-category",
      data: useGetItems("/project-category"),
    },
    { label: "Project", path: "/project", data: useGetItems("/project") },
    { label: "Section", path: "/section", data: useGetItems("/section") },
    { label: "News Tag", path: "/news-tag", data: useGetItems("/news-tag") },
    {
      label: "News Category",
      path: "/news-category",
      data: useGetItems("/news-category"),
    },
    { label: "Nav Link", path: "/nav-link", data: useGetItems("/nav-link") },
    {
      label: "Footer Link",
      path: "/footer-link",
      data: useGetItems("/footer-link"),
    },
    {
      label: "Social Link",
      path: "/social-link",
      data: useGetItems("/social-link"),
    },
    { label: "Stat", path: "/stat", data: useGetItems("/stat") },
    { label: "Inquiry", path: "/inquiry", data: useGetItems("/inquiry") },
    { label: "Service", path: "/service", data: useGetItems("/service") },
    {
      label: "Contact Info",
      path: "/contact-info",
      data: useGetItems("/contact-info"),
    },
    { label: "Director", path: "/director", data: useGetItems("/director") },
  ];

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 p-8 bg-white">
        {cmsSections.map((section) => (
          <Link key={section.label} href={`/admin/cms${section.path}`}>
            <DashboardCard
              icon={<BsGrid3X3Gap />}
              title={section.label}
              value={String(section.data?.data?.length ?? 0)}
              loading={section.data?.isLoading}
            />
          </Link>
        ))}
      </div>
      <div className="col-span-full">
        <h4 className="p-8 text-xl font-bold">Inquiries</h4>
        <InquiryTable relativePath={"/inquiry"} simpleView={true} />
      </div>
    </>
  );
};

export default DashboardClient;
