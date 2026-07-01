import type { Theme } from "@/data";
import { TagPill } from "@/components/common/tag-pill";

// Row of theme tag pills with alternating accents.
/** Renders theme tags as a row of pills. */
export function ThemePills({ tags }: { tags: Theme[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, index) => (
        <TagPill key={tag} accent={index % 2 === 0 ? "blue" : "silver"}>
          {tag}
        </TagPill>
      ))}
    </div>
  );
}
