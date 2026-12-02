import Image from "next/image";
import Link from "next/link";
import { getFooterData } from "@/cms/api/footer";
import CookiePreferencesLink from "./CookiePreferencesLink";

// v2 footer (design: components/layout/FooterLight.tsx) — tagline + logo, socials, one link row, copyright.
// Tagline comes from the CMS `tagline` field; the design's text is the fallback until an editor fills it in.
// The link row comes from the CMS footerNavigation; Privacy Policy / Cookie Preferences follow from legalLinks.
const DEFAULT_TAGLINE = "Your AI technology partner";
const LINK_CLASSNAME =
  "inline-block py-2.5 text-sm leading-6 text-secondary transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:text-primary lg:py-0";

export default async function Footer() {
  const data = await getFooterData();
  if (!data) return null;
  const { logo, logoLight, navLinks, socialLinks, legalLinks, copyrights } = data;
  const tagline = data.tagline ?? DEFAULT_TAGLINE;

  return (
    <footer className="relative bg-raised px-(--container-padding) pb-10 pt-12 leading-[normal]">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
        <div className="flex flex-col items-start gap-3">
          <p className="text-xs font-medium uppercase leading-body tracking-[0.14em] text-muted">{tagline}</p>
          {logoLight ? (
            <>
              {/* CMS theme pair (logoLightTheme / logoDarkTheme): exactly one is shown. */}
              <Image src={logoLight.url} alt={logoLight.alt || "TechGrit"} width={logoLight.width} height={logoLight.height} className="block h-[50px] w-auto [[data-theme=dark]_&]:hidden" />
              <Image src={logo.url} alt={logo.alt || "TechGrit"} width={logo.width} height={logo.height} className="hidden h-[50px] w-auto [[data-theme=dark]_&]:block" />
            </>
          ) : (
            <Image src={logo.url} alt={logo.alt || "TechGrit"} width={logo.width} height={logo.height} className="tg-logo block h-[50px] w-auto" />
          )}
        </div>

        {/* Social icons: CMS icon images in one 24px box, ink 60% -> 100% on hover. */}
        <div className="-ml-2 flex flex-wrap items-center gap-x-1 sm:ml-0 sm:gap-x-2">
          {socialLinks.map((social) => (
            <a
              key={social.href}
              href={social.href}
              aria-label={social.label}
              title={social.label}
              target="_blank"
              rel="noopener noreferrer"
              className="flex size-10 items-center justify-center text-primary opacity-60 transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-100"
            >
              {social.icon ? <Image className="tg-icon" src={social.icon.url} alt={social.icon.alt} width={24} height={24} /> : social.label}
            </a>
          ))}
        </div>
      </div>

      <nav aria-label="Footer" className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-0 lg:mt-10 lg:gap-y-3">
        {navLinks.map((link) => (
          <Link key={link.label} href={link.href} className={LINK_CLASSNAME}>
            {link.label}
          </Link>
        ))}
        {legalLinks.map((legal) => {
          // "Cookie Preferences" isn't a real page — it reopens the Advanced Cookie Settings modal,
          // so it's matched by label rather than trusting the CMS's own `url` (see CookiePreferencesLink.tsx).
          if (legal.label === "Cookie Preferences") {
            return <CookiePreferencesLink key="cookie-preferences" label={legal.label} className={`${LINK_CLASSNAME} cursor-pointer`} />;
          }
          if (!legal.href) {
            return (
              <span key={legal.label} className={`${LINK_CLASSNAME} cursor-default`} aria-disabled="true">
                {legal.label}
              </span>
            );
          }
          return legal.isDocument ? (
            <a key={legal.label} href={legal.href} target="_blank" rel="noopener noreferrer" download className={LINK_CLASSNAME}>
              {legal.label}
            </a>
          ) : (
            <Link key={legal.label} href={legal.href} className={LINK_CLASSNAME}>
              {legal.label}
            </Link>
          );
        })}
      </nav>

      <p className="mt-10 border-t border-border-25 pt-6 text-xs leading-6 text-muted">{copyrights}</p>
    </footer>
  );
}
