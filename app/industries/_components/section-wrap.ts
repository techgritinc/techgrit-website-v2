/** Section shell shared by the v2 Industries sections: optional tinted band, anchor offset, v2 vertical rhythm. */
export const sectionWrap = (alt?: boolean) =>
  `${alt ? "tg-band " : ""}scroll-mt-24 px-(--container-padding) py-[32px] lg:py-[120px]`;

/** Staggered child-reveal delay (used with the `tg-rv` class inside a `data-tg` wrapper). */
export const rv = (i: number, step = 70) => ({ ["--tg-d" as string]: `${i * step}ms` });

export const H3 = "m-0 font-heading-calibri tracking-[-0.02em] font-semibold text-primary";
