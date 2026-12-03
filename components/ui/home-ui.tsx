import type { CSSProperties, ReactNode } from "react";
import Button from "@/components/ui/Button";
import CtaLabel from "@/components/ui/CtaLabel";
import { ArrowForwardIcon, ArrowRightIcon } from "@/components/ui/icons";

/** Stagger delay for a `data-tg` reveal (consumed by the home motion CSS as --tg-d). */
export const tgDelay = (ms: number) => ({ "--tg-d": `${ms}ms` }) as CSSProperties;

/** Gradient eyebrow above a section heading (design .hl-eyebrow .hl-grad-text). */
export function HomeEyebrow({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <p data-tg="rise-sm" style={style} className={`tg-eyebrow tg-grad-text ${className}`}>
      {children}
    </p>
  );
}

/** Primary / secondary CTA (design .hl-btn-primary / .hl-btn-secondary) on the shared Button. */
export function HomeButton({
  href,
  label,
  variant = "primary",
  arrow = "stroke",
  shortLabel = false,
}: {
  href: string;
  label: ReactNode;
  variant?: "primary" | "ghost";
  /** "phosphor" = the design's filled Phosphor arrow (service pages); "stroke" = the original line arrow. */
  arrow?: "stroke" | "phosphor";
  /** Opt-in: a long text label swaps to a short phone variant below 560px (see CtaLabel). Ignored for non-string labels. */
  shortLabel?: boolean;
}) {
  return (
    <Button
      href={href}
      variant={variant}
      size="md"
      className={`!leading-6 max-sm:flex max-sm:w-full max-sm:self-stretch max-sm:!px-4 ${variant === "primary" ? "!bg-brand-70" : "hover:!bg-ghost"}`}
    >
      {shortLabel && typeof label === "string" ? <CtaLabel text={label} /> : label}
      {arrow === "phosphor" ? <ArrowForwardIcon className="shrink-0" /> : <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />}
    </Button>
  );
}

/** Gradient text link with an arrow ("View all…", "Explore…"). */
export function HomeGradLink({
  href,
  label,
  sizeClass = "text-sm sm:text-base",
  style,
  arrow = "stroke",
}: {
  href: string;
  label: string;
  /** Industries scales 16 -> 18px; the "View all" links are 18px throughout. */
  sizeClass?: string;
  style?: CSSProperties;
  arrow?: "stroke" | "phosphor";
}) {
  return (
    <a href={href} data-tg="rise" style={style} className={`tg-grad-link inline-flex items-center gap-2 font-semibold leading-6 ${sizeClass}`}>
      <span className="tg-grad-text">{label}</span>
      {arrow === "phosphor" ? (
        <ArrowForwardIcon fill="url(#tg-grad-deep-fill)" />
      ) : (
        <ArrowRightIcon width={16} height={16} strokeWidth={1.8} stroke="url(#tg-grad-deep)" />
      )}
    </a>
  );
}
