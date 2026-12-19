import { Certificate } from "@/types/certificate";
import { ContactInfo, ContactInfoType } from "@/types/contact";
import { DefaultItem, DefaultLinkItem } from "@/types/default";
import { Director } from "@/types/director";
import { FooterLink, NavLink, SocialLink } from "@/types/links";
import { Identity, IdentityType } from "@/types/identity";
import { News, NewsCategory, NewsTag } from "@/types/news";
import { Project, ProjectCategory } from "@/types/project";
import { Section, SiteSections } from "@/types/section";
import { Service } from "@/types/service";
import { Stat, StatSection } from "@/types/stat";
import { Timeline } from "@/types/timeline";
import { Role, RoleDivision, RoleType } from "@/types/role";
import { LOGO_URL } from "@/constants/assets";
import { currentWebsiteProjects } from "./projects";
import { Collaborator } from "@/types/collaborator";

export const defaultNavLinks: NavLink[] = [];
// || [
//   { title: "Home", href: "/", order: 1 },
//   { title: "About Us", href: "/about", order: 1 },
//   { title: "Services", href: "/services", order: 1 },
//   {
//     title: "Projects",
//     href: "/projects",
//     order: 1,
//     // subLinks: [
//     //   {
//     //     title: "Project 1",
//     //     href: "/projects/project-1",
//     //     description: "Project 1 Description for display",
//     //   },
//     //   {
//     //     title: "Project 2",
//     //     href: "/projects/project-2",
//     //     description: "Project 2 Description for display",
//     //   },
//     //   {
//     //     title: "Project 3",
//     //     href: "/projects/project-3",
//     //     description: "Project 3 Description for display",
//     //   },
//     //   {
//     //     title: "Project 4",
//     //     href: "/projects/project-4",
//     //     description: "Project 4 Description for display",
//     //   },
//     // ],
//   },
// ];

export const defaultFooterLinks: FooterLink[] = [];
// || [
//   { title: "About Us", href: "/about", order: 1 },
//   { title: "Services", href: "/services", order: 1 },
//   { title: "Projects", href: "/projects", order: 1 },
//   { title: "Careers", href: "/careers", order: 1 },
//   { title: "News/Media", href: "/news", order: 1 },
//   { title: "Collaborators", href: "/collaborators", order: 1 },
//   { title: "Contact Us", href: "/contact", order: 1 },
// ];

export const defaultProjectCategories: ProjectCategory[] | undefined =
  undefined; // = [];
// || [
//   { title: "Infrastructure" },
//   { title: "Residential" },
//   { title: "Commercial" },
//   { title: "Places of Worship" },
//   { title: "Industrial" },
//   { title: "On Going" },
// ];

export const defaultNewsCategories: NewsCategory[] = [];
// || [
//   { title: "Projects" },
//   { title: "Awards" },
//   { title: "Sustainability" },
//   { title: "Community" },
//   { title: "Innovation" },
// ];

export const defaultNewsTags: NewsTag[] = [];
// || [
//   { title: "Corporate" },
//   { title: "Engineering" },
//   { title: "Awards" },
// ];

export const defaultSocialLinks: SocialLink[] = [];
// || [
//   { title: "FaGlobeAfrica", href: "https://www.capdal.com" },
//   {
//     title: "FaLinkedin",
//     href: "https://www.linkedin.com/company/cappa-and-d'alberto-plc/about/",
//   },
//   { title: "FaInstagram", href: "https://www.instagram.com/cappaanddalberto/" },
// ];

export const defaultContactInfo: ContactInfo[] = [];
// || [
//   { type: ContactInfoType.ADDRESS, title: "72 Campbell Street, Lagos Island" },
//   { type: ContactInfoType.PHONE, title: "+234 (0)902 322 0000" },
//   { type: ContactInfoType.EMAIL, title: "capdal@capdal.com" }, // info@capdal.com

//   { type: ContactInfoType.MEDIA_PHONE, title: "+234 (0)902 322 0000" },
//   { type: ContactInfoType.MEDIA_EMAIL, title: "info@capdal.com" },

//   { type: ContactInfoType.CAREER_EMAIL, title: "careers@capdal.com" },
// ];

export const defaultNews: News[] = [];
// || [
//   {
//     id: "news-001",
//     title:
//       "Innovating the Skyline: Cappa and D'Alberto's Approach to Sustainable Skyscraper Design",
//     tag: "Corporate",
//     category: "Sustainability",
//     publishedAt: "April 12, 2024",
//     image: "/images/hero-civic-towers-2.jpg",
//     body: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eligendi consequuntur ducimus voluptatem tempore blanditiis excepturi fuga quisquam accusamus corporis reprehenderit!",
//   },
//   {
//     id: "news-002",
//     title:
//       "The Future of Infrastructure: Integrating MEP Systems in Mega-Scale Projects",
//     tag: "Engineering",
//     category: "Projects",
//     publishedAt: "March 28, 2024",
//     image: "/images/bld-crystal-villas.png",
//     body: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eligendi consequuntur ducimus voluptatem tempore blanditiis excepturi fuga quisquam accusamus corporis reprehenderit!",
//   },
//   {
//     id: "news-003",
//     title:
//       "Restoring a Legend: Inside the Multi-Phase Revitalization of the National Theatre",
//     tag: "Awards",
//     category: "Projects",
//     publishedAt: "March 05, 2024",
//     image: "/images/hero-national-theatre-2.jpg",
//     body: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eligendi consequuntur ducimus voluptatem tempore blanditiis excepturi fuga quisquam accusamus corporis reprehenderit!",
//   },
// ];

