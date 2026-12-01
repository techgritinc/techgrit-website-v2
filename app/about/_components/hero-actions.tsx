import Link from "next/link";
import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/icons";

type Action = { label: string; href: string };

/** About hero actions (v2): gradient primary button + optional underlined text link. The secondary renders only when the CMS supplies a label. */
export function HeroActions({ primary, secondary }: { primary: Action; secondary?: Action }) {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
      <Button href={primary.href} variant="primary" size="hero" gradient="v2" className="!leading-6 justify-center">
        {primary.label}
        <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
      </Button>
      {secondary && secondary.label && (
        <Link href={secondary.href} className="tg-btn-text">
          <span>{secondary.label}</span>
          <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
        </Link>
      )}
    </div>
  );
}
