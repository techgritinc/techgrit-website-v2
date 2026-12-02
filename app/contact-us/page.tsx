import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContactPageContent } from "@/cms/api/contact";
import MotionShell from "@/components/ui/MotionShell";
import ContactHeroForm from "./_components/contact-hero-form";
import NextSteps from "./_components/next-steps";
import type {
  BookCallBannerSection,
  ContactFormSection,
  ContactHeroSection,
  NextStepsSection,
} from "@/cms/types/contact-types";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContactPageContent();
  if (!content) return {};
  return { title: content.seo.metaTitle, description: content.seo.metaDescription };
}

// v2 light Contact page: hero (copy + contact details left, form panel right from xl),
// then the "what happens next" columns.
export default async function ContactPage() {
  const content = await getContactPageContent();
  if (!content) notFound();

  const hero = content.sections.find((section): section is ContactHeroSection => section?.type === "contactHero");
  const form = content.sections.find((section): section is ContactFormSection => section?.type === "contactForm");
  const bookCall = content.sections.find((section): section is BookCallBannerSection => section?.type === "bookCallBanner");
  const nextSteps = content.sections.find((section): section is NextStepsSection => section?.type === "nextSteps");

  if (!hero || !form) notFound();

  return (
    <MotionShell>
      <ContactHeroForm hero={hero} form={form} bookCall={bookCall} />
      {nextSteps && <NextSteps section={nextSteps} />}
    </MotionShell>
  );
}