// // TODO: update this with the content from the current site
export const defaultProjects: Project[] = [];
// || [
//   ...currentWebsiteProjects,
//   // {
//   //   images: [{ url: "/images/hero-dover-towers-3.jpg" }],
//   //   category: "Commercial",
//   //   blurb: "Hospitality",
//   //   title: "Dover Hotel Annex",
//   //   description:
//   //     "An architectural gem blending luxury hospitality with structural precision in the heart of Lagos.",
//   //   isFeatured: true,
//   //   completedAt: "2024",
//   //   location: "Lagos, Abuja",
//   // },
//   // {
//   //   images: [{ url: "/images/hero-aatc-day-2.jpg" }],
//   //   category: "Commercial",
//   //   blurb: "Financial Hub",
//   //   title: "Afrexim Tower",
//   //   isFeatured: true,
//   //   completedAt: "2024",
//   //   location: "Lagos, Abuja",
//   // },
//   // {
//   //   images: [{ url: "/images/hero-amce-medical-1.jpg" }],
//   //   category: "Commercial",
//   //   blurb: "Healthcare",
//   //   title: "AMCE Medical Complex",
//   //   isFeatured: true,
//   //   completedAt: "2024",
//   //   location: "Lagos, Abuja",
//   // },
//   // {
//   //   images: [{ url: "/images/hero-national-theatre-ext-2.jpg" }],
//   //   category: "Infrastructure",
//   //   blurb: "National Monument",
//   //   title: "National Theatre",
//   //   description:
//   //     "Restoring an icon: A comprehensive technical restoration of one of Africa's most significant cultural landmarks.",
//   //   isFeatured: true,
//   //   completedAt: "2024",
//   //   location: "Lagos, Abuja",
//   // },
//   // --------------------------------------------------------------------------------------------
//   // {
//   //   images: [{ url: "/images/placeholder.jpg" }],
//   //   category: "Commercial",
//   //   blurb: "National Monument",
//   //   title: "The Wings Towers",
//   //   completedAt: "2017",
//   //   location: "Victoria Island, Lagos",
//   // },
//   // {
//   //   images: [{ url: "/images/placeholder.jpg" }],
//   //   category: "Commercial",
//   //   blurb: "National Monument",
//   //   title: "Dover Towers",
//   //   completedAt: "2021",
//   //   location: "Ikoyi, Lagos",
//   // },
//   // {
//   //   images: [{ url: "images/bld-seac.jpg" }],
//   //   category: "Residential",
//   //   blurb: "National Monument",
//   //   title: "Seac Building",
//   //   completedAt: "2019",
//   //   location: "Marina, Lagos",
//   // },
//   // {
//   //   images: [{ url: "/images/placeholder.jpg" }],
//   //   category: "Infrastructure",
//   //   blurb: "National Monument",
//   //   title: "Coastal Link Expressway",
//   //   completedAt: "2023",
//   //   location: "Lagos State",
//   // },
//   // {
//   //   images: [{ url: "/images/placeholder.jpg" }],
//   //   category: "Industrial",
//   //   blurb: "National Monument",
//   //   title: "Epe Manufacturing Hub",
//   //   completedAt: "2022",
//   //   location: "Epe, Lagos",
//   // },
//   // {
//   //   images: [{ url: "/images/placeholder.jpg" }],
//   //   category: "Commercial",
//   //   blurb: "National Monument",
//   //   title: "Innovation Center",
//   //   completedAt: "2020",
//   //   location: "Abuja, FCT",
//   // },
//   // {
//   //   images: [{ url: "/images/placeholder.jpg" }],
//   //   category: "Commercial",
//   //   blurb: "National Monument",
//   //   title: "Metropolitan Plaza",
//   //   completedAt: "2018",
//   //   location: "Lagos Island",
//   // },
//   // {
//   //   images: [{ url: "/images/placeholder.jpg" }],
//   //   category: "Residential",
//   //   blurb: "National Monument",
//   //   title: "Crystal Villas",
//   //   completedAt: "2022",
//   //   location: "Banana Island, Lagos",
//   // },
//   // {
//   //   images: [{ url: "/images/placeholder.jpg" }],
//   //   category: "Infrastructure",
//   //   blurb: "National Monument",
//   //   title: "Mainland Overpass",
//   //   completedAt: "2024",
//   //   location: "Surulere, Lagos",
//   // },
// ];

// export const defaultCoreServices: Service[] = []
// // || [
// //   {
// //     title: "Civil Engineering",
// //     images: [{ url: "/images/bld-national-theatre.jpg" }],
// //     description: "Complex structural systems and infrastructure development.",
// //     content:
// //       "Leveraging decades of expertise to deliver robust foundations and heavy civil structures that define modern Nigeria.",
// //     isCore: true,
// //   },
// //   {
// //     title: "General Construction",
// //     images: [{ url: "/images/hero-services.jpg" }],
// //     description:
// //       "Turnkey solutions for residential, commercial, and industrial hubs.",
// //     content:
// //       "Seamless delivery from ground-breaking to handover, ensuring the highest standards of architectural integrity.",
// //     isCore: true,
// //   },
// //   {
// //     title: "Project Management",
// //     images: [{ url: "/images/bld-wings.jpg" }],
// //     description:
// //       "Rigorous oversight and technical precision for large-scale assets.",
// //     content:
// //       "Global best practices in project lifecycle management to ensure timeline adherence and cost efficiency.",
// //     isCore: true,
// //   },
// //   {
// //     title: "Interior Fit-out",
// //     images: [{ url: "/images/bld-the-citadel.jpg" }],
// //     description: "High-end finishing and interior spatial engineering.",
// //     content:
// //       "Bespoke interiors that mirror the external grandeur, utilizing premium materials and meticulous craftsmanship.",
// //     isCore: true,
// //   },
// //   {
// //     title: "MEP Systems",
// //     images: [{ url: "/images/bld-amce.png" }],
// //     description: "Integrated mechanical, electrical, and plumbing solutions.",
// //     content:
// //       "Smart building systems integrated seamlessly for optimal operational efficiency and sustainability.",
// //     isCore: true,
// //   },
// //   {
// //     title: "Heritage Restoration",
// //     images: [{ url: "/images/bld-tcc.jpg" }],
// //     description:
// //       "Preserving Nigeria's architectural legacy through expert restoration.",
// //     content:
// //       "Combining historical research with modern engineering techniques to restore and preserve iconic structures for future generations.",
// //     isCore: true,
// //   },
// // ];

