import Link from "next/link";
import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/icons";

type Action = { label: string; href: string };

/**
 * Hero actions (v2): gradient primary button + optional second action. The secondary renders only when the CMS supplies a label.
 * `secondaryStyle` picks how it looks: an underlined text link (About, Industries — default) or a ghost button (How We Work, What We Do heroes).
 */
export function HeroActions({ primary, secondary, secondaryStyle = "link" }: { primary: Action; secondary?: Action; secondaryStyle?: "link" | "button" }) {
  return (
    <div className={`flex flex-wrap ${secondaryStyle === "button" ? "items-start gap-4" : "items-center gap-x-8 gap-y-4"}`}>
      <Button href={primary.href} variant="primary" size="hero" gradient="v2" className="!leading-6 justify-center max-tg-sm:!px-4">
        {primary.label}
        <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
      </Button>
      {secondary &&
        secondary.label &&
        (secondaryStyle === "button" ? (
          <Button href={secondary.href} variant="ghost" size="hero" className="!leading-6 justify-center max-tg-sm:!px-4">
            {secondary.label}
            <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
          </Button>
        ) : (
          <Link href={secondary.href} className="tg-btn-text">
            <span>{secondary.label}</span>
            <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
          </Link>
        ))}
    </div>
  );
}
