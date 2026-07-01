"use client";

import { useMemo, useState } from "react";
import { ideaNodes } from "@/data";
import { treeScenePaths } from "@/lib/tree-scene";
import { MotionReveal } from "@/components/common/motion-reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { TagPill } from "@/components/common/tag-pill";
import { GlowCard } from "@/components/common/glow-card";
import { LinkButton } from "@/components/common/link-button";
import { SectionShell } from "@/components/layout/section-shell";

// Home section previewing the idea tree with a selectable node detail panel.
/** Renders the home-page idea tree preview. */
export function IdeaTreePreview() {
  const [activeId, setActiveId] = useState(ideaNodes[0]?.id ?? "");
  const activeNode = useMemo(
    () => ideaNodes.find((node) => node.id === activeId) ?? ideaNodes[0],
    [activeId],
  );

  return (
    <SectionShell id="idea-map">
      <SectionHeading
        eyebrow="Living ideas"
        title="A map of what is growing"
        description="Some thoughts are still seeds. Others have roots, branches, and fruit. Explore what is forming, what is active, and what is still waiting for its season."
      />
      <div className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <MotionReveal>
          <GlowCard accent="blue" className="relative min-h-[32rem] overflow-hidden rounded-[36px] p-6 md:p-8">
            <div className="absolute bottom-8 left-1/2 h-14 w-[58%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,169,107,0.18),rgba(200,169,107,0))] blur-3xl" />
            <svg className="absolute inset-0 h-full w-full text-text-faint/30" viewBox="0 0 900 760" fill="none" aria-hidden="true">
              {treeScenePaths.roots.map((path) => (
                <path key={path.d} d={path.d} stroke="currentColor" strokeWidth={Math.max(path.width - 2, 2)} strokeLinecap="round" />
              ))}
              {treeScenePaths.trunk.map((path) => (
                <path key={path.d} d={path.d} stroke="currentColor" strokeWidth={Math.max(path.width - 4, 3)} strokeLinecap="round" />
              ))}
              {treeScenePaths.branches.map((path) => (
                <path key={path.d} d={path.d} stroke="currentColor" strokeWidth={Math.max(path.width - 3, 2)} strokeLinecap="round" />
              ))}
            </svg>

            {ideaNodes.map((node, index) => (
              <button
                key={node.id}
                type="button"
                className="absolute -translate-x-1/2 -translate-y-1/2 text-left"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
              >
                <span className="relative block">
                  <span className={`absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl ${node.id === activeId ? "bg-accent-gold/20" : "bg-brand-silver-blue/12"}`} />
                  <span className={`relative flex h-5 w-5 items-center justify-center rounded-full border ${node.id === activeId ? "border-accent-gold/60 bg-accent-gold/18" : "border-brand-silver-blue/35 bg-bg-2/78"}`}>
                    <span className="h-2.5 w-2.5 rounded-full bg-text-strong" />
                  </span>
                </span>
                <span className="mt-3 inline-flex rounded-full border border-border-soft/80 bg-bg-2/56 px-3 py-1 text-[0.68rem] uppercase tracking-[0.16em] text-text-body">
                  {node.title}
                </span>
              </button>
            ))}
          </GlowCard>
        </MotionReveal>

        <MotionReveal>
          <GlowCard accent="gold" className="rounded-[34px] p-6 md:p-8">
            <p className="eyebrow">Selected node</p>
            <h3 className="mt-4 font-display text-[2rem] leading-tight text-text-strong">
              {activeNode.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              <TagPill accent="blue">{activeNode.category}</TagPill>
              <TagPill accent="gold">{activeNode.state}</TagPill>
            </div>
            <p className="mt-6 text-sm leading-7 text-text-muted">{activeNode.summary}</p>
            <div className="mt-6 rounded-[24px] border border-border-soft/80 bg-bg-2/46 p-5">
              <p className="eyebrow">Why it matters</p>
              <p className="mt-3 text-sm leading-7 text-text-muted">{activeNode.whyItMatters}</p>
            </div>
            <div className="mt-4 rounded-[24px] border border-border-soft/80 bg-bg-2/46 p-5">
              <p className="eyebrow">Next step</p>
              <p className="mt-3 text-sm leading-7 text-text-muted">{activeNode.nextStep}</p>
            </div>
            <div className="mt-8">
              <LinkButton href="/explore" trailingIcon>
                Explore the idea tree
              </LinkButton>
            </div>
          </GlowCard>
        </MotionReveal>
      </div>
    </SectionShell>
  );
}
