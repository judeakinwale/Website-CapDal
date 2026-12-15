import {
  booleanIcons,
  makeBooleanColumn,
  makeDateColumn,
  makeImageColumn,
  makeTextColumn,
} from "@/utils/table";

export const adminColumns = [
  // makeBooleanColumn("Is Draft", "IsActive", booleanIcons, true),
  makeBooleanColumn("Is Active", "isActive", booleanIcons),
  makeTextColumn("Name", "name"),
  makeTextColumn("Email", "email"),
  makeDateColumn("Created", "createdAt"),
];

export const titleColumns = [
  makeBooleanColumn("Is Active", "isActive", booleanIcons),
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
