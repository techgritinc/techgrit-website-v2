"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";
import { ArrowRightIcon, CheckCircleFillIcon } from "@/components/ui/icons";
import { submitFormSubmission } from "@/cms/api/form-submissions";
import { validateEmail, validateName } from "@/lib/validations";

type Props = {
  category: string;
  cta: string;
  placeholder: string;
  success: string;
  /** Renders a name field when set. */
  namePlaceholder?: string;
  helper?: string;
};

/**
 * Subscribe form (v2): email (and optional name) with the existing validation + submission. Used bare in the Webinar
 * hero and inside {@link SubscribePanel}. Replaces three near-identical forms.
 */
export function SubscribeForm({ category, cta, placeholder, success, namePlaceholder, helper }: Props) {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [err, setErr] = useState<{ name?: string; email?: string }>({});
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const f = new FormData(el);
    let name: string | undefined;
    if (namePlaceholder) {
      const n = validateName("Name").safeParse(String(f.get("name") ?? ""));
      if (!n.success) return setErr({ name: n.error.issues[0].message });
      name = n.data;
    }
    const m = validateEmail.safeParse(String(f.get("email") ?? ""));
    if (!m.success) return setErr({ email: m.error.issues[0].message });
    setBusy(true);
    const r = await submitFormSubmission({ ...(name ? { name } : {}), email: m.data, category });
    setBusy(false);
    if (!r.ok) return setErr({ email: "Something went wrong. Please try again." });
    setErr({});
    setStatus("success");
    el.reset();
  }

  return (
    <div className="flex w-full flex-col gap-3">
      {status === "success" ? (
        <div role="status" className="flex items-center gap-3 rounded-2xl border border-border-14 bg-ink-card px-5 py-4">
          <CheckCircleFillIcon width={24} height={24} fill="url(#tg-grad-deep)" className="shrink-0" />
          <span className="text-sm font-medium leading-6 text-primary">{success}</span>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
          {namePlaceholder && (
            <div className="flex min-w-0 flex-col gap-1 sm:flex-1 sm:basis-[200px]">
              <label htmlFor={`${category}-name`} className="sr-only">
                Name
              </label>
              <input id={`${category}-name`} name="name" type="text" autoComplete="name" className="tg-ins-input" placeholder={namePlaceholder} aria-invalid={!!err.name} onChange={() => setErr({})} />
              {err.name && (
                <p role="alert" className="tg-caption m-0 text-error-warm">
                  {err.name}
                </p>
              )}
            </div>
          )}
          <div className="flex min-w-0 flex-col gap-1 sm:flex-1 sm:basis-[220px]">
            <label htmlFor={`${category}-email`} className="sr-only">
              Email
            </label>
            <input id={`${category}-email`} name="email" type="email" autoComplete="email" className="tg-ins-input" placeholder={placeholder} aria-invalid={!!err.email} onChange={() => setErr({})} />
            {err.email && (
              <p role="alert" className="tg-caption m-0 text-error-warm">
                {err.email}
              </p>
            )}
          </div>
          <Button type="submit" size="lg" gradient="v2" disabled={busy} className="!leading-6 justify-center self-start disabled:opacity-60">
            {cta}
            <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
          </Button>
        </form>
      )}
      {helper && status !== "success" && <p className="tg-caption m-0 text-muted">{helper}</p>}
    </div>
  );
}

/** Subscribe panel (v2): heading + copy left, form right, in the closing-card look. */
export function SubscribePanel({ category, heading, copy, cta, placeholder, namePlaceholder, helper, success }: Props & { heading: string; copy?: string }) {
  return (
    <section className="px-(--container-padding) pb-[36px] pt-[24px] lg:pb-[96px]">
      <div data-tg="settle" className="relative flex flex-col gap-6 overflow-hidden rounded-40 border border-border-orange-35 bg-raised p-5 sm:p-12 lg:flex-row lg:items-center lg:gap-16 lg:p-14">
        <span aria-hidden="true" className="tg-cta-glow" />
        <div className="relative z-[1] flex min-w-0 flex-1 flex-col gap-4">
          <h2 className="m-0 max-w-[640px] text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">{heading}</h2>
          {copy && <p className="m-0 max-w-[560px] text-body-fluid leading-[1.55] text-secondary">{copy}</p>}
        </div>
        <div className="relative z-[1] flex w-full flex-col gap-3 lg:w-[480px] lg:shrink-0">
          <SubscribeForm category={category} cta={cta} placeholder={placeholder} namePlaceholder={namePlaceholder} helper={helper} success={success} />
        </div>
      </div>
    </section>
  );
}
