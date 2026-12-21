import React from "react";

export interface AdminLinks {
  label: string;
  path: string;
  icon?: string | React.ReactNode;
}

export const links: AdminLinks[] = [
  { label: "Dashboard", path: "/admin/dashboard", icon: "FaHome" },
  { label: "News", path: "/admin/cms/news", icon: "BsGridFill" },
  {
    label: "Project Category",
    path: "/admin/cms/project-category",
    icon: "BsGridFill",
  },
  { label: "News Tag", path: "/admin/cms/news-tag", icon: "BsGridFill" },
  {
    label: "News Category",
    path: "/admin/cms/news-category",
    icon: "BsGridFill",
  },
  { label: "Nav Link", path: "/admin/cms/nav-link", icon: "BsGridFill" },
  { label: "Footer Link", path: "/admin/cms/footer-link", icon: "BsGridFill" },
  { label: "Social Link", path: "/admin/cms/social-link", icon: "BsGridFill" },
  {
    label: "Contact Info",
    path: "/admin/cms/contact-info",
    icon: "BsGridFill",
  },
  { label: "User", path: "/admin/cms/user", icon: "BsGridFill" },
  { label: "Certificate", path: "/admin/cms/certificate", icon: "BsGridFill" },
  {
    label: "Collaborator",
    path: "/admin/cms/collaborator",
    icon: "BsGridFill",
  },
  { label: "Identity", path: "/admin/cms/identity", icon: "BsGridFill" },
  { label: "Timeline", path: "/admin/cms/timeline", icon: "BsGridFill" },
  { label: "Project", path: "/admin/cms/project", icon: "BsGridFill" },
  { label: "Section", path: "/admin/cms/section", icon: "BsGridFill" },
  { label: "Stat", path: "/admin/cms/stat", icon: "BsGridFill" },
  { label: "Inquiry", path: "/admin/cms/inquiry", icon: "BsGridFill" },
  { label: "Service", path: "/admin/cms/service", icon: "BsGridFill" },
  { label: "Director", path: "/admin/cms/director", icon: "BsGridFill" },
];

export const logoutLink: AdminLinks = {
  label: "Logout",
  path: "/admin/",
  icon: "FaSignOutAlt",
};
