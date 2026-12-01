"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { ArrowRightRegularIcon, ChevronIcon, CloseBoldIcon, HamburgerIcon } from "@/components/ui/icons";
import { ROUTES } from "@/lib/routes";
import type { HeaderData } from "@/cms/types/header-types";

// v2 header (design: components/layout/HeaderClient.tsx, light variant — Figma "Home · LIGHT THEME" Nav).
// Outfit Medium 16, ink text, hover = ink 6% fill at 150ms; one themed variant for every route.
const NAV_LINK =
  "inline-flex items-center gap-1 whitespace-nowrap rounded-10 px-2 min-[1240px]:px-3 py-2 text-sm font-medium text-primary leading-6 transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-nav-hover-06 aria-expanded:bg-nav-hover-06";

// Mega panel geometry from the design: up to 3 columns of 232px, 40px column gap, 32px side padding.
function getMegaLayout(itemCount: number): { gridTemplateColumns: string; width: string } {
  const cols = Math.max(1, Math.min(3, itemCount));
  return {
    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
    width: `min(${64 + cols * 232 + (cols - 1) * 40}px, calc(100vw - 40px))`,
  };
}

// next.config.ts sets trailingSlash: true, so usePathname() always resolves with a
// trailing slash (e.g. "/what-we-do/ai-modernization/"), while every href built from
// the CMS/ROUTES in this file is trailing-slash-free — a bare `===` never matches.
// Normalize both sides before comparing ("/" is left alone; there's nothing to strip).
function isCurrentPath(href: string | null | undefined, pathname: string | null): boolean {
  if (!href || !pathname) return false;
  const normalize = (path: string) => (path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path);
  return normalize(href) === normalize(pathname);
}

