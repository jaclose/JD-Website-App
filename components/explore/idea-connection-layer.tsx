import { createCurvePath } from "@/lib/spatial";
import type { IdeaNode as IdeaNodeType } from "@/data";

// SVG layer that draws curved links between related idea nodes.
/** Renders connection curves between idea nodes, highlighting the active node. */
export function IdeaConnectionLayer({
  nodes,
  activeId,
  activeFilter,
}: {
  nodes: IdeaNodeType[];
  activeId: string;
  activeFilter: "All" | IdeaNodeType["category"];
}) {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const connections = nodes.flatMap((node) =>
    node.relatedNodeIds
      .filter((targetId) => node.id < targetId && byId.has(targetId))
      .map((targetId) => ({ from: node, to: byId.get(targetId)! })),
  );

  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 700" fill="none" aria-hidden="true">
      {connections.map(({ from, to }) => {
        const highlighted = from.id === activeId || to.id === activeId;
        const dimmed =
          activeFilter !== "All" &&
          from.category !== activeFilter &&
          to.category !== activeFilter;
        return (
          <path
            key={`${from.id}-${to.id}`}
            d={createCurvePath(
              { x: from.x * 10, y: from.y * 7 },
              { x: to.x * 10, y: to.y * 7 },
              0.18,
            )}
            stroke={highlighted ? "rgba(224,200,147,0.7)" : "rgba(198,216,239,0.16)"}
            strokeWidth={highlighted ? 1.4 : 1}
            strokeLinecap="round"
            opacity={dimmed ? 0.12 : 1}
          />
        );
      })}
    </svg>
  );
}
