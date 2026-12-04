import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWebinarData } from "@/cms/api/insights/webinar";
import { ClosingCta } from "@/components/ui/closing-cta";
import MotionShell from "@/components/ui/MotionShell";
import PageHero from "@/components/ui/PageHero";
import { withSource } from "@/lib/routes";
import { SubscribeForm, SubscribePanel } from "../_components/subscribe-form";
import { LatestSession, SessionCard } from "./_components/session-cards";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getWebinarData();
  if (!content) return {};
  return { title: content.seo.metaTitle, description: content.seo.metaDescription };
}

// v2 light Webinar page: centred hero with the subscribe form, the latest session large, the other sessions in a grid
// (thumbnails come from each recording's YouTube link), a subscribe panel, closing CTA. The upcoming-webinar strip and
// the hero collage are not part of the design.
export default async function WebinarPage() {
  const content = await getWebinarData();
  if (!content) notFound();
  const { hero, subscribePanel: sp, ctaBanner: cta } = content;
  const [latest, ...rest] = content.releasedSessions;

  return (
    <MotionShell>
      {hero && (
        <PageHero centered eyebrow={hero.badgeLabel} title={hero.heading} highlight={hero.headingHighlight} lede={hero.lead}>
          <div className="w-full max-w-[560px]">
            <SubscribeForm category="webinar" cta={hero.formCtaLabel} placeholder={hero.formPlaceholder} namePlaceholder={hero.namePlaceholder} success={hero.successText} />
          </div>
        </PageHero>
      )}
      {latest && <LatestSession s={latest} />}
      {rest.length > 0 && (
        <section className="px-(--container-padding) pb-[36px] pt-8 lg:pb-[96px]">
          {content.sessionsHeading && (
            <h2 data-tg="rise" className="m-0 mb-10 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">
              {content.sessionsHeading}
            </h2>
          )}
          <div data-tg="fade" className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {rest.map((s, i) => (
              <SessionCard key={s.id} s={s} i={i} />
            ))}
          </div>
        </section>
      )}
      {sp && <SubscribePanel category="webinar" heading={sp.heading} copy={sp.copy} cta={sp.ctaLabel} placeholder={sp.formPlaceholder} namePlaceholder={sp.namePlaceholder} success={sp.successText} />}
      {cta && (
        <ClosingCta
          section={{
            eyebrow: cta.badgeLabel ?? undefined,
            title: cta.heading,
            description: cta.subtitle,
            ctaLabel: cta.ctaLabel,
            ctaLink: withSource(cta.ctaHref, "webinar"),
          }}
        />
      )}
    </MotionShell>
  );
}