export default function HeaderClient({ data }: { data: HeaderData }) {
  const pathname = usePathname();
  const { logo, logoLight, megaGroups } = data;
  // "Contact Us" is dropped from the nav: the header CTA already goes to the contact page.
  // TODO(cms): remove the item in Strapi.
  const plainLinks = data.plainLinks.filter((l) => !isCurrentPath(l.href, ROUTES.contactUs) && !/^contact(\s|$)/i.test(l.label));

  const isHome = pathname === "/";
  // Header CTA is identical everywhere (FR-022): CMS button -> CMS url, except on the
  // Contact page itself, which targets its own in-page form section instead of navigating to itself.
  const isContact = isCurrentPath(ROUTES.contactUs, pathname);
  const cta = isContact ? { label: data.cta.label, href: "#form" } : data.cta;

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  // Mobile/tablet menu accordion: groups start collapsed, one open at a time (design).
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  // Grace period before a mega-menu actually closes on mouse-leave, so moving the
  // cursor from the trigger down into the panel (crossing the visual gap between
  // them) doesn't prematurely close it — cleared immediately on re-entry.
  const closeDropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDropdownNow = (label: string) => {
    if (closeDropdownTimeoutRef.current) {
      clearTimeout(closeDropdownTimeoutRef.current);
      closeDropdownTimeoutRef.current = null;
    }
    setOpenDropdown(label);
  };

  const scheduleDropdownClose = (label: string) => {
    if (closeDropdownTimeoutRef.current) {
      clearTimeout(closeDropdownTimeoutRef.current);
    }
    closeDropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdown((current) => (current === label ? null : current));
    }, 150);
  };

  // Past 80px the bar shrinks (74 -> 64px) and turns more opaque (design's own scroll handler).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setMobileGroup(null);
    setOpenDropdown(null);
  };

  // Close an open mega-menu on outside click or Escape (FR-010/FR-014).
  useEffect(() => {
    if (!openDropdown) return;
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openDropdown]);

  const scrolledAttr = scrolled ? "true" : "false";

  return (
    <>
      <header
        className="tg-nav fixed inset-x-0 top-0 z-(--z-nav) border-b border-border-strong bg-nav-glass backdrop-blur-md transition-[background-color] duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] data-[scrolled=true]:bg-nav-glass-scrolled leading-[normal]"
        data-scrolled={scrolledAttr}
      >
        <div
          ref={navRef}
          data-scrolled={scrolledAttr}
          className="flex h-nav-bar w-full items-center justify-between gap-3 min-[1240px]:gap-6 px-(--container-padding) transition-[height] duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] data-[scrolled=true]:h-nav-bar-scrolled"
        >
          <Link href="/" aria-label="TechGrit home" onClick={closeMenus} className="flex shrink-0 items-center gap-3">
            {logoLight ? (
              <>
                {/* CMS theme pair (logoLightTheme / logoDarkTheme): exactly one is shown. */}
                <Image src={logoLight.url} alt={logoLight.alt || "TechGrit"} width={logoLight.width} height={logoLight.height} priority fetchPriority="high" className="block h-11 w-auto [[data-theme=dark]_&]:hidden" />
                <Image src={logo.url} alt={logo.alt || "TechGrit"} width={logo.width} height={logo.height} loading="eager" className="hidden h-11 w-auto [[data-theme=dark]_&]:block" />
              </>
            ) : (
              <Image src={logo.url} alt={logo.alt || "TechGrit"} width={logo.width} height={logo.height} priority fetchPriority="high" className="tg-logo block h-11 w-auto" />
            )}
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 tg-lg:flex">
            {megaGroups.map((group) => {
              // About has no page of its own — its group is a non-navigating button; only the hover/click panel opens.
              const isAboutGroup = group.label === "About";
              // None of the mega-menu groups has a landing page of their own, so a group is "active"
              // when the current page is one of its own items.
              const active = group.items.some((item) => isCurrentPath(item.href, pathname));
              const isOpen = openDropdown === group.label;
              const triggerClassName = [NAV_LINK, active && "bg-nav-active"].filter(Boolean).join(" ");
              const toggleGroup = () => setOpenDropdown((current) => (current === group.label ? null : group.label));
              return (
                <div key={group.label} onMouseEnter={() => openDropdownNow(group.label)} onMouseLeave={() => scheduleDropdownClose(group.label)}>
                  {isAboutGroup ? (
                    <button type="button" className={triggerClassName} aria-haspopup="menu" aria-expanded={isOpen} onClick={toggleGroup}>
                      {group.label}
                      <ChevronIcon className={`transition-transform duration-200 ease-in-out ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                  ) : (
                    <Link
                      href={group.href ?? "#"}
                      className={triggerClassName}
                      aria-haspopup="menu"
                      aria-expanded={isOpen}
                      onClick={(e) => {
                        // A mega-menu trigger only opens/closes its dropdown — it never navigates.
                        e.preventDefault();
                        toggleGroup();
                      }}
                      onKeyDown={(e) => {
                        // Native <a> elements don't fire a click on Space (only Enter), so handle it explicitly.
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggleGroup();
                        }
                      }}
                      suppressHydrationWarning
                    >
                      {group.label}
                      <ChevronIcon className={`transition-transform duration-200 ease-in-out ${isOpen ? "rotate-180" : ""}`} />
                    </Link>
                  )}
                  <div
                    role="menu"
                    className={`absolute top-[calc(100%+12px)] left-1/2 z-(--z-dropdown) grid -translate-x-1/2 gap-x-10 gap-y-6 rounded-12 border border-border-subtle bg-raised px-8 py-7 shadow-mega-panel transition-[opacity,transform,visibility] duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                      isOpen ? "translate-y-0 visible opacity-100" : "translate-y-3 invisible opacity-0"
                    }`}
                    style={getMegaLayout(group.items.length)}
                  >
                    {group.items.map((item) => {
                      const itemActive = isCurrentPath(item.href, pathname);
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          role="menuitem"
                          tabIndex={isOpen ? 0 : -1}
                          aria-current={itemActive ? "page" : undefined}
                          onClick={closeMenus}
                          className={`group/item -m-2 flex items-start gap-3 rounded-10 p-2 transition-colors duration-150 ease-out hover:bg-glass-4 ${itemActive ? "bg-glass-4" : ""}`}
                        >
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-70 shadow-mega-icon">
                            {/* CMS icons are white assets; they sit on the brand gradient, so they stay white in both themes. */}
                            {item.icon && <Image src={item.icon.url} alt={item.icon.alt} width={18} height={18} loading="eager" className="h-4.5 w-4.5 brightness-0 invert" />}
                          </span>
                          <span className="flex min-w-0 flex-col">
                            <span className="text-sm font-medium leading-5 text-primary transition-colors duration-150 group-hover/item:text-amber-light">{item.title}</span>
                            <span className="mt-0.5 text-xs font-normal leading-5 text-secondary">{item.description}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            {plainLinks.map((link) => {
              const active = isCurrentPath(link.href, pathname);
              return (
                <Link
                  key={link.label}
                  href={link.href ?? "#"}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMenus}
                  className={[NAV_LINK, active && "bg-nav-active"].filter(Boolean).join(" ")}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 tg-lg:flex">
            <ThemeToggle />
            {/* Figma Nav CTA: Linear Primary fill, ink label + arrow. Hover: lift -2px + glow. */}
            <Link
              href={cta.href}
              onClick={closeMenus}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-70 px-4 py-2.5 text-sm font-medium leading-6 text-on-brand transition-[transform,box-shadow] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5 hover:shadow-nav-cta-hover"
            >
              {cta.label}
              <ArrowRightRegularIcon />
            </Link>
          </div>

          <div className="flex items-center gap-1 tg-lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => {
                if (mobileOpen) setMobileGroup(null);
                setMobileOpen((open) => !open);
              }}
              className="flex cursor-pointer items-center justify-center p-2 text-primary"
            >
              {mobileOpen ? <CloseBoldIcon /> : <HamburgerIcon className="h-6.5 w-6.5" />}
            </button>
          </div>
        </div>

        {/* Mobile/tablet menu: full-height panel under the bar. Its size never changes: the group list
            scrolls inside it and the CTA stays pinned at the bottom whichever group is open. */}
        <div
          inert={!mobileOpen}
          className={`flex flex-col overflow-hidden border-t border-border bg-raised transition-opacity duration-200 ease-out ${mobileOpen ? "visible h-[calc(100dvh-var(--nav-bar-height))] opacity-100" : "invisible h-0 opacity-0"}`}
        >
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {megaGroups.map((group) => {
              const expanded = mobileGroup === group.label;
              const panelId = `mobile-group-${group.label.replace(/\W+/g, "-").toLowerCase()}`;
              return (
                <div key={group.label} className="border-t border-border first:border-t-0">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setMobileGroup(expanded ? null : group.label)}
                    className="flex min-h-12 w-full cursor-pointer items-center justify-between px-(--container-padding) py-3.5 text-left font-bold text-primary"
                  >
                    {group.label}
                    <ChevronIcon className={`transition-transform duration-200 ease-in-out ${expanded ? "rotate-180" : ""}`} />
                  </button>
                  <div
                    id={panelId}
                    inert={!expanded}
                    className={`grid transition-[grid-template-rows] duration-200 ease-out ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      {group.items.map((item) => {
                        const itemActive = isCurrentPath(item.href, pathname);
                        return (
                          <Link
                            key={item.title}
                            href={item.href}
                            aria-current={itemActive ? "page" : undefined}
                            onClick={closeMenus}
                            className={`block min-h-11 py-3 pr-9 pl-[calc(var(--container-padding)+16px)] text-[16px] leading-[normal] font-medium transition-colors hover:text-primary ${itemActive ? "font-semibold text-primary" : "text-secondary"}`}
                          >
                            {item.title}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
            {plainLinks.map((link, index) => {
              const isFinalRow = index === plainLinks.length - 1;
              return (
                <Link
                  key={link.label}
                  href={link.href ?? "#"}
                  aria-current={isCurrentPath(link.href, pathname) ? "page" : undefined}
                  onClick={closeMenus}
                  className={`block border-t border-border px-(--container-padding) text-[16px] leading-[normal] font-semibold ${isFinalRow ? "py-4 text-menu-highlight" : "py-3.5 text-primary"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div className="shrink-0 border-t border-border bg-raised px-(--container-padding) pt-4 pb-[max(16px,env(safe-area-inset-bottom))]">
            <Link
              href={cta.href}
              onClick={closeMenus}
              className="flex min-h-12 w-full items-center justify-center gap-1.5 rounded-xl bg-brand-70 px-4 py-3 text-[16px] leading-6 font-medium text-on-brand"
            >
              {cta.label}
              <ArrowRightRegularIcon />
            </Link>
          </div>
        </div>
      </header>
      {/* The bar is out of flow on every route; non-home pages were laid out for the old sticky bar,
          so hold its space (the home hero already reserves its own top padding). */}
      {!isHome && <div aria-hidden="true" className="h-nav-bar" />}
    </>
  );
}
