import Link from "next/link";
import type { Topic } from "../_data/types";

/** Topic chips (v2): real links to `?category=<slug>` (the CMS filters the grid); the active one is marked. */
export function TopicFilter({ topics, activeCategory }: { topics: Topic[]; activeCategory: string }) {
  return (
    <div role="group" aria-label="Filter posts by topic" className="mb-10 flex flex-wrap gap-3">
      {topics.map((topic) => (
        <Link
          key={topic.value}
          href={topic.value === "all" ? "/insights/blog" : `/insights/blog?category=${topic.value}`}
          scroll={false}
          aria-current={topic.value === activeCategory ? "page" : undefined}
          className="tg-chip"
        >
          {topic.label}
        </Link>
      ))}
    </div>
  );
}
