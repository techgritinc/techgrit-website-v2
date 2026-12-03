import { Statement } from "@/components/ui/Statement";
import { ReqColumns } from "@/components/ui/ReqColumns";
import type { ChallengesSection } from "@/cms/types/orbit-ai-ecosystem-types";

const pad = (n: number) => String(n).padStart(2, "0");
const paras = (s: string) =>
  s
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

/**
 * Why OrbitAI exists (v2 "principle" pattern; design: orbit-ai-ecosystem/_light/Sections.tsx `Opportunity`): the CMS title as the big statement, the CMS
 * paragraphs as lede / emphasised line / body, and the CMS "stages" (title + description) as numbered hairline-topped columns. Eyebrow is CMS, shown when entered.
 */
export function OrbitAiOpportunity({ section }: { section: ChallengesSection }) {
  const [lede, sweep, ...more] = paras(section.subtitle);

  return (
    <Statement eyebrow={section.eyebrow} title={section.title} lede={lede} sweep={sweep} more={more} ruled tight>
      {section.chips.length > 0 && (
        <ReqColumns ordered cols={4} items={section.chips.map((c, i) => ({ id: c.id, title: c.label, description: c.description, number: pad(i + 1) }))} />
      )}
    </Statement>
  );
}
