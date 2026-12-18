export type { StrapiImageFormat, StrapiMedia } from "./strapi-common";
import type { StrapiMedia } from "./strapi-common";

export type StrapiSection = {
  title: string;
  subtitle: string;
  ctaLink: string;
  icon: StrapiMedia | null;
};

export type StrapiNavItem = {
  title: string;
  url: string | null;
  ctaLabel: string | null;
  ctaLink: string | null;
  sections: StrapiSection[];
};

export type StrapiHeaderData = {
  TalktoUsBtnLabel: string;
  TalktoUsBtnUrl: string;
  logo: StrapiMedia | null;
  // Theme pair, added next to `logo` (kept for backward compatibility). Optional: absent on a CMS without the fields.
  logoLightTheme?: StrapiMedia | null; // dark-text asset for light surfaces
  logoDarkTheme?: StrapiMedia | null; // white-text asset for dark surfaces
  navItems: StrapiNavItem[];
};

export type HeaderLogo = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

export type HeaderCta = {
  label: string;
  href: string;
};

export type HeaderIcon = {
  url: string;
  alt: string;
};

export type HeaderMegaItem = {
  icon: HeaderIcon | null;
  title: string;
  description: string;
  href: string;
};

export type HeaderMegaGroup = {
  label: string;
  href: string | null;
  columns: 3 | 4;
  items: HeaderMegaItem[];
};

export type HeaderPlainLink = {
  label: string;
  href: string | null;
};

export type HeaderData = {
  /** Logo for dark surfaces (logoDarkTheme, else the legacy `logo`). Also the single logo when there is no light one. */
  logo: HeaderLogo;
  /** Dark-text logo for light surfaces; null -> `logo` is used on both themes via the .tg-logo filter. */
  logoLight: HeaderLogo | null;
  cta: HeaderCta;
  megaGroups: HeaderMegaGroup[];
  plainLinks: HeaderPlainLink[];
};