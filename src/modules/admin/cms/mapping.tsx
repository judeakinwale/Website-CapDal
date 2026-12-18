import CertificateTable from "./certificate-table";
import CollaboratorTable from "./collaborator-table";
import ContactInfoTable from "./contact-info-table";
import DirectorTable from "./director-table";
import FooterLinkTable from "./footer-link-table";
import IdentityTable from "./identity-table";
import InquiryTable from "./inquiry-table";
import NavLinkTable from "./nav-link-table";
import NewsCategoryTable from "./news-category-table";
import NewsTable from "./news-table";
import NewsTagTable from "./news-tag-table";
import ProjectCategoryTable from "./project-category-table";
import ProjectTable from "./project-table";
import SectionTable from "./section-table";
import ServiceTable from "./service-table";
import SocialLinkTable from "./social-link-table";
import StatTable from "./stat-table";
import TimelineTable from "./timeline-table";
import UserTable from "./user-table";

type CMSMapping = {
  [k: string]: React.ReactNode;
};

export const cmsMapping: CMSMapping = {
  news: <NewsTable relativePath={"/news"} />,
  user: <UserTable relativePath={"/user"} />,
  certificate: <CertificateTable relativePath={"/certificate"} />,
  collaborator: <CollaboratorTable relativePath={"/collaborator"} />,
  identity: <IdentityTable relativePath={"/identity"} />,
  timeline: <TimelineTable relativePath={"/timeline"} />,
  "project-category": (
    <ProjectCategoryTable relativePath={"/project-category"} />
  ), // projectCategory
  project: <ProjectTable relativePath={"/project"} />,
  section: <SectionTable relativePath={"/section"} />,
  "news-tag": <NewsTagTable relativePath={"/news-tag"} />, // newsTag
  "news-category": <NewsCategoryTable relativePath={"/news-category"} />, // newsCategory
  "nav-link": <NavLinkTable relativePath={"/nav-link"} />, // navLink
  "footer-link": <FooterLinkTable relativePath={"/footer-link"} />, // footerLink
  "social-link": <SocialLinkTable relativePath={"/social-link"} />, // socialLink
  stat: <StatTable relativePath={"/stat"} />,
  inquiry: <InquiryTable relativePath={"/inquiry"} />,
  service: <ServiceTable relativePath={"/service"} />,
  "contact-info": <ContactInfoTable relativePath={"/contact-info"} />, // contactInfo
  director: <DirectorTable relativePath={"/director"} />,
} as const;
