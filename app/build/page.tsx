import { projects, pursuits } from "@/data";
import { PageShell } from "@/components/layout/page-shell";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/common/section-heading";
import { BuildHero } from "@/components/build/build-hero";
import { PursuitCard } from "@/components/build/pursuit-card";
import { ResearchCard } from "@/components/build/research-card";
import { ProjectCard } from "@/components/build/project-card";
import { SystemsPanel } from "@/components/build/systems-panel";

const activeProject = projects.find((project) => project.featured) ?? projects[0];
const researchProjects = projects.filter((project) => project.id !== activeProject.id);

// Public build route for active pursuits, research, and flagship projects.
/** Renders the build section and its current work overview. */
export default function BuildPage() {
  return (
    <PageShell>
      <BuildHero />
      <SectionShell id="pursuits" className="pt-4">
        <SectionHeading
          eyebrow="Current pursuits"
          title="An expanded picture of the current season"
          description="Study, writing, research, training, and building held together without flattening them into productivity metrics."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {pursuits.map((pursuit) => (
            <PursuitCard key={pursuit.id} pursuit={pursuit} />
          ))}
        </div>
      </SectionShell>
      <SectionShell id="research">
        <SectionHeading
          eyebrow="Research"
          title="Published work and serious threads"
          description="Scholarship, science, and questions with consequence."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {researchProjects.map((project) => (
            <ResearchCard key={project.id} project={project} />
          ))}
        </div>
      </SectionShell>
      <SectionShell id="projects">
        <SectionHeading
          eyebrow="Projects"
          title="What is being built now"
          description="The current flagship build and the systems surrounding it."
        />
        <div className="mt-10">
          <ProjectCard project={activeProject} />
        </div>
      </SectionShell>
      <SectionShell>
        <SystemsPanel />
      </SectionShell>
    </PageShell>
  );
}
