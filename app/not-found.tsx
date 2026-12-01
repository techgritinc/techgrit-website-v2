import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { ROUTES } from "@/lib/routes";

// v2 404: centered stack from the design's not-found page, themed through the shared tokens
// so it follows the light/dark toggle like every other page.
export default function NotFound() {
  return (
    <section className="relative flex flex-1 items-center justify-center px-(--container-padding) pt-[72px] pb-[72px] text-center">
      <div className="mx-auto flex max-w-[640px] flex-col items-center">
        <p
          data-rise
          aria-hidden="true"
          style={{ animationDelay: ".12s" }}
          className="m-0 bg-cta-eyebrow bg-clip-text text-[clamp(96px,16vw,168px)] leading-[0.95] font-bold tracking-[-0.04em] text-transparent"
        >
          404
        </p>

        <h1
          data-rise
          style={{ animationDelay: ".2s" }}
          className="mt-5 mb-0 text-[clamp(28px,3.4vw,40px)] leading-[1.15] font-semibold tracking-[-0.02em] text-primary"
        >
          <span className="sr-only">404 · </span>We can&apos;t find that page.
        </h1>

        <p data-rise style={{ animationDelay: ".28s" }} className="mx-auto mt-4 mb-0 max-w-[460px] text-[18px] leading-[1.6] text-secondary">
          The page you&apos;re looking for may have been moved, renamed, or never existed. Let&apos;s get you back on track.
        </p>

        <div data-rise style={{ animationDelay: ".36s" }} className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <Button href="/" variant="primary" size="hero" className="!bg-brand-70 !text-[18px] !leading-6">
            Back to home
            <ArrowRightIcon width={18} height={18} aria-hidden />
          </Button>
          <Button href={ROUTES.contactUs} variant="ghost" size="hero" className="!text-[18px] !leading-6">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}