export const defaultServices: Service[] = [];
// || [
//   // ...defaultCoreServices,
//   // {
//   //   title: "Civil Engineering",
//   //   subTitle: "ENGINEERING PRECISION",
//   //   images: [
//   //     {
//   //       url: "/images/svc-civil-engineering.png",
//   //       description:
//   //         "A wide cinematic aerial view of a large scale civil engineering bridge project in Lagos, Nigeria. The image shows massive concrete piers rising from a river with heavy construction cranes and equipment actively working. The lighting is golden hour, casting long shadows and highlighting the texture of the raw concrete and steel against the shimmering water. The mood is industrious and powerful.",
//   //     },
//   //   ],
//   //   links: [{ title: "View Civil Projects", url: "/projects" }],
//   //   description: "",
//   //   content:
//   //     "Our civil engineering division handles large-scale infrastructure projects including highways, bridges, and complex drainage systems. We utilize advanced geological surveying and structural analysis to ensure the longevity and safety of Nigeria's essential arteries.",
//   //   blurb: undefined,
//   //   isCore: false,
//   //   bulletPoints: [
//   //     {
//   //       title: "Advanced Paving & Highway Construction",
//   //       icon: "MdCheckCircleOutline",
//   //     },
//   //     { title: "Structural Bridge Engineering", icon: "MdCheckCircleOutline" },
//   //     {
//   //       title: "Urban Drainage & Sewage Management",
//   //       icon: "MdCheckCircleOutline",
//   //     },
//   //   ],
//   // },
//   {
//     title: "Construction Management",
//     subTitle: "SEAMLESS DELIVERY",
//     images: [
//       {
//         url: "/images/svc-construction-management.png",
//         description:
//           "An interior shot of a modern high-rise building under construction, focusing on the intricate steel framework and floor slabs. Professional construction managers in high-visibility vests and helmets are reviewing blueprints on a large tablet. The scene is bathed in natural daylight streaming through open structural gaps, creating a sharp, professional contrast. The aesthetic is clean, technical, and organized.",
//       },
//       {
//         url: "/images/svc-construction-management-alt.jpg",
//         description: "An image of construction workers working on a site.",
//       },
//     ],
//     links: [{ title: "View Our Projects", url: "/projects" }],
//     description:
//       "Seamless delivery from ground-breaking to handover, ensuring the highest standards of architectural integrity",
//     content:
//       "Our management team ensures that every project, regardless of size, adheres to the strictest timelines and budget constraints. We integrate procurement, logistics, and on-site supervision into a unified workflow that prioritizes quality and worker safety above all else.",
//     blurb:
//       "Turnkey solutions for residential, commercial, and industrial hubs.",
//     isCore: true,
//     bulletPoints: [
//       { title: "100%", description: "Safety Compliance" },
//       { title: "90+", description: "Active Sites" }, // TODO: correct this
//     ],
//   },
//   {
//     title: "Design & Build",
//     subTitle: "CONCEPT TO REALITY",
//     images: [
//       {
//         url: "/images/svc-design-build.png",
//         description:
//           "A hyper-modern glass office building reflecting the bright blue Lagos sky. The image emphasizes the sharp edges and clean lines of the design-build project. The lighting is vibrant and high-contrast, symbolizing modern corporate growth. The architectural style is futuristic with subtle metallic accents and vast glass panes.",
//       },
//     ],
//     links: [],
//     description: "",
//     content:
//       "By unifying design and construction under one roof, we eliminate the communication gap between architects and builders. This holistic approach accelerates delivery schedules and provides clients with a single point of responsibility for their vision.",
//     blurb: undefined,
//     isCore: false,
//     bulletPoints: [
//       {
//         title: "Integrated Architectural Team",
//         icon: "MdArchitecture",
//         description: "Seamless coordination from first sketch to final brick.",
//       },
//       {
//         title: "BIM Modeling",
//         icon: "MdAnalytics",
//         description:
//           "3D digital twins for clash detection and cost optimization.",
//       },
//     ],
//   },
//   {
//     title: "Facility Management",
//     subTitle: "LIFECYCLE CARE",
//     images: [
//       {
//         url: "/images/hero-national-theatre-ext-5.jpg",
//         description: "An image of facility management maintenance.",
//       },
//       {
//         url: "/images/svc-facility-management.png",
//         description:
//           "A pristine, well-maintained industrial facility interior showing rows of high-tech HVAC systems and electrical panels. The floor is polished concrete reflecting the overhead sterile white lighting. The scene represents absolute order and meticulous facility management maintenance. The color palette is dominated by grays, blues, and whites with red emergency labels providing accents.",
//       },
//     ],
//     links: [
//       {
//         title: "View Our Brochure",
//         url: "/docs/Cappa_and_D’Alberto_Facility_Management_Brochure.pdf",
//       },
//       { title: "View Our Collaborators", url: "/collaborators" },
//     ],
//     description:
//       "Combining historical research with modern engineering techniques to restore and preserve iconic structures for future generations.",
//     content: ` Cappa and D’Alberto offers to all clients, commercial and private, a broad range of multidisciplinary contracted services to ensure seamless operation of their new or existing facilities. These include daily upkeep of the constructed properties as well as reactive and scheduled maintenance. \nWith extremely high operational performances, tailored to the needs of each facility, we ensure durable, functional and attractive buildings, and are able to provide effective support and personalised solutions in diverse areas. \nOur aim is to build and preserve value, and be recognised as a strategic partner that can improve the living place or workplace productivity by providing excellent and professional Facility Management services, at the right cost and at the right time, while reducing the total cost of ownership to our clients. This adds value to the project as a whole, as it allows all of our clients to focus more on their core business. \nFor more detailed information on our Facility Management services, you can review our full brochure below.`,
//     // "Our commitment to your project doesn't end with the handover. We offer comprehensive facility management services that protect your investment through proactive maintenance, energy management, and system upgrades, ensuring your asset remains at peak performance.",
//     blurb:
//       "Preserving Nigeria's architectural legacy through expert restoration.",
//     isCore: true,
//     // bulletPoints: [
//     //   { title: "MECHANICAL", description: "HVAC & Plumbing Maintenance" },
//     //   {
//     //     title: "ELECTRICAL",
//     //     description: "Power Systems & Grid Optimization",
//     //   },
//     //   {
//     //     title: "SECURITY",
//     //     description: "Integrated Surveillance & Access Control",
//     //   },
//     // ],
//   },
//   {
//     title: "Aluminium & Curtain Walling",
//     subTitle: "TECHNICAL FACADES",
//     images: [
//       {
//         url: "/images/svc-aluminium-curtain-walling.png",
//         description:
//           "A close-up shot of a sophisticated glass curtain wall on a skyscraper. The reflection of the sunset creates a brilliant play of orange, deep navy, and gold on the vertical glass panels. The aluminum framing is sharp and dark, providing a strong structural grid. The image is captured from a low angle to show the soaring height of the facade.",
//       },
//       {
//         url: "/images/svc-aluminium-curtain-walling-alt.jpg",
//         description: "GTBank Lekki aluminium extrusions.",
//       },
//     ],
//     links: [],
//     description:
//       "Smart building systems integrated seamlessly for optimal operational efficiency and sustainability.",
//     content: ` Alongside its core services, Cappa and D’Alberto offers highly specialised expertise in these areas of aluminium windows and curtain walling through a strategic collaboration with Alumetal, a leading contracting company in the fields of engineering, project management, manufacturing and supply of building envelopes and interior systems. \nThrough our collaboration with Alumetal, we are able to construct high‑performance buildings thanks to rigorous quality control systems and constant commitment towards R&D, to provide innovative materials and solutions for thermal & acoustic efficiency, safety and design. \nAlumetal, in turn, partners with top-quality specialists like Reynaers and Wicona for the production of aluminium, Saint Gobain for glass and Alucoil and Agrob-Buchtal for façade cladding. \nAside from being a United Nations-accredited supplier for glazing units and their management system being ISO 9001-certified, Alumetal has developed logistics and customised packaging systems to grant speedy and safe deliveries, especially to overseas markets like Nigeria. \nThrough our collaboration with Alumetal, we are able to provide the following product range: `,
//     // "Our specialized division designs and installs advanced curtain wall systems that provide both aesthetic brilliance and thermal efficiency. Using high-grade aluminium and performance glazing, we create building envelopes that withstand the Nigerian climate while offering stunning panoramas.",
//     blurb: "Rigorous oversight and technical precision for large-scale assets.",
//     isCore: true,
//     bulletPoints: [
//       // {
//       //   title: "Bespoke Extrusions",
//       //   icon: "MdGridView",
//       //   description:
//       //     "Custom aluminum profiles for unique architectural identities.",
//       // },
//       // {
//       //   title: "Thermal Performance",
//       //   icon: "MdWbSunny",
//       //   description:
//       //     "Advanced glazing solutions reducing energy consumption by up to 30%.",
//       // },
//       { title: "Curtain walls", icon: "MdGridView" },
//       { title: "Suspended ceilings", icon: "MdRoofing" },
//       { title: "Security doors and systems", icon: "MdSecurity" },
//       { title: "Raised floors", icon: "MdLayers" },
//       {
//         title: "Doors and windows (aluminium, steel, fire-rated)",
//         icon: "MdDoorSliding",
//       },
//       { title: "International partitioning systems", icon: "MdViewColumn" },
//       { title: "Wall cladding façades", icon: "MdApartment" },
//     ],
//   },
// ];

