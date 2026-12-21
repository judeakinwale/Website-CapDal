export interface DefaultItem {
  id?: string;

  title?: string;
  value?: string;

  order?: number;

  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface DefaultLinkItem extends DefaultItem {
  href: string;
}

export interface DefaultSimpleLink {
  title?: string;
  url: string;
  description?: string;
  order?: number;
}

export interface DefaultImage extends DefaultSimpleLink {
  size?: number;
  mimeType?: string;
}

export interface DefaultBulletPoint {
  title: string;
  description?: string;
  icon?: string;
  order?: number;
}

// ? only the title, subtitle, content, image and, link(maybe), should be used here
export interface DefaultConfig extends DefaultLinkItem {
  section?: string;
  subTitle?: string;
  content?: string;
  blurb?: string;
  // image?: string;
  // altImage?: string;
  // imageDescription?: string;
  // altImageDescription?: string;
  images?: DefaultSimpleLink[];
  // link?: string;
  // linkText?: string;
  links?: DefaultSimpleLink[];
}

// -----

export type VoidFn<T = unknown> = (args?: T) => void;

export type ArrayWithLength<T = unknown, L extends number = 2> = [T, ...T[]] & {
  length: L;
};

// for shorter position specific arrays
export type FixedLengthArray<
  T = unknown,
  L extends number = 2,
  TArr extends T[] = [],
> = TArr["length"] extends L ? TArr : FixedLengthArray<T, L, [T, ...TArr]>;
