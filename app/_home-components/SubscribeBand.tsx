"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { ArrowRightIcon, CheckCircleIcon, MailIcon } from "@/components/ui/icons";
import type { NewsletterData } from "@/cms/api/home/newsletter";
import { submitFormSubmission } from "@/cms/api/form-submissions";
import { validateEmail, validateName } from "@/lib/validations";
import Button from "@/components/ui/Button";
import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";

// S9 · Webinars + newsletter (design: app/_home-light/Newsletter.tsx). Copy on the left, sign-up card
// on the right. Field focus = 1.5px orange border + soft ring. Submission unchanged (category "webinar").
export default function SubscribeBand({ data }: { data: NewsletterData }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  // A leading count ("15+ webinars…") renders in the gradient.
  const lead = data.sectionTitle.match(/^(\d+\+?)\s+(.*)$/);
  const [nameLabel, emailLabel] = data.fields.map((f) => f.placeholder);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNameError(null);
    setEmailError(null);
    const n = validateName("Name").safeParse(name);
    if (!n.success) return setNameError(n.error.issues[0].message);
    const m = validateEmail.safeParse(email);
    if (!m.success) return setEmailError(m.error.issues[0].message);
    setBusy(true);
    const res = await submitFormSubmission({ name: n.data, email: m.data, category: "webinar" });
    setBusy(false);
    if (!res.ok) return setEmailError("Please try again.");
    setDone(true);
  }

  return (
    <section id="webinars" className="flex scroll-mt-[90px] flex-col gap-7 px-(--container-padding) py-10 sm:py-12 lg:flex-row lg:items-center lg:gap-20 lg:py-[120px]">
      <div className="flex w-full min-w-0 flex-col items-start gap-5 lg:flex-1 lg:gap-6">
        {data.tagline && <HomeEyebrow>{data.tagline}</HomeEyebrow>}
        <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
          {lead ? (
            <>
              <span className="tg-grad-text">{lead[1]}</span> {lead[2]}
            </>
          ) : (
            data.sectionTitle
          )}
        </h2>
        <p data-tg="rise" style={tgDelay(160)} className="tg-body text-secondary">
          {data.sectionSubtitle}
        </p>
      </div>

      <div
        data-tg="settle"
        className="tg-news-card flex w-full shrink-0 flex-col items-start gap-5 rounded-[24px] border border-border-14 bg-raised p-6 sm:rounded-28 sm:p-10 lg:w-[560px]"
      >
        <MailIcon width={32} height={32} strokeWidth={1.6} stroke="url(#tg-grad-deep)" />
        <h3 className="tg-h3">{data.title}</h3>
        {data.subtitle && <p className="tg-body-s text-secondary">{data.subtitle}</p>}
        {done ? (
          <div role="status" className="flex w-full items-center gap-3 rounded-xl border border-overlay-orange-35 bg-overlay-orange-08 px-5 py-4">
            <CheckCircleIcon width={24} height={24} stroke="url(#tg-grad-deep)" />
            <span className="tg-h5">Thanks for submitting!</span>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="flex w-full flex-col gap-5">
            <label className="flex flex-col gap-2">
              <span className="tg-caption text-secondary">{nameLabel}</span>
              <input
                className="tg-input"
                name="name"
                type="text"
                autoComplete="name"
                placeholder={nameLabel}
                value={name}
                aria-invalid={!!nameError}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
              />
              {nameError && (
                <span role="alert" className="tg-caption text-error-input">
                  {nameError}
                </span>
              )}
            </label>
            <label className="flex flex-col gap-2">
              <span className="tg-caption text-secondary">{emailLabel}</span>
              <input
                className="tg-input"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={emailLabel}
                value={email}
                aria-invalid={!!emailError}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              />
              {emailError && (
                <span role="alert" className="tg-caption text-error-input">
                  {emailError}
                </span>
              )}
            </label>
            <Button type="submit" disabled={busy} size="md" className="w-full !bg-brand-70 !leading-6 disabled:!opacity-60">
              {data.ctaLabel}
              <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