export const defaultCollaborators: Collaborator[] = [];
// || [
//   {
//     title: "ALUMETAL Ag",
//     image: "/images/clb-logo1.jpg",
//     links: [],
//     description:
//       "Building envelope technologies, suspended ceilings, windows & securitydoors.",
//     isCore: false,
//   },
//   {
//     title: "ASA SECURITY Ltd.",
//     image: "/images/clb-logo2.jpg",
//     links: [],
//     description: "Security technology services.",
//     isCore: false,
//   },
//   {
//     title: "CFAO Group",
//     image: "/images/clb-logo3.jpg",
//     links: [],
//     description: "Passengers and cargo lifts solutions and maintenance.",
//     isCore: false,
//   },
//   {
//     title: "ETCO (Nigeria) Ltd. - Electra Group",
//     image: "/images/clb-logo4.jpg",
//     links: [],
//     description:
//       "Electrical and mechanical engineering construction and maintenance.",
//     isCore: false,
//   },
//   {
//     title: "JMG Ltd.",
//     image: "/images/clb-logo5.jpg",
//     links: [],
//     description:
//       "Power and generators, passengers lift and façade cleaning solutions.",
//     isCore: false,
//   },
//   {
//     title: "LAMBERT ELECTROMEC Ltd.",
//     image: "/images/clb-logo6.jpg",
//     links: [],
//     description:
//       "Electrical and mechanical engineering construction and maintenance.",
//     isCore: false,
//   },
//   {
//     title: "MANTRAC Nigeria Ltd.",
//     image: "/images/clb-logo7.jpg",
//     links: [],
//     description:
//       "Caterpillar authorized dealer in Nigeria, for generators maintenance and services.",
//     isCore: false,
//   },
//   {
//     title: "MITSULIFT Ltd.",
//     image: "/images/clb-logo8.jpg",
//     links: [],
//     description: "Mitsubishi Electric Corp. elevators and escalators.",
//     isCore: false,
//   },
//   {
//     title: "NGS International Ltd.",
//     image: "/images/clb-logo9.jpg",
//     links: [],
//     description: "Security systems & technologies.",
//     isCore: false,
//   },
//   {
//     title: "SURVEILLANT FIRE Ltd.",
//     image: "/images/clb-logo10.jpg",
//     links: [],
//     description: "Fire and security system solutions and maintenance.",
//     isCore: false,
//   },
//   {
//     title: "WAEP Nigeria Ltd.",
//     image: "/images/clb-logo11.jpg",
//     links: [],
//     description: "Electrical and mechanical plant engineering maintenance.",
//     isCore: false,
//   },
// ];

// // TODO: update these with the correct data
export const defaultStats: Stat[] = [];
// || [
//   { title: "Years of Excellence", value: "90+", section: StatSection.GENERAL },
//   { title: "Active Staff", value: "12k+", section: StatSection.CAREERS },
//   { title: "Projects Delivered", value: "500+", section: StatSection.GENERAL },
//   { title: "Professionals", value: "1,000+", section: StatSection.HOME },
//   { title: "Skilled Workforce", value: "12k+", section: StatSection.PROJECTS },
//   { title: "States in Nigeria ", value: "36", section: StatSection.HOME },
//   { title: "States Covered ", value: "36", section: StatSection.PROJECTS },
//   { title: "Global ESG Rating ", value: "Top 5", section: StatSection.CAREERS },
// ];

// // TODO; WORK ON THESE
export const defaultSections: Section[] = [];
// || [
//   {
//     title: "",
//     section: SiteSections.HEADER,
//     content: "",
//     images: [{ url: LOGO_URL, description: "CapDal Logo" }],
//   },
//   {
//     title: "Contact Us",
//     section: SiteSections.HEADER_CONTACT,
//     content: "",
//   },
//   {
//     title: "News",
//     section: SiteSections.FOOTER,
//     content:
//       "Pioneering Nigeria's construction industry since 1932. Institutional reliability, cinematic scale.",
//     images: [{ url: LOGO_URL, description: "CapDal Logo" }],
//   },
//   {
//     title: "Newsletter",
//     section: SiteSections.FOOTER_NEWSLETTER,
//     content: "Stay updated with our latest landmark projects.",
//     blurb: "Your Email",
//   },
//   // ------------------------------------------------------------------------
//   {
//     title: "Who We Are",
//     section: SiteSections.WHO_WE_ARE,
//     subTitle:
//       "Cappa and D'Alberto Ltd is Nigeria's foremost building and civil engineering firm. For over 90 years, we have shaped the skyline of major Nigerian cities, delivering landmark infrastructure that stands the test of time. ",
//     content:
//       "Our commitment to quality, precision, and institutional reliability has made us the trusted partner for the nation's most ambitious architectural visions. From the historic National Theatre to the contemporary Wings Office Complex, our legacy is etched in the very fabric of Nigeria. ",
//     images: [
//       {
//         url: "/images/hero-wings-complex-3.jpg", // // url: "/images/sec-who-we-are-main.jpg",
//         description: "Wings Office Complex",
//       },
//       {
//         url: "/images/hero-national-theatre-ext-5.jpg", // // url: "/images/sec-who-we-are-alt.jpg",
//         description: "GTBank Main Office",
//       },
//     ],
//     links: [
//       {
//         title: "Learn More About Our History",
//         url: "/about",
//       },
//     ],
//   },
//   {
//     title: "Core Services",
//     section: SiteSections.HOME_SERVICES,
//     subTitle: "Excellence in Action ",
//     content: "",
//   },
//   {
//     title: "Iconic Landmarks",
//     section: SiteSections.HOME_LANDMARKS,
//     subTitle: "Our Legacy",
//     content: "",
//     links: [{ title: "View Portfolio", url: "/projects" }],
//   },
//   {
//     title: "Latest From the Field",
//     section: SiteSections.HOME_INSIGHTS,
//     subTitle: "Insights",
//   },
//   {
//     title: "Start Your Project With Nigeria's Most Trusted Builder",
//     section: SiteSections.HOME_CTA,
//     content:
//       "From pioneering blueprints to landmark infrastructure, we bring nearly a century of reliability to your vision. ",
//     links: [{ title: "Get in Touch", url: "/contact" }],
//   },
//   {
//     title: "Builders to the Nation, Since 1932",
//     section: SiteSections.HOME_HERO,
//     subTitle: "Excellence in Engineering and Construction for nearly a Century",
//     images: [
//       {
//         url: "/images/hero-dover-towers-1.jpg",
//         description: "Home Page Hero Image",
//       },
//       {
//         url: "/images/hero-civic-towers-1.jpg",
//         description: "Home Page Hero Image 2",
//       },
//       {
//         description: "Home Page Hero Image 3",
//         url: "/images/hero-national-theatre-ext-6.jpg",
//       },
//       {
//         url: "/images/hero-dover-towers-2.jpg",
//         description: "Home Page Hero Image 4",
//       },
//       {
//         description: "Home Page Hero Image 5",
//         url: "/images/hero-aatc-night-2.jpg",
//       },
//       {
//         description: "Home Page Hero Image 6",
//         url: "/images/hero-seattle-residences.jpg",
//       },
//     ],
//     links: [
//       { title: "Explore Our Work", url: "#our-legacy" },
//       { title: "Our Heritage", url: "#who-we-are" },
//     ],
//   },
//   // ------------------------------------------------------------------------
//   {
//     section: SiteSections.ABOUT_FOUNDERS,
//     subTitle: "",
//     title: "Pietro Cappa & Virginio D'Alberto",
//     content:
//       "In 1932, two visionary Italian engineers arrived on the shores of Lagos with a singular mission: to redefine the skyline of West Africa. Pietro Cappa and Virginio D'Alberto brought with them an uncompromising standard of European craftsmanship and a deep respect for local collaboration. ",
//     blurb:
//       "'Our buildings are not just structures; they are monuments to the enduring spirit of partnership and technical perfection.' — Virginio D'Alberto",
//     images: [
//       {
//         url: "/images/sec-founders-main.png",
//         description:
//           "A vintage, sepia-toned archival photograph depicting two sophisticated European men in 1930s formal attire standing before a drafting table.",
//       },
//     ],
//     bulletPoints: [
//       {
//         title: "1932",
//         description: "The Foundation Year",
//       },
//       {
//         title: "100+",
//         description: "Landmark Projects",
//       },
//       {
//         title: "4th",
//         description: "Gen Leadership",
//       },
//     ],
//   },
//   {
//     title: "Our Timeline",
//     section: SiteSections.ABOUT_TIMELINE,
//     content: "",
//   },
//   {
//     title: "Board of Directors",
//     subTitle:
//       "Guided by a diverse board of industry veterans and strategic thinkers.",
//     section: SiteSections.ABOUT_DIRECTORS,
//     content: "",
//   },
//   {
//     title: "Certified & Affiliated With",
//     section: SiteSections.ABOUT_CERTIFICATES,
//     content: "",
//   },
//   {
//     blurb: "Since 1932",
//     title: "90+ Years of Engineering Heritage ",
//     section: SiteSections.ABOUT_HERO,
//     subTitle:
//       "Building the foundations of modern Nigeria through technical excellence, integrity, and a century of collective wisdom. ",
//     images: [
//       {
//         description: "About Page Hero Image",
//         url: "/images/hero-national-theatre-ext-1.jpg",
//       },
//     ],
//     links: [{ title: "Explore Our Journey", url: "#timeline" }],
//   },
//   // ------------------------------------------------------------------------
//   {
//     title: "End-to-End Construction Excellence",
//     section: SiteSections.SERVICES_HERO,
//     subTitle:
//       "A century of unparalleled craftsmanship, delivering Nigeria's most iconic infrastructure and architectural landmarks through precision engineering.",
//     blurb: "Building the Nation's Future",
//     images: [
//       {
//         description: "Services Page Hero Image",
//         url: "/images/hero-aatc-day-2.jpg",
//       },
//     ],
//     links: [
//       { title: "Explore Our Services", url: "#services" },
//       { title: "Our History", url: "/about" },
//     ],
//   },
//   {
//     title: "Ready to Build Your Vision?",
//     section: SiteSections.SERVICES_CTA,
//     content:
//       "Contact our expert team today to discuss your next landmark project and experience the Cappa and D'Alberto standard.",
//     links: [{ title: "Start a Consultation", url: "/contact" }],
//   },
//   // ------------------------------------------------------------------------
//   {
//     title: "We Build Together",
//     section: SiteSections.COLLABORATORS_HERO,
//     subTitle: "Collaborating with Partners for a Sustainable Future",
//     // blurb: "Our Partners",
//     images: [
//       {
//         description: "Services Page Hero Image",
//         url: "/images/hero-wings-complex-2.jpg",
//       },
//     ],
//     links: [
//       // { title: "Explore Our Services", url: "#services" },
//       // { title: "Our History", url: "/about" },
//     ],
//   },
//   {
//     title: "Want to Collaborate with Us?",
//     section: SiteSections.COLLABORATORS_CTA,
//     content:
//       "Contact our expert team today to discuss your next landmark project and experience the Cappa and D'Alberto standard.",
//     links: [{ title: "Contact Us", url: "/contact" }],
//   },
//   // ------------------------------------------------------------------------
//   {
//     title: "Engineering Nigeria's Future",
//     section: SiteSections.PROJECTS_HERO,
//     subTitle: "",
//     blurb: "Our Portfolio",
//     images: [
//       {
//         description: "Services Page Hero Image",
//         url: "/images/hero-amce-medical-1.jpg",
//       },
//     ],
//   },
//   {
//     title: "Iconic, Landmarks",
//     section: SiteSections.PROJECTS_PROJECTS,
//     links: [{ title: "Discover More Projects", url: "" }],
//   },
//   // ------------------------------------------------------------------------
//   {
//     title: " Get in Touch ",
//     section: SiteSections.CONTACT_HERO,
//     blurb: "Established 1932",
//     images: [
//       {
//         description: "Contact Page Hero Image",
//         url: "/images/hero-national-theatre-int-3.jpg",
//       },
//     ],
//   },
//   {
//     title: "Inquiry Form",
//     section: SiteSections.CONTACT_FORM,
//     content:
//       "Whether you have a project in mind or wish to learn more about our engineering capabilities, our team is ready to assist.",
//     links: [{ title: "Submit Inquiry", url: "" }],
//   },
//   {
//     title: "Our Headquarters",
//     section: SiteSections.CONTACT_HEADQUARTERS,
//     images: [
//       {
//         description: "Headquarters Image",
//         url: "/images/sec-contact-alt.png",
//       },
//     ],
//     subTitle: "Follow Our Progress",
//   },
//   // ------------------------------------------------------------------------
//   {
//     title: "Olumide A., Project Lead",
//     section: SiteSections.CAREER_CULTURE_QUOTE,
//     content:
//       "We don't just build structures; we build careers that last generations.",
//   },
//   {
//     title: "Professionalism, Mentorship, and Unrivaled Impact.",
//     section: SiteSections.CAREER_CULTURE,
//     subTitle: "Life At Capdal",
//     content: "",
//     images: [
//       {
//         description:
//           "A professional engineering team reviewing a detailed 3D architectural model.",
//         url: "/images/sec-culture-main.png",
//       },
//     ],
//     bulletPoints: [
//       // {
//       //   title: "Olumide A., Project Lead",
//       //   description:
//       //     "We don't just build structures; we build careers that last generations.",
//       // },
//       {
//         title: "Engineering Precision",
//         icon: "MdOutlineArchitecture",
//         description:
//           "We uphold the highest standards of technical excellence, ensuring every project is a masterpiece of safety and innovation.",
//       },
//       {
//         title: "Culture of Mentorship",
//         icon: "MdGroups",
//         description:
//           "Learn from the masters of the industry. Our leadership is committed to nurturing the next generation of Nigerian engineers.",
//       },
//       {
//         title: "Shaping Landmarks",
//         icon: "MdOutlineLandscape",
//         description:
//           "Be part of the team that designs and builds the icons of our cities—from luxury residences to critical infrastructure.",
//       },
//     ],
//   },
//   {
//     title: "Start Your Journey.",
//     section: SiteSections.CAREER_ROLES,
//     subTitle: "Opportunities",
//     content: "Don't see a role that fits? Send us your portfolio.",
//     links: [{ title: "General Application", url: "" }],
//   },
//   {
//     title: "Ready to shape the future?",
//     section: SiteSections.CAREER_CTA,
//     content:
//       "Join Cappa and D'Alberto and become part of a legacy that spans nearly a century of engineering brilliance in West Africa.",
//     links: [{ title: "Explore Our Projects", url: "/projects" }],
//   },
//   {
//     title: "Build Your Legacy With Nigeria's Engineering Leader",
//     section: SiteSections.CAREER_HERO,
//     subTitle:
//       "Join a 90-year tradition of excellence and shape the skyline of tomorrow. We are seeking visionaries to redefine the standards of modern construction.",
//     content: "",
//     images: [
//       {
//         description: "Careers Page Hero Image",
//         url: "/images/hero-aatc-night-4.jpg",
//       },
//     ],
//     links: [
//       { title: "View Open Roles", url: "/careers#roles" },
//       { title: "Our Culture", url: "/careers#culture" },
//     ],
//   },
//   // ------------------------------------------------------------------------
//   {
//     title: "News",
//     section: SiteSections.NEWS_NEWS,
//     content: "",
//     links: [{ title: "Load Older Updates", url: "" }],
//   },
//   {
//     title: "Media Inquiries",
//     section: SiteSections.NEWS_MEDIA,
//     content:
//       "For press kits, high-resolution project imagery, or expert commentary on engineering trends, please reach out to our communications office.",
//   },
//   {
//     title: "The Blueprint Monthly",
//     section: SiteSections.NEWS_NEWSLETTER,
//     content:
//       "Stay informed with our monthly dispatch on infrastructure milestones and technical breakthroughs.",
//     blurb: "Corporate Email Address",
//     links: [{ title: "Subscribe", url: "" }],
//   },
//   {
//     title: "News & Media",
//     section: SiteSections.NEWS_HERO,
//     subTitle:
//       "Insights from the forefront of engineering excellence and architectural innovation since 1932.",
//     content: "",
//     images: [
//       {
//         description: "News & Media Page Hero Image",
//         url: "/images/hero-national-theatre-bowl-1.jpg",
//       },
//     ],
//   },
// ];

