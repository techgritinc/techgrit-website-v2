import { sectionWrap } from "./section-wrap";

/** Pull quote (v2). */
export function Quote({ quote, citation, alt }: { quote: string; citation?: string; alt?: boolean }) {
  return (
    <section className={sectionWrap(alt)}>
      <figure className="tg-panel m-0 mx-auto flex max-w-[960px] flex-col gap-6 p-8 sm:p-12">
        <blockquote data-tg="rise" className="relative z-[1] m-0 text-[22px] font-medium leading-[32px] tracking-[-0.3px] text-primary sm:text-[28px] sm:leading-[40px]">
          {quote}
        </blockquote>
        {citation && (
          <figcaption data-tg="rise" style={{ ["--tg-d" as string]: "120ms" }} className="tg-eyebrow tg-grad-text relative z-[1]">
            {citation}
          </figcaption>
        )}
      </figure>
    </section>
  );
}
