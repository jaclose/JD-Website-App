import type { IdeaNode } from "@/data";
import { TagPill } from "@/components/common/tag-pill";

// Full-height side panel variant of the selected idea detail view.
/** Renders the side-panel detail view for a selected idea node. */
export function IdeaNodePanel({ node }: { node: IdeaNode }) {
  return (
    <div className="glass-surface-featured flex h-full flex-col rounded-[34px] p-6 md:p-8">
      <p className="eyebrow">Selected idea</p>
      <h2 className="mt-4 font-display text-[2.1rem] leading-tight text-text-strong">{node.title}</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        <TagPill accent="blue">{node.category}</TagPill>
        <TagPill accent="gold">{node.state}</TagPill>
      </div>
      <p className="mt-6 text-sm leading-7 text-text-muted">{node.summary}</p>
      <div className="mt-6 grid gap-4">
        <div className="rounded-[24px] border border-border-soft/80 bg-bg-2/46 p-5">
          <p className="eyebrow">Why it matters</p>
          <p className="mt-3 text-sm leading-7 text-text-muted">{node.whyItMatters}</p>
        </div>
        <div className="rounded-[24px] border border-border-soft/80 bg-bg-2/46 p-5">
          <p className="eyebrow">Next step</p>
          <p className="mt-3 text-sm leading-7 text-text-muted">{node.nextStep}</p>
        </div>
      </div>
      <div className="mt-6 meta-text">
        {node.updatedAt}
      </div>
    </div>
  );
}
