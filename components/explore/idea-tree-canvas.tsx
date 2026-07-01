"use client";

import { useMemo, useState } from "react";
import { ideaNodes } from "@/data";
import { treeScenePaths } from "@/lib/tree-scene";
import { ExploreFilterBar } from "@/components/explore/explore-filter-bar";
import { IdeaConnectionLayer } from "@/components/explore/idea-connection-layer";
import { IdeaDetailPanel } from "@/components/explore/idea-detail-panel";
import { IdeaNode } from "@/components/explore/idea-node";

type IdeaTreeFilterValue = "All" | (typeof ideaNodes)[number]["category"];

// Interactive tree scene used by the explore route.
/** Renders the idea map, filter controls, and active node detail panel. */
export function IdeaTreeCanvas() {
  const [filter, setFilter] = useState<IdeaTreeFilterValue>("All");
  const [activeId, setActiveId] = useState(ideaNodes[0]?.id ?? "");

  const activeNode = useMemo(
    () => ideaNodes.find((node) => node.id === activeId) ?? ideaNodes[0],
    [activeId],
  );

  return (
    <div className="grid gap-6">
      <ExploreFilterBar active={filter} onChange={setFilter} />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.18fr)_380px]">
        <div className="glass-surface relative min-h-[36rem] overflow-hidden rounded-[38px] p-6 md:p-8">
          <div className="absolute bottom-8 left-1/2 h-16 w-[62%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,169,107,0.18),rgba(200,169,107,0))] blur-3xl" />
          <svg className="absolute inset-0 h-full w-full text-text-faint/28" viewBox="0 0 900 760" fill="none" aria-hidden="true">
            {treeScenePaths.roots.map((path) => (
              <path key={path.d} d={path.d} stroke="currentColor" strokeWidth={path.width} strokeLinecap="round" />
            ))}
            {treeScenePaths.trunk.map((path) => (
              <path key={path.d} d={path.d} stroke="currentColor" strokeWidth={path.width} strokeLinecap="round" />
            ))}
            {treeScenePaths.branches.map((path) => (
              <path key={path.d} d={path.d} stroke="currentColor" strokeWidth={path.width - 1} strokeLinecap="round" />
            ))}
          </svg>
          <IdeaConnectionLayer nodes={ideaNodes} activeId={activeId} activeFilter={filter} />
          {ideaNodes.map((node) => {
            const muted = filter !== "All" && node.category !== filter;
            return (
              <IdeaNode
                key={node.id}
                label={node.title}
                x={node.x}
                y={node.y}
                active={node.id === activeId}
                muted={muted}
                onSelect={() => setActiveId(node.id)}
              />
            );
          })}
        </div>
        <IdeaDetailPanel node={activeNode} />
      </div>
    </div>
  );
}
