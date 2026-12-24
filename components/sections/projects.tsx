import { ProjectCard } from "@/components/projects/project-card"
import { SectionHeading } from "@/components/ui/section-heading"
import { PROJECT_LIST } from "@/data/projects"

export function Projects() {
  return (
    <section
      id="projects"
      className="container-page"
      aria-labelledby="projects-heading"
    >
      <div className="section">
        <SectionHeading id="projects-heading" title="Projects">
          Five web apps I have built and deployed. Each one is live, and the
          code is public.
        </SectionHeading>

        <div className="mt-10 grid gap-5 sm:mt-12 lg:gap-6">
          {PROJECT_LIST.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
