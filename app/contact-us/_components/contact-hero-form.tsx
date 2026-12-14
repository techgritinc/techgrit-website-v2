"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import PageHero from "@/components/ui/PageHero";
import { ArrowForwardIcon, ArrowUpRightIcon, CheckCircleFillIcon } from "@/components/ui/icons";
import { submitFormSubmission } from "@/cms/api/form-submissions";
import { validateName, validateEmail, validateCompany, validateProjectInfo } from "@/lib/validations";
import type { BookCallBannerSection, ContactFormSection, ContactHeroSection } from "@/cms/types/contact-types";

// v2 light Contact hero (design: app/contact-us/_light/ContactForm.tsx): copy + contact details
// on the left, form panel on the right from xl. Fields, validation and submission are unchanged;
// only the presentation moved to the v2 language. Icons are CMS images (re-tinted for light by
// .tg-icon), not the design's library glyphs.
const LABEL = "mb-1.5 block text-[14px] font-medium leading-5 text-primary";
const ERROR = "tg-caption m-0 mt-1.5 text-error-warm";

export default function ContactHeroForm({
  hero,
  form,
  bookCall,
}: {
  hero: ContactHeroSection;
  form: ContactFormSection;
  bookCall?: BookCallBannerSection;
}) {
  const [topic, setTopic] = useState(form.inquiryOptions[0]?.title ?? "");
  const [values, setValues] = useState<Record<number, string>>({});
  const [errors, setErrors] = useState<Record<number, string | null>>({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState<string | null>(null);

  const single = form.fields.filter((f) => !f.multiline);
  const multi = form.fields.filter((f) => f.multiline);
  const firstName = (values[single[0]?.order ?? -1] ?? "").trim().split(" ")[0];

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFail(null);
    const [nameF, emailF, companyF] = single;
    const projectF = multi[0];
    const fail1 = (order: number, msg: string) => setErrors({ [order]: msg });

    const name = validateName("Name").safeParse((values[nameF?.order ?? -1] ?? "").trim());
    if (!name.success) return fail1(nameF.order, name.error.issues[0].message);
    const email = validateEmail.safeParse((values[emailF?.order ?? -1] ?? "").trim());
    if (!email.success) return fail1(emailF.order, email.error.issues[0].message);
    // Company stays optional — only validated (for length) when the visitor fills it in.
    let company: string | undefined;
    const rawCompany = companyF ? (values[companyF.order] ?? "").trim() : "";
    if (companyF && rawCompany) {
      const c = validateCompany().safeParse(rawCompany);
      if (!c.success) return fail1(companyF.order, c.error.issues[0].message);
      company = c.data;
    }
    const project = validateProjectInfo.safeParse((values[projectF?.order ?? -1] ?? "").trim());
    if (!project.success) return fail1(projectF.order, project.error.issues[0].message);

    setErrors({});
    setBusy(true);
    const r = await submitFormSubmission({
      name: name.data,
      email: email.data,
      company,
      projectInfo: project.data,
      inquiryOptions: [topic],
      category: "contact",
    });
    setBusy(false);
    if (!r.ok) return setFail("Something went wrong. Please try again.");
    setSent(true);
  }

  const set = (order: number, v: string) => {
    setValues((p) => ({ ...p, [order]: v }));
    setErrors((p) => ({ ...p, [order]: null }));
  };

  const field = (f: (typeof form.fields)[number], required: boolean) => (
    <FormField
      key={f.order}
      label={f.label}
      hideLabel={false}
      labelClassName={LABEL}
      errorClassName={ERROR}
      inputBaseClassName="tg-ins-input"
      containerClassName="flex min-w-0 flex-col"
      type={f.multiline ? undefined : /mail/i.test(f.label) ? "email" : "text"}
      multiline={f.multiline}
      rows={3}
      inputClassName={f.multiline ? "min-h-[88px] resize-y" : undefined}
      required={required}
      optional={!required}
      placeholder={f.placeholder}
      value={values[f.order] ?? ""}
      onChange={(e) => set(f.order, e.target.value)}
      error={errors[f.order]}
    />
  );

  // Contact details + the "skip the form" call-booking card (secondary text link — the form
  // submit is the page's one primary button).
  const info = (
    <div className="flex w-full max-w-[560px] flex-col gap-6">
      <ul className="m-0 flex list-none flex-col gap-4 p-0">
        {hero.contactDetails.map((d) => {
          const inner = (
            <>
              <span className="tg-chipico">
                {d.icon && <Image className="tg-cms-icon tg-cms-icon-accent" src={d.icon.url} alt={d.icon.alt} width={24} height={24} />}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="tg-caption text-muted">{d.label}</span>
                <span className="break-words text-[18px] font-medium leading-6 text-primary">{d.value}</span>
              </span>
            </>
          );
          return (
            <li key={d.order}>
              {d.href ? (
                <a href={d.href} className="flex items-center gap-4 no-underline transition-opacity hover:opacity-80">
                  {inner}
                </a>
              ) : (
                <div className="flex items-center gap-4">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
      {bookCall && (
        <div className="tg-feat flex flex-col gap-2 p-5">
          <p className="tg-eyebrow tg-grad-text relative z-[1] m-0 inline-flex items-center gap-2">
            {bookCall.icon && <Image className="tg-cms-icon tg-cms-icon-accent" src={bookCall.icon.url} alt={bookCall.icon.alt} width={18} height={18} />}
            {bookCall.title}
          </p>
          <p className="relative z-[1] m-0 text-body-fluid leading-[1.55] text-primary">{bookCall.subtitle}</p>
          {/* Placeholder target only when the CMS has no real ctaLink; no scheduling widget is embedded. */}
          <Link href={bookCall.ctaLink || "#"} target="_blank" rel="noopener noreferrer" className="tg-btn-text relative z-[1] w-fit">
            <span>{bookCall.ctaLabel}</span>
            <ArrowUpRightIcon />
          </Link>
        </div>
      )}
    </div>
  );

  const panel = (
    <div className="tg-panel p-5 sm:p-7">
      {sent ? (
        <div role="status" className="relative z-[1] flex flex-col items-start gap-4 py-6">
          <CheckCircleFillIcon fill="url(#tg-grad-deep)" />
          <h3 className="m-0 text-[28px] font-semibold leading-9 text-primary">Message sent.</h3>
          <p className="m-0 text-body-fluid leading-[1.55] text-secondary">
            Thanks{firstName ? `, ${firstName}` : ""} — we&apos;ve received your note and will reply within one business day.
          </p>
          <button
            type="button"
            className="tg-btn-text"
            onClick={() => {
              setSent(false);
              setValues({});
              setErrors({});
            }}
          >
            <span>Send another</span>
            <ArrowForwardIcon aria-hidden />
          </button>
        </div>
      ) : (
        <div className="relative z-[1] flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            <p className="tg-mono-label m-0 text-muted">{form.inquiryLabel}</p>
            <div role="group" aria-label={form.inquiryLabel} className="flex flex-wrap gap-2">
              {form.inquiryOptions.map((o) => (
                <button key={o.order} type="button" className="tg-chip" aria-pressed={topic === o.title} onClick={() => setTopic(o.title)}>
                  {o.title}
                </button>
              ))}
            </div>
          </div>
          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{single.slice(0, 2).map((f) => field(f, true))}</div>
            {single.slice(2).map((f) => field(f, false))}
            {multi.map((f) => field(f, true))}
            {fail && (
              <p role="alert" className="tg-caption m-0 text-error-warm">
                {fail}
              </p>
            )}
            <Button type="submit" gradient="v2" size="md" disabled={busy} className="w-full leading-6">
              {form.submitLabel}
              <ArrowForwardIcon />
            </Button>
            <p className="tg-caption m-0 text-center text-muted">{form.disclaimer}</p>
          </form>
        </div>
      )}
    </div>
  );

  return (
    <PageHero
      fit
      eyebrow={hero.badgeLabel}
      title={hero.title}
      highlight={hero.titleHighlight}
      lede={hero.subtitle}
      aside={
        <div id="form" className="scroll-mt-28">
          {panel}
        </div>
      }
    >
      {info}
    </PageHero>
  );
}
