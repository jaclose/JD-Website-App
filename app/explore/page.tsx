import { ideaNodes } from "@/data";
import { PageShell } from "@/components/layout/page-shell";
import { SectionShell } from "@/components/layout/section-shell";
import { ExploreHero } from "@/components/explore/explore-hero";
import { IdeaTreeCanvas } from "@/components/explore/idea-tree-canvas";
import { StoryTrailCard } from "@/components/explore/story-trail-card";

// Exploratory route for the idea tree and related concept trails.
/** Renders the interactive explore page. */
export default function ExplorePage() {
  return (
    <PageShell>
      <ExploreHero />
      <SectionShell className="pt-4">
        <IdeaTreeCanvas />
      </SectionShell>
      <SectionShell>
        <div className="grid gap-5 lg:grid-cols-3">
          {ideaNodes.slice(0, 3).map((node) => (
            <StoryTrailCard key={node.id} title={node.title} summary={node.summary} />
          ))}
        </div>
      </SectionShell>
    </PageShell>
  );
}
