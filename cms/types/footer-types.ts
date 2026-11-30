export type StrapiImageFormat = {
  url: string;
  width: number;
  height: number;
};

export type StrapiMedia = {
  url: string;
  alternativeText: string | null;
  width: number;
  height: number;
  formats: {
    thumbnail?: StrapiImageFormat;
    small?: StrapiImageFormat;
    medium?: StrapiImageFormat;
    large?: StrapiImageFormat;
  } | null;
};

export type StrapiFooterContact = {
  title: string;
  subtitle: string;
  email: string;
};

export type StrapiLegalLink = {
  title: string;
  // Not enforced as required by Strapi — the "Cookie Preferences" link shipped with
  // both `url` and `document` null (observed live, 2026-09-07), which took the whole
  // site down via a null <Link href>. Typed as nullable so the mapper must guard it.
  url: string | null;
  document: StrapiMedia | null;
};

export type StrapiFooterMenuLink = {
  id: number;
  title: string;
  url: string;
};

export type StrapiFooterMenuItem = {
  id: number;
  name: string;
  items: StrapiFooterMenuLink[];
};

export type StrapiSocialLink = {
  title: string;
  url: string;
  icon: StrapiMedia | null;
};

export type StrapiFooterNavLink = {
  title: string;
  // Not enforced as required by Strapi; entries without a URL are dropped by the mapper.
  url: string | null;
};

export type StrapiFooterData = {
  // Added next to `logo` (kept for backward compatibility); optional on a CMS without the fields yet.
  logoLightTheme?: StrapiMedia | null;
  logoDarkTheme?: StrapiMedia | null;
  tagline?: string | null;
  // The design's single link row (Industries, Services, ...); legal links are appended after it by Footer.tsx.
  footerNavigation?: StrapiFooterNavLink[] | null;
  subtitle: string;
  startConversationLabel: string;
  startConversationUrl: string;
  followUsLabel: string;
  copyrights: string;
  logo: StrapiMedia | null;
  footerContact: StrapiFooterContact[];
  legalLinks: StrapiLegalLink[];
  footerMenuItems: StrapiFooterMenuItem[];
  socialLinks: StrapiSocialLink[];
};

export type FooterLogo = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

export type FooterCta = {
  label: string;
  href: string;
};

export type FooterIcon = {
  url: string;
  alt: string;
};

export type FooterLink = {
  slug: string;
  label: string;
  href: string;
};

export type FooterLinkGroup = {
  id: string;
  heading: string;
  links: FooterLink[];
};

export type FooterSocialLink = {
  href: string;
  label: string;
  icon: FooterIcon | null;
};

export type FooterContactDetail = {
  heading: string;
  value: string;
  href: string;
  sublabel: string;
};

export type FooterLegalLink = {
  label: string;
  href: string | null;
  isDocument: boolean;
};

export type FooterNavLink = {
  label: string;
  href: string;
};

export type FooterData = {
  navLinks: FooterNavLink[];
  tagline: string | null;
  /** Logo for dark surfaces (logoDarkTheme, else the legacy `logo`). Also the single logo when there is no light one. */
  logo: FooterLogo;
  /** Dark-text logo for light surfaces; null -> `logo` is used on both themes via the .tg-logo filter. */
  logoLight: FooterLogo | null;
  brandDescription: string;
  cta: FooterCta;
  linkGroups: FooterLinkGroup[];
  contactDetails: FooterContactDetail[];
  socialLinks: FooterSocialLink[];
  legalLinks: FooterLegalLink[];
  followUsLabel: string;
  copyrights: string;
};