export const defaultCertificates: Certificate[] = [];
// || [
//   {
//     title: "ISO 9001:2015 Certified",
//     value: "/images/cert-iso-9001-2015.jpg",
//   },
//   {
//     title: "ISO 14001:2015 Certified",
//     value: "/images/cert-iso-14001-2015.jpg",
//   },
//   {
//     title: "ISO 45001:2018 Certified",
//     value: "/images/cert-iso-45001-2018.jpg",
//   },
// ];

export const defaultDirectors: Director[] = [];
// || [
//   {
//     name: "Franco Gianotti",
//     title: "Chairman",
//     image: "/images/stf-gianotti.png",
//     summary:
//       "With over 40 years of experience in structural engineering and strategic leadership.",
//     // link: "",
//   },
//   {
//     name: "Bruno Cappa",
//     title: "Vice Chairman",
//     image: "/images/stf-cappa.jpg",
//     summary:
//       "Pioneering sustainable development initiatives and large-scale project management.",
//     // link: "",
//   },
//   {
//     name: "Giovanni Mello Grand",
//     title: "Managing Director",
//     image: "/images/stf-mello-grand.png",
//     summary:
//       "Overseeing complex logistics and field operations across our nationwide projects.",
//     // link: "",
//   },
//   {
//     name: "Engr. Adetokunbo Coker",
//     title: "Non-Executive Director",
//     image: "/images/stf-coker.jpg",
//     summary:
//       "Specializing in project financing and fiscal strategy for infrastructure development.",
//     // link: "",
//   },
//   {
//     name: "Antonino Falduto",
//     title: "Executive Director Finance",
//     image: "/images/stf-antonino.jpg",
//     summary:
//       "Specializing in project financing and fiscal strategy for infrastructure development.",
//     // link: "",
//   },
//   {
//     name: "Mattia Perazzo",
//     title: "Executive Director Commercial",
//     image: "/images/stf-perazzo.jpg",
//     summary:
//       "Specializing in project financing and fiscal strategy for infrastructure development.",
//     // link: "",
//   },
//   {
//     name: "Andreas Koumpatis",
//     title: "Executive Director Technical",
//     image: "/images/stf-koumpatis.jpg",
//     summary:
//       "Specializing in project financing and fiscal strategy for infrastructure development.",
//     // link: "",
//   },
//   {
//     name: "Abdul Rafiu B. Adewale",
//     title: "Non-Executive Director",
//     image: "/images/stf-adewale.jpg",
//     summary:
//       "Specializing in project financing and fiscal strategy for infrastructure development.",
//     // link: "",
//   },
//   {
//     name: "Dr. Shamsideen A. Dosunmu",
//     title: "Non-Executive Director",
//     image: "/images/stf-dosunmu.png",
//     summary:
//       "Specializing in project financing and fiscal strategy for infrastructure development.",
//     // link: "",
//   },
//   {
//     name: "Sunday O. Osobu",
//     title: "Non-Executive Director",
//     image: "/images/stf-osobu.png",
//     summary:
//       "Specializing in project financing and fiscal strategy for infrastructure development.",
//     // link: "",
//   },
// ];

