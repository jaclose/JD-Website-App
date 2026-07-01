import { Button } from "@/components/common/button";
import { themeLabels } from "@/data";

// Theme filter controls for the explore idea tree.
/** Renders the explore theme filter buttons. */
export function ExploreFilterBar({
  active,
  onChange,
}: {
  active: "All" | (typeof themeLabels)[number];
  onChange: (value: "All" | (typeof themeLabels)[number]) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3">
      {(["All", ...themeLabels] as const).map((filter) => (
        <Button
          key={filter}
          variant={active === filter ? "primary" : "secondary"}
          size="sm"
          onClick={() => onChange(filter)}
        >
          {filter}
        </Button>
      ))}
    </div>
  );
}
