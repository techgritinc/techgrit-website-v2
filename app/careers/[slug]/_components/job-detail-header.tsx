"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import { ArrowRightIcon } from "@/components/ui/icons";
import { ApplicationDialog } from "../../_components/application-dialog";
import type { ApplicationFormContent } from "@/cms/types/careers-types";
import type { JobDetailHeaderContent } from "@/cms/types/job-detail-types";

/** Role hero (v2): badge, title, meta pills (CMS per-job icons), Apply (opens the dialog) + CMS-labelled back link (`backLinkLabel`). */
export function JobDetailHeader({
  header,
  applicationForm,
  roleSlug,
}: {
  header: JobDetailHeaderContent;
  applicationForm: ApplicationFormContent;
  roleSlug: string;
}) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const meta = [
    { icon: header.jobTypeIcon, text: header.jobType },
    { icon: header.locationIcon, text: header.location },
    { icon: header.calendarIcon, text: `${header.publishedDateLabel}: ${header.publishedDate}` },
  ];

  return (
    <>
      <PageHero eyebrow={header.badgeLabel} title={header.title}>
        <div className="flex flex-col gap-6 md:gap-8">
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {meta.map(({ icon, text }) => (
              <li key={text} className="tg-status">
                {icon && <Image className="tg-icon" src={icon.url} alt="" width={16} height={16} />}
                {text}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button variant="primary" size="hero" gradient="v2" className="!leading-6 justify-center" onClick={() => setIsDialogOpen(true)}>
              {header.ctaLabel}
              <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
            </Button>
            {header.backLinkLabel && (
              <Link href="/careers/#roles" className="tg-btn-text">
                <ArrowRightIcon width={16} height={16} strokeWidth={1.8} className="rotate-180" />
                <span>{header.backLinkLabel}</span>
              </Link>
            )}
          </div>
        </div>
      </PageHero>
      <ApplicationDialog
        isOpen={isDialogOpen}
        context={{ mode: "role", roleSlug, roleTitle: header.title }}
        content={applicationForm}
        onClose={() => setIsDialogOpen(false)}
      />
    </>
  );
}