export const defaultIdentity: Identity[] = [];
// || [
//   {
//     title: "Mission",
//     type: IdentityType.MISSION,
//     icon: "MdOutlineRocketLaunch",
//     content:
//       "To deliver superior engineering solutions that empower communities and set the global standard for infrastructure durability.",
//   },
//   {
//     title: "Vision",
//     type: IdentityType.VISION,
//     icon: "MdRemoveRedEye",
//     content:
//       "To remain Nigeria's most trusted engineering partner, building a sustainable legacy through innovation and century-old expertise.",
//   },
//   {
//     title: "Values",
//     type: IdentityType.VALUES,
//     icon: "MdOutlineVerified",
//     content:
//       "Integrity, Precision, Heritage, and Safety. These pillars guide every brick we lay and every bridge we span.",
//   },
// ];

export const defaultTimelines: Timeline[] = [];
// || [
//   {
//     title: "The Inception",
//     year: "1932",
//     icon: "MdFoundation",
//     content:
//       "Cappa and D'Alberto was formally established in Lagos, focusing on residential villas.",
//   },
//   {
//     title: "Post-War Expansion",
//     year: "1950",
//     icon: "MdOutlineFactory",
//     content:
//       "Expansion into industrial infrastructure, supporting Nigeria's rapid modernization phase.",
//   },
//   {
//     title: "PLC Conversion",
//     year: "1970",
//     icon: "MdCorporateFare",
//     content:
//       "The firm transitions to a Public Limited Company, opening doors to massive projects.",
//   },
//   {
//     title: "The Skyscraper Era",
//     year: "1995",
//     icon: "MdApartment",
//     content:
//       "Leading the construction of Lagos Island's most iconic financial headquarters.",
//   },
//   {
//     title: "Future Horizons",
//     year: "2024",
//     icon: "MdPrecisionManufacturing",
//     content:
//       "Pioneering sustainable construction methods and AI-driven project management.",
//   },
// ];

