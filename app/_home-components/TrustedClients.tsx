import type { TrustedClientsData } from "@/cms/api/home/trusted-clients";

// S2 · Client logos marquee (design: app/_home-light/TrustedClients.tsx). Logos render greyscale at
// 55%, full colour on hover; the track pauses on hover.
// Logos and their display heights come from the CMS TrustedClients block (cms/api/home/trusted-clients.ts).
export default function TrustedClients({ data }: { data?: TrustedClientsData }) {
  const logos = (data?.logos ?? []).filter((l) => l.src);
  if (!logos.length) return null;

  // Four copies: the track loops by -50%, and two sets keep a wide screen covered.
  const row = (suffix: string) =>
    logos.map((logo) => (
      <div
        key={`${logo.id}${suffix}`}
        className="flex h-12 min-w-[120px] items-center justify-center rounded-10 px-4"
        aria-hidden={suffix ? true : undefined}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo.src!} alt={suffix ? "" : logo.alt} className="tg-client-logo w-auto" style={{ height: logo.height }} />
      </div>
    ));

  return (
    <section
      aria-label="Trusted by our clients"
      data-tg="fade"
      className="flex flex-col items-start gap-4 border-y border-border bg-ink px-(--container-padding) py-6 sm:flex-row sm:items-center sm:gap-12 sm:py-9"
    >
      <p className="tg-eyebrow shrink-0 text-muted">
        Trusted by <br className="hidden sm:inline" />
        our clients
      </p>
      <div className="tg-marquee w-full min-w-0 sm:flex-1">
        <div className="tg-marquee-track">
          {row("")}
          {row("-b")}
          {row("-dup")}
          {row("-dup-b")}
        </div>
      </div>
    </section>
  );
}
