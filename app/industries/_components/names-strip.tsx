/** Integrations strip (v2): small eyebrow label above a plain row of partner names. Design: industries/_light Sections `NamesStrip`. */
export function NamesStrip({ label, names }: { label: string; names: string[] }) {
  if (!names.length) return null;
  return (
    <section className="px-(--container-padding) pb-[32px] lg:pb-[96px]">
      <p data-tg="fade" className="tg-eyebrow m-0 mb-5 text-muted">
        {label}
      </p>
      <ul data-tg="fade" className="m-0 flex list-none flex-wrap gap-x-8 gap-y-3 p-0">
        {names.map((n) => (
          <li key={n} className="text-[18px] font-medium leading-6 text-secondary">
            {n}
          </li>
        ))}
      </ul>
    </section>
  );
}