// // ----- for later
export const defaultRoleDivisions: RoleDivision[] = [];
// || [
//   { title: "Engineering" },
//   { title: "Project Management" },
//   { title: "Skilled Trades" },
//   { title: "Corporate" },
//   { title: "Division" },
// ];

export const defaultRoles: Role[] = [];
// || [
//   {
//     title: "Senior Structural Engineer",
//     description:
//       "Lead the structural design and analysis for high-rise residential complexes in Lagos and Abuja.",
//     division: "Engineering",
//     type: RoleType.FULL_TIME,
//     location: "Lagos, HQ",
//     expiresAt: "2026-12-31",
//   },
//   {
//     title: "Site Project Manager",
//     description:
//       "Oversee daily operations and safety protocols on major industrial infrastructure sites.",
//     division: "Project Management",
//     type: RoleType.FULL_TIME,
//     location: "Port Harcourt",
//     expiresAt: "2026-12-31",
//   },
//   {
//     title: "Lead Finishing Foreman",
//     description:
//       "Coordinate specialized trade teams to deliver world-class interior finishing for luxury hotel projects.",
//     division: "Skilled Trades",
//     type: RoleType.CONTRACT,
//     location: "Lagos, Island",
//     expiresAt: "2026-12-31",
//   },
//   {
//     title: "Strategic Procurement Lead",
//     description:
//       "Manage global supply chain relationships and optimize material sourcing for large-scale developments.",
//     division: "Corporate",
//     type: RoleType.FULL_TIME,
//     location: "Lagos, HQ",
//     expiresAt: "2026-12-31",
//   },
//   {
//     title: "Job Title",
//     description: "Job Description",
//     division: "Division",
//     type: RoleType.FULL_TIME,
//     location: "Location",
//     expiresAt: "2026-12-31",
//   },
// ];
// -----
