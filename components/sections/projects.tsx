import type { CSSProperties, ReactNode } from "react"

import { PaymentFlow } from "@/components/projects/payment-flow"
import {
  FeatureList,
  ProjectLinks,
  TechLine,
} from "@/components/projects/project-parts"
import { ProjectShot } from "@/components/projects/project-shot"
import { SlotDemo } from "@/components/projects/slot-demo"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { PROJECTS, type Project } from "@/data/projects"
import { cn } from "@/lib/utils"

const toneStyle = (project: Project) =>
  ({ "--tone": project.tone }) as CSSProperties

const panel =
  "rounded-panel bg-[color-mix(in_oklab,var(--tone)_9%,var(--surface))]"

/** Full-width case study: a large screenshot, the story, and how it works. */
function CaseStudy({
  project,
  flip,
  children,
}: {
  project: Project
  flip?: boolean
  children: ReactNode
}) {
  return (
    <article
      style={toneStyle(project)}
      className={cn(panel, "p-3 sm:p-4")}
      aria-labelledby={`${project.id}-title`}
    >
      <ProjectShot
        project={project}
        sizes="(max-width: 1216px) 94vw, 72rem"
        className="aspect-[16/10] sm:aspect-[2/1]"
      />
      <div className="grid gap-10 px-2 pt-8 pb-4 sm:px-6 sm:pt-10 sm:pb-8 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <Reveal className={cn("space-y-6", flip && "lg:order-2")}>
          <div>
            <h3
              id={`${project.id}-title`}
              className="text-3xl sm:text-[2.5rem]"
            >
              {project.name}
            </h3>
            <p className="mt-2 text-lg font-medium text-foreground/85">
              {project.summary}
            </p>
          </div>
          <p className="text-foreground/85">{project.description}</p>
          <FeatureList features={project.features} />
          <TechLine technologies={project.technologies} />
          <ProjectLinks project={project} />
        </Reveal>
        <Reveal delay={0.1} className="min-w-0 self-center">
          {children}
        </Reveal>
      </div>
    </article>
  )
}

function CompactProject({
  project,
  title,
  shotFirst,
  className,
}: {
  project: Project
  title?: ReactNode
  shotFirst?: boolean
  className?: string
}) {
  return (
    <article
      style={toneStyle(project)}
      className={cn(panel, "flex flex-col gap-3 p-3 sm:p-4", className)}
      aria-labelledby={`${project.id}-title`}
    >
      <Reveal
        className={cn(
          "flex flex-1 flex-col gap-5 px-2 pt-5 pb-4 sm:px-5 sm:pt-6",
          shotFirst && "order-2"
        )}
      >
        <div>
          <h3 id={`${project.id}-title`} className="text-[1.75rem]">
            {title ?? project.name}
          </h3>
          <p className="mt-1.5 text-lg leading-snug font-medium text-foreground/85">
            {project.summary}
          </p>
        </div>
        <p className="text-foreground/85">{project.description}</p>
        <FeatureList features={project.features} />
        <div className="mt-auto space-y-5 pt-1">
          <TechLine technologies={project.technologies} />
          <ProjectLinks project={project} />
        </div>
      </Reveal>
      <ProjectShot
        project={project}
        sizes="(max-width: 1023px) 94vw, 42rem"
        className={
          shotFirst ? "aspect-[2.1/1]" : "aspect-[16/10] lg:aspect-auto lg:h-72"
        }
      />
    </article>
  )
}

export function Projects() {
  return (
    <section
      id="projects"
      className="section container-page"
      aria-labelledby="projects-heading"
    >
      <SectionHeading id="projects-heading" title="Projects">
        Four web apps I have built and deployed. Each one is live, and the code
        is public.
      </SectionHeading>

      <div className="mt-12 grid gap-6 sm:mt-14 lg:gap-8">
        <CaseStudy project={PROJECTS.studiospace}>
          <SlotDemo />
        </CaseStudy>
        <CaseStudy project={PROJECTS.salonbook} flip>
          <PaymentFlow />
        </CaseStudy>
        <div className="grid gap-6 lg:grid-cols-[7fr_5fr] lg:gap-8">
          <CompactProject
            project={PROJECTS["bazar-dor"]}
            title={
              <>
                Bazar Dor <span lang="bn">বাজার দর</span>
              </>
            }
          />
          <CompactProject project={PROJECTS["dev-stack"]} shotFirst />
        </div>
      </div>
    </section>
  )
}
