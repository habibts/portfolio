import { ArrowUpRight } from "lucide-react"

import { GitHubIcon } from "@/components/ui/brand-icons"
import { ButtonLink } from "@/components/ui/button-link"
import type { Project } from "@/data/projects"

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      <ButtonLink
        href={project.live}
        external
        aria-label={`${project.name} live demo (opens in a new tab)`}
      >
        Live demo
        <ArrowUpRight
          aria-hidden="true"
          className="transition-transform duration-300 ease-out-soft group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        />
      </ButtonLink>
      <ButtonLink
        href={project.github}
        external
        variant="outline"
        aria-label={`${project.name} ${project.serverGithub ? "client " : ""}code on GitHub (opens in a new tab)`}
      >
        <GitHubIcon />
        {project.serverGithub ? "Client code" : "Code"}
      </ButtonLink>
      {project.serverGithub && (
        <ButtonLink
          href={project.serverGithub}
          external
          variant="outline"
          aria-label={`${project.name} server code on GitHub (opens in a new tab)`}
        >
          <GitHubIcon />
          Server code
        </ButtonLink>
      )}
    </div>
  )
}

export function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="space-y-2">
      {features.map((feature) => (
        <li key={feature} className="flex gap-3 leading-snug">
          <span
            aria-hidden="true"
            className="mt-[0.55em] h-0.5 w-3 shrink-0 rounded-full bg-(--tone) dark:bg-[color-mix(in_oklab,var(--tone)_60%,white)]"
          />
          {feature}
        </li>
      ))}
    </ul>
  )
}

export function TechLine({ technologies }: { technologies: string[] }) {
  return (
    <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">
      <span className="font-semibold text-foreground">Built with </span>
      {technologies.join(", ")}
    </p>
  )
}
