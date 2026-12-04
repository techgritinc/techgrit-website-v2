"use client";

import { usePathname } from "next/navigation";
import { ROUTES } from "@/lib/routes";

// Site-wide decorative glow layer. Construction carries its own accent-driven background
// and must not show this orb set (per its own reference file — its second orb is amber,
// not blue). The Case Studies *list* page (exact "/insights/case-studies/") and *detail* route
// ("/insights/case-studies/<slug>/") each own their own dedicated set below.
// Each returned variant carries an explicit `key` distinct from every other variant's key: without it,
// a client-side route change between two pages with different orb sets (e.g. Home's 3 orbs -> Services'
// 4 orbs) updates the existing <span> elements in place (same position in the tree, same element type)
// rather than replacing them, so their color/position/size snap to the new page's values instantly with
// no transition — a visible flash through every glass/backdrop-filter panel on the page, since those
// panels sample these orbs' pixels directly. The key forces a clean unmount+remount on any route change
// that switches orb sets, so the new orbs fade in via their own [data-rise]-less fixed positioning
// instead of the old orbs jumping to new values in place.
export function AmbientOrbs() {
  const pathname = usePathname();
  if (pathname?.startsWith("/industries")) {
    return (
      <div key="industries" aria-hidden="true" className="bg-ambient-orbs fixed inset-0 z-0 pointer-events-none">
        <span className="absolute top-[-160px] right-[-120px] w-[560px] h-[560px] rounded-full bg-overlay-orange blur-[120px] animate-[tgorb_16s_ease-in-out_infinite]" />
        <span className="absolute top-[1100px] left-[-180px] w-[520px] h-[520px] rounded-full bg-overlay-amber blur-[130px] animate-[tgorb_20s_ease-in-out_infinite_reverse]" />
        <span className="absolute bottom-[-160px] left-[40%] w-[600px] h-[600px] rounded-full bg-overlay-amber-soft blur-[140px] animate-[tgorb_22s_ease-in-out_infinite]" />
      </div>
    );
  }

  if (pathname === `${ROUTES.caseStudies}/`) {
    return (
      <div key="case-studies" aria-hidden="true" className="bg-ambient-orbs fixed inset-0 z-0 pointer-events-none">
        <span className="absolute top-[-160px] right-[-120px] w-[560px] h-[560px] rounded-full bg-overlay-orange blur-[120px] animate-[tgorb_16s_ease-in-out_infinite]" />
        <span className="absolute top-[1100px] left-[-180px] w-[520px] h-[520px] rounded-full bg-overlay-orange-10 blur-[130px] animate-[tgorb_20s_ease-in-out_infinite_reverse]" />
        <span className="absolute bottom-[-160px] left-[40%] w-[600px] h-[600px] rounded-full bg-overlay-teal-08 blur-[140px] animate-[tgorb_22s_ease-in-out_infinite]" />
      </div>
    );
  }

  // detail page's own 2-orb set (distinct from the list page's 3-orb set above).
  if (pathname?.startsWith(ROUTES.caseStudies)) {
    return (
      <div key="case-study-detail" aria-hidden="true" className="bg-ambient-orbs fixed inset-0 z-0 pointer-events-none">
        <span className="absolute top-[-160px] right-[-120px] w-[560px] h-[560px] rounded-full bg-overlay-orange blur-[120px] animate-[tgorb_16s_ease-in-out_infinite]" />
        <span className="absolute top-[35%] left-[-220px] w-[560px] h-[560px] rounded-full bg-overlay-amber-light-10 blur-[140px] animate-[tgorb_20s_ease-in-out_infinite_reverse]" />
      </div>
    );
  }

  // The v2 homepage has no ambient orbs (its design page surface is opaque, specs/v2-revamp/home).
  if (pathname === "/") return null;

  // Blog keeps the 4-orb, all-warm-toned set the old homepage reference introduced
  // (TechGrit Homepage.dc.html lines 148-158).
  if (pathname?.startsWith("/insights/blog")) {
    return (
      <div key="home" aria-hidden="true" className="bg-ambient-orbs fixed inset-0 z-0 pointer-events-none">
        <span className="absolute -top-45 -right-35 h-155 w-155 rounded-full bg-overlay-orange-18 blur-[130px] animate-[tgorb_16s_ease-in-out_infinite]" />
        <span className="absolute top-[35%] -left-55 h-140 w-140 rounded-full bg-overlay-amber-light-10 blur-[140px] animate-[tgorb_20s_ease-in-out_infinite_reverse]" />
        <span className="absolute top-[60%] -right-40 h-130 w-130 rounded-full bg-overlay-orange-11 blur-[140px] animate-[tgorb_24s_ease-in-out_infinite_reverse]" />
        <span className="absolute -bottom-50 left-[38%] h-165 w-165 rounded-full bg-overlay-orange-13 blur-[150px] animate-[tgorb_22s_ease-in-out_infinite]" />
      </div>
    );
  }

  // Webinar's own reference-exact 2-orb set (TechGrit Webinar.dc.html lines 110-113) —
  // the shared default's 3rd (amber) orb has no reference equivalent here (v2.2 FR-030b).
  if (pathname === "/insights/webinar/") {
    return (
      <div key="webinar" aria-hidden="true" className="bg-ambient-orbs fixed inset-0 z-0 pointer-events-none">
        <span className="absolute -top-40 -right-30 h-140 w-140 rounded-full bg-overlay-orange blur-[120px] animate-[tgorb_16s_ease-in-out_infinite]" />
        <span className="absolute top-300 -left-45 h-130 w-130 rounded-full bg-overlay-blue-soft blur-[130px] animate-[tgorb_20s_ease-in-out_infinite_reverse]" />
      </div>
    );
  }

  // Contact is a v2 "light" page (design: lib/light-routes.ts → AmbientOrbs returns null). It draws
  // its own hero glow, so the site-wide orb layer must not paint behind it.
  if (pathname?.startsWith(ROUTES.contactUs)) return null;
  // Careers (listing + role pages) is a v2 "light" page too: the design draws no ambient orbs.
  if (pathname?.startsWith(ROUTES.careers)) return null;

  // Managed Services' own reference-exact 4-orb set (TechGrit Managed Services.dc.html lines
  // 141-146) — same geometry/opacities as the shared /what-we-do/ set below, but with a violet
  // second orb (matching that reference file exactly) instead of blue. Checked before the shared
  // /what-we-do/ branch so it matches first for this one route.
  // v2 AI-Accelerated Modernization is a flat light/dark surface with its own section glows — no orbs.
  // Software Product Engineering and Data & AI Engineering are v2 flat surfaces with their own section glows too.
  if (
    pathname?.startsWith("/what-we-do/ai-modernization") ||
    pathname?.startsWith("/what-we-do/software-product-engineering") ||
    pathname?.startsWith("/what-we-do/data-ai-engineering")
  )
    return null;
  // v2 Platform Engineering and Managed Services are flat surfaces with their own section glows — no orbs.
  if (pathname?.startsWith("/what-we-do/platform-engineering")) return null;
  if (pathname?.startsWith("/what-we-do/managed-services")) return null;

  if (pathname === "/what-we-do/managed-services/") {
    return (
      <div key="managed-services" aria-hidden="true" className="bg-ambient-orbs fixed inset-0 z-0 pointer-events-none">
        <span className="absolute -top-45 -right-35 h-155 w-155 rounded-full bg-overlay-orange-14 blur-[130px] animate-[tgorb_16s_ease-in-out_infinite]" />
        <span className="absolute top-[35%] -left-55 h-140 w-140 rounded-full bg-overlay-violet-10 blur-[140px] animate-[tgorb_20s_ease-in-out_infinite_reverse]" />
        <span className="absolute top-[60%] -right-40 h-130 w-130 rounded-full bg-overlay-orange-10 blur-[140px] animate-[tgorb_24s_ease-in-out_infinite_reverse]" />
        <span className="absolute -bottom-50 left-[38%] h-165 w-165 rounded-full bg-overlay-orange-11 blur-[150px] animate-[tgorb_22s_ease-in-out_infinite]" />
      </div>
    );
  }

  // Orbit AI Ecosystem's own reference-exact 4-orb set (TechGrit Orbit AI.dc.html lines 140-145) —
  // same top-right/mid-left/mid-right/bottom-center geometry as the sets below, but with its own
  // distinct opacities (0.12/0.02/0.10/0.11); the near-transparent second orb uses the closest
  // existing token (overlay-amber-04, 0.04) rather than adding a new 0.02 token for a barely
  // perceptible difference on a 140px-blurred orb.
  if (pathname?.startsWith("/how-we-work/")) {
    return (
      <div key="how-we-work" aria-hidden="true" className="bg-ambient-orbs fixed inset-0 z-0 pointer-events-none">
        <span className="absolute -top-45 -right-35 h-155 w-155 rounded-full bg-overlay-orange-12 blur-[130px] animate-[tgorb_16s_ease-in-out_infinite]" />
        <span className="absolute top-[35%] -left-55 h-140 w-140 rounded-full bg-overlay-amber-04 blur-[140px] animate-[tgorb_20s_ease-in-out_infinite_reverse]" />
        <span className="absolute top-[60%] -right-40 h-130 w-130 rounded-full bg-overlay-orange-10 blur-[140px] animate-[tgorb_24s_ease-in-out_infinite_reverse]" />
        <span className="absolute -bottom-50 left-[38%] h-165 w-165 rounded-full bg-overlay-orange-11 blur-[150px] animate-[tgorb_22s_ease-in-out_infinite]" />
      </div>
    );
  }

  // AI Strategy & Roadmap's own reference-exact 4-orb set (TechGrit AI Strategy.dc.html lines
  // 141-146) — same geometry as the shared /what-we-do/ set below, but with an amber second orb
  // (matching that reference file exactly) instead of blue. All four colors already exist as
  // named tokens (orange/amber-12/orange-10/orange-11) — no new token needed (TMS-86-ai-strategy-
  // and-roadmap; research.md §4). Checked before the generic /what-we-do/ branch so it matches
  // first for this one route.
  if (pathname === "/what-we-do/ai-strategy-roadmap/") {
    return (
      <div key="ai-strategy-roadmap" aria-hidden="true" className="bg-ambient-orbs fixed inset-0 z-0 pointer-events-none">
        <span className="absolute -top-45 -right-35 h-155 w-155 rounded-full bg-overlay-orange blur-[130px] animate-[tgorb_16s_ease-in-out_infinite]" />
        <span className="absolute top-[35%] -left-55 h-140 w-140 rounded-full bg-overlay-amber-12 blur-[140px] animate-[tgorb_20s_ease-in-out_infinite_reverse]" />
        <span className="absolute top-[60%] -right-40 h-130 w-130 rounded-full bg-overlay-orange-10 blur-[140px] animate-[tgorb_24s_ease-in-out_infinite_reverse]" />
        <span className="absolute -bottom-50 left-[38%] h-165 w-165 rounded-full bg-overlay-orange-11 blur-[150px] animate-[tgorb_22s_ease-in-out_infinite]" />
      </div>
    );
  }

  // AI-Accelerated Modernization's own reference-exact 4-orb set (TechGrit AI Modernization.dc.html
  // lines 141-146) — same geometry as the careers/about/services set below, but with a blue second
  // orb (matching that reference file exactly) instead of amber, and slightly different opacities.
  if (pathname?.startsWith("/what-we-do/")) {
    return (
      <div key="what-we-do" aria-hidden="true" className="bg-ambient-orbs fixed inset-0 z-0 pointer-events-none">
        <span className="absolute -top-45 -right-35 h-155 w-155 rounded-full bg-overlay-orange-14 blur-[130px] animate-[tgorb_16s_ease-in-out_infinite]" />
        <span className="absolute top-[35%] -left-55 h-140 w-140 rounded-full bg-overlay-blue-soft blur-[140px] animate-[tgorb_20s_ease-in-out_infinite_reverse]" />
        <span className="absolute top-[60%] -right-40 h-130 w-130 rounded-full bg-overlay-orange-10 blur-[140px] animate-[tgorb_24s_ease-in-out_infinite_reverse]" />
        <span className="absolute -bottom-50 left-[38%] h-165 w-165 rounded-full bg-overlay-orange-11 blur-[150px] animate-[tgorb_22s_ease-in-out_infinite]" />
      </div>
    );
  }

  // v2 About pages have no ambient orbs (design: the light About pages render none).
  if (pathname?.startsWith(ROUTES.about)) return null;

  // Services keeps the reference-defined 4-orb set
  // (`TechGrit Services.dc.html`: top-right/mid-left/mid-right/bottom-center orange-amber-orange-orange geometry).
  if (pathname?.startsWith("/services")) {
    const className = "bg-ambient-orbs-services";
    return (
      <div key={className} aria-hidden="true" className={`${className} fixed inset-0 z-0 pointer-events-none`}>
        <span className="absolute -top-45 -right-35 h-155 w-155 rounded-full bg-overlay-orange-18 blur-[130px] animate-[tgorb_16s_ease-in-out_infinite]" />
        <span className="absolute top-[35%] -left-55 h-140 w-140 rounded-full bg-overlay-amber-light-10 blur-[140px] animate-[tgorb_20s_ease-in-out_infinite_reverse]" />
        <span className="absolute top-[60%] -right-40 h-130 w-130 rounded-full bg-overlay-orange-11 blur-[140px] animate-[tgorb_24s_ease-in-out_infinite_reverse]" />
        <span className="absolute -bottom-50 left-[38%] h-165 w-165 rounded-full bg-overlay-orange-13 blur-[150px] animate-[tgorb_22s_ease-in-out_infinite]" />
      </div>
    );
  }

  return (
    <div key="default" aria-hidden="true" className="bg-ambient-orbs fixed inset-0 z-0 pointer-events-none">
      <span className="absolute -top-40 -right-30 h-140 w-140 rounded-full bg-overlay-orange blur-[120px] animate-[tgorb_16s_ease-in-out_infinite]" />
      <span className="absolute top-225 -left-45 h-130 w-130 rounded-full bg-overlay-blue-soft blur-[130px] animate-[tgorb_20s_ease-in-out_infinite_reverse]" />
      <span className="absolute -bottom-40 left-[40%] h-150 w-150 rounded-full bg-overlay-amber-09 blur-[140px] animate-[tgorb_22s_ease-in-out_infinite]" />
    </div>
  );
}
