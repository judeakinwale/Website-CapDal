import {
  booleanIcons,
  makeBooleanColumn,
  makeDateColumn,
  makeImageColumn,
  makeTextColumn,
  TableColumn,
} from "@/utils/table";

export const adminColumns = [
  // makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeBooleanColumn("Is Active", "isActive", booleanIcons),
  makeTextColumn("Name", "name"),
  makeTextColumn("Email", "email"),
  makeDateColumn("Created", "createdAt"),
];

export const titleColumns = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Title", "title"),
  makeDateColumn("Created", "createdAt"),
];

export const newsColumns = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Title", "title"),
  makeImageColumn("Image", "image"),
  makeTextColumn("Body", "body"),
  makeTextColumn("Category", "category"),
  makeTextColumn("Tag", "tag"),
  makeDateColumn("Published At", "publishedAt"),
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const userColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeImageColumn("Image", "imageUrl"),
  makeTextColumn("Name", "name"),
  makeTextColumn("Email", "email"),
  {
    title: "Roles",
    field: "roles",
    render: (rowData) =>
      Array.isArray(rowData?.roles) ? rowData.roles.join(", ") : "",
  },
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const certificateColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Title", "title"),
  makeImageColumn("Certificate", "value"),
  makeTextColumn("Order", "order"),
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const collaboratorColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeBooleanColumn("Is Core", "isCore", booleanIcons),
  makeTextColumn("Title", "title"),
  makeImageColumn("Image", "image"),
  makeTextColumn("Description", "description"),
  makeTextColumn("Blurb", "blurb"),
  makeTextColumn("Order", "order"),
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const identityColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Title", "title"),
  makeTextColumn("Type", "type"),
  makeTextColumn("Icon", "icon"),
  makeTextColumn("Content", "content"),
  makeTextColumn("Order", "order"),
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const timelineColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Title", "title"),
  makeTextColumn("Year", "year"),
  makeTextColumn("Icon", "icon"),
  makeTextColumn("Content", "content"),
  makeTextColumn("Order", "order"),
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const projectCategoryColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Title", "title"),
  // makeTextColumn("Value", "value"),
  makeTextColumn("Order", "order"),
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const projectColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeBooleanColumn("Featured", "isFeatured", booleanIcons),
  makeTextColumn("Title", "title"),
  makeTextColumn("Category", "category"),
  makeTextColumn("Location", "location"),
  makeTextColumn("Blurb", "blurb"),
  makeTextColumn("Description", "description"),
  {
    title: "Images",
    field: "images",
    render: (rowData) =>
      String(Array.isArray(rowData?.images) ? rowData.images.length : 0),
  },
  makeDateColumn("Completed At", "completedAt"),
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const sectionColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Section", "section"),
  makeTextColumn("Title", "title"),
  makeTextColumn("Sub Title", "subTitle"),
  makeTextColumn("Content", "content"),
  makeTextColumn("Blurb", "blurb"),
  {
    title: "Images",
    field: "images",
    render: (rowData) =>
      String(Array.isArray(rowData?.images) ? rowData.images.length : 0),
  },
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const newsTagColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Title", "title"),
  // makeTextColumn("Value", "value"),
  makeTextColumn("Order", "order"),
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const newsCategoryColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Title", "title"),
  // makeTextColumn("Value", "value"),
  makeTextColumn("Order", "order"),
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const navLinkColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Title", "title"),
  makeTextColumn("Href", "href"),
  makeTextColumn("Description", "description"),
  makeTextColumn("Display", "contentDisplay"),
  makeTextColumn("Order", "order"),
  {
    title: "Sub Links",
    field: "subLinks",
    render: (rowData) =>
      String(Array.isArray(rowData?.subLinks) ? rowData.subLinks.length : 0),
  },
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const footerLinkColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Title", "title"),
  makeTextColumn("Href", "href"),
  makeTextColumn("Description", "description"),
  makeTextColumn("Display", "contentDisplay"),
  makeTextColumn("Order", "order"),
  {
    title: "Sub Links",
    field: "subLinks",
    render: (rowData) =>
      String(Array.isArray(rowData?.subLinks) ? rowData.subLinks.length : 0),
  },
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const socialLinkColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Title", "title"),
  makeTextColumn("Href", "href", 50, true),
  makeTextColumn("Order", "order"),
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const statColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Title", "title"),
  makeTextColumn("Value", "value"),
  makeTextColumn("Section", "section"),
  makeTextColumn("Order", "order"),
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const inquiryColumns: TableColumn[] = [
  // makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Name", "name"),
  makeTextColumn("Email", "email"),
  makeTextColumn("Phone", "phone"),
  makeTextColumn("Subject", "subject"),
  makeTextColumn("Message", "message"),
  makeDateColumn("Created", "createdAt"),
  // makeDateColumn("Updated", "updatedAt"),
];

export const serviceColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeBooleanColumn("Is Core", "isCore", booleanIcons),
  makeTextColumn("Title", "title"),
  makeTextColumn("Sub Title", "subTitle"),
  makeTextColumn("Description", "description"),
  makeTextColumn("Blurb", "blurb"),
  {
    title: "Images",
    field: "images",
    render: (rowData) =>
      String(Array.isArray(rowData?.images) ? rowData.images.length : 0),
  },
  makeTextColumn("Order", "order"),
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const contactInfoColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeTextColumn("Title", "title"),
  makeTextColumn("Type", "type"),
  makeTextColumn("Order", "order"),
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];

export const directorColumns: TableColumn[] = [
  makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeImageColumn("Image", "image"),
  makeTextColumn("Name", "name"),
  makeTextColumn("Title", "title"),
  makeTextColumn("Summary", "summary"),
  makeTextColumn("Link", "link", 50, true),
  makeTextColumn("Order", "order"),
  makeDateColumn("Created", "createdAt"),
  makeDateColumn("Updated", "updatedAt"),
];
