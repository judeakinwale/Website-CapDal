import NewsTable from "./news-table";

type CMSMapping = {
  [k: string]: React.ReactNode;
};

export const cmsMapping: CMSMapping = {
  news: <NewsTable relativePath={"/news"} />,

  // TODO: create the table and form for these using the types and news-form and news-table as a guide

  // user: <UserTable relativePath={"/user"} />,
  // certificate: <CertificateTable relativePath={"/certificate"} />,
  // collaborator: <CollaboratorTable relativePath={"/collaborator"} />,
  // identity: <IdentityTable relativePath={"/identity"} />,
  // timeline: <TimelineTable relativePath={"/timeline"} />,
  // projectCategory: <ProjectCategoryTable relativePath={"/project-category"} />,
  // project: <ProjectTable relativePath={"/project"} />,
  // section: <SectionTable relativePath={"/section"} />,
  // newsTag: <NewsTagTable relativePath={"/news-tag"} />,
  // newsCategory: <NewsCategoryTable relativePath={"/news-category"} />,
  // navLink: <NavLinkTable relativePath={"/nav-link"} />,
  // socialLink: <SocialLinkTable relativePath={"/social-link"} />,
  // stat: <StatTable relativePath={"/stat"} />,
  // inquiry: <InquiryTable relativePath={"/inquiry"} />,
  // service: <ServiceTable relativePath={"/service"} />,
  // contactInfo: <ContactInfoTable relativePath={"/contact-info"} />,
  // director: <DirectorTable relativePath={"/director"} />,
} as const;
