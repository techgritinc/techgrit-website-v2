import Link from "next/link";
import type { StrapiBlocksContent, StrapiBlocksInline } from "@/cms/types/strapi-common";

// Renders Strapi's Blocks rich-text format (a JSON tree, not a plain string). Only the node/
// mark shapes actually present in the live CMS content are handled — unordered/ordered lists,
// paragraphs, bold text, and inline links — matching cms/types/strapi-common.ts's
// StrapiBlocksNode union. A future node or mark type not handled here is skipped rather
// than throwing.
function BlockInline({ node, article }: { node: StrapiBlocksInline; article?: boolean }) {
  // An inline link carries its own text children; without this branch the whole anchor
  // (e.g. a mid-sentence "Contact TechGrit") would silently render as nothing.
  if (node.type === "link") {
    return (
      <Link href={node.url} className={article ? "text-primary underline decoration-orange underline-offset-[3px]" : "text-amber-light underline underline-offset-2"}>
        {node.children.map((text, textIndex) => (
          <BlockInline key={textIndex} node={text} article={article} />
        ))}
      </Link>
    );
  }

  // Explicit text-primary rather than inheriting the parent paragraph's text-secondary:
  // a bold mark is CMS authors' way of marking a sub-heading-like emphasis (e.g. "1.
  // Fragmented Workflows", "Move 1: Reframe the Problem..."), and it should read at the
  // same full-white weight as every other heading-level text in the app (h1-h6's base
  // color, and NarrativeFeatureRow's feature-title h3), not the dimmer body-text tone.
  return node.bold ? (
    <strong className="text-primary">{node.text}</strong>
  ) : (
    <span>{node.text}</span>
  );
}

/** `size="lg"` is the v2 role-page body (18/28 text, 10px list gaps, accent bullets); the default keeps the article look. */
export function BlocksContent({ content, size = "default", articleLinks }: { content: StrapiBlocksContent; size?: "default" | "lg"; /** v2 article links: primary text with an accent underline. */ articleLinks?: boolean }) {
  const lg = size === "lg";
  return (
    <>
      {content.map((node, nodeIndex) => {
        if (node.type === "list") {
          const ListTag = node.format === "ordered" ? "ol" : "ul";
          return (
            <ListTag key={nodeIndex} className={`flex flex-col ${lg ? "gap-[10px]" : "gap-[8px]"}`}>
              {node.children.map((item, itemIndex) => (
                <li key={itemIndex} className="flex items-start gap-3">
                  <span className={`h-1.5 w-1.5 shrink-0 rounded-full bg-orange ${lg ? "mt-[11px]" : "mt-[8px]"}`} />
                  <span className={`${lg ? "text-body-fluid leading-[1.55]" : "text-[16px] leading-[1.7]"} text-secondary whitespace-pre-line`}>
                    {item.children.map((inline, inlineIndex) => (
                      <BlockInline key={inlineIndex} node={inline} article={articleLinks} />
                    ))}
                  </span>
                </li>
              ))}
            </ListTag>
          );
        }

        if (node.type === "paragraph") {
          return (
            // whitespace-pre-line: CMS authors put real newlines inside a single text node
            // (e.g. "...pre-platform reality:\n\n" immediately before a bold sub-heading in
            // the same paragraph). HTML would collapse those, running the sub-heading onto
            // the end of the previous sentence — this keeps the authored breaks.
            <p key={nodeIndex} className={`${lg ? "m-0 text-body-fluid leading-[1.55]" : "text-[16px] leading-[1.7]"} text-secondary whitespace-pre-line`}>
              {node.children.map((inline, inlineIndex) => (
                <BlockInline key={inlineIndex} node={inline} article={articleLinks} />
              ))}
            </p>
          );
        }

        return null;
      })}
    </>
  );
}
