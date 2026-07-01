import { HeroSanctuary } from "@/components/home/hero-sanctuary";
import { IdentityStrip } from "@/components/home/identity-strip";
import { FourDoorsGrid } from "@/components/home/four-doors-grid";
import { FeaturedEssay } from "@/components/home/featured-essay";
import { CurrentPursuits } from "@/components/home/current-pursuits";
import { IdeaTreePreview } from "@/components/home/idea-tree-preview";
import { SelectedWorks } from "@/components/home/selected-works";
import { JournalInvitation } from "@/components/home/journal-invitation";
import { ReturnLoop } from "@/components/home/return-loop";

// Landing page assembly for the sanctuary-style homepage.
/** Renders the full home route from hero through return loop. */
export default function HomePage() {
  return (
    <main className="relative overflow-hidden pb-12">
      <HeroSanctuary />
      <IdentityStrip />
      <FourDoorsGrid />
      <FeaturedEssay />
      <CurrentPursuits />
      <IdeaTreePreview />
      <SelectedWorks />
      <JournalInvitation />
      <ReturnLoop />
    </main>
  );
}
