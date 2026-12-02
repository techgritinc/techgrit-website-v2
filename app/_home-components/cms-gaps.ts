// TEMPORARY — homepage content the v2 design needs that the CMS does not supply yet
// (specs/v2-revamp/home, CMS data parts A/B). Every entry here is replaced by a CMS field later in
// this PR; when the CMS value exists it wins, and this file is deleted once all are wired.

import type { HeroVisualSources } from "@/cms/api/home/hero";

/** Temporary fallback for the Hero Visual group (Strapi: Hero -> Hero Visuals) until its files are published:
 * one light/dark pair used at every size. HeroVisual sizes its box to whichever file loads. */
const HERO_FALLBACK = { light: "/assets/hero/home-hero-tracker-light.webm", dark: "/assets/hero/home-hero-tracker-dark.webm" };
export const HERO_VISUAL: HeroVisualSources = { mobile: HERO_FALLBACK, tablet: HERO_FALLBACK, desktop: HERO_FALLBACK };

/** Fallback for the OrbitAI animation (Strapi: DeliveryEngine -> Orbit Video Light / Dark) until it is published: a still of the
 * design's orbit at rest, one per theme (transparent PNG, 896x896 @2x of the 448px drawing). */
export const ORBIT_FALLBACK = { light: "/assets/home/orbit-fallback-light.png", dark: "/assets/home/orbit-fallback-dark.png" };
