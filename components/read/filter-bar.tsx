import { themeLabels } from "@/data";
import { Button } from "@/components/common/button";
import { TagPill } from "@/components/common/tag-pill";

const readContentFilters = ["All", "Essays", "Field Notes", "Audio", "Themes"];

// Read-route filters for content type and theme visibility.
/** Renders the read archive filter controls and theme chips. */
export function ReadContentFilterBar() {
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap gap-3">
        {readContentFilters.map((filter, index) => (
          <Button key={filter} variant={index === 0 ? "primary" : "secondary"} size="sm">
            {filter}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {themeLabels.map((theme) => (
          <TagPill key={theme} accent="silver">
            {theme}
          </TagPill>
        ))}
      </div>
    </div>
  );
}
