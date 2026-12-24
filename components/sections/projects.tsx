import type { CSSProperties } from "react"

import { ProjectLinks } from "@/components/projects/project-links"
import { ProjectShot } from "@/components/projects/project-shot"
import { Reveal } from "@/components/ui/reveal"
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
          Four web apps I have built and deployed. Each one is live, and the
          code is public.
        </SectionHeading>

        <div className="mt-10 grid gap-5 sm:mt-12 lg:gap-6">
          {PROJECT_LIST.map((project) => (
            <Reveal key={project.id}>
              <article
                aria-labelledby={`${project.id}-title`}
                style={{ "--tone": project.tone } as CSSProperties}
                className="grid items-center gap-6 rounded-panel bg-[color-mix(in_oklab,var(--tone)_9%,var(--surface))] p-3 sm:p-4 md:grid-cols-[1.35fr_1fr] md:gap-8 lg:gap-12"
              >
                <ProjectShot project={project} />
                <div className="px-2 pb-4 sm:px-3 md:py-4 md:pr-4 md:pl-0">
                  <h3
                    id={`${project.id}-title`}
                    className="text-2xl sm:text-[1.75rem]"
                  >
                    {project.name}
                    {project.id === "bazar-dor" && (
                      <span lang="bn"> বাজার দর</span>
                    )}
                  </h3>
                  <p className="mt-1.5 leading-snug font-medium text-primary">
                    {project.summary}
                  </p>
                  <p className="mt-4 text-foreground/80">
                    {project.description} {project.highlight}
                  </p>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed font-medium">
                    {project.technologies.join(", ")}
                  </p>
                  <div className="mt-5">
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
