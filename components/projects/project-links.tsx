import { ArrowUpRight } from "lucide-react"

import { ButtonLink } from "@/components/ui/button-link"
import type { Project } from "@/data/projects"

const codeLink = "inline-flex min-h-11 items-center font-medium text-foreground"

export function ProjectLinks({ project }: { project: Project }) {
  const code = project.serverGithub
    ? [
        { label: "Client code", href: project.github },
        { label: "Server code", href: project.serverGithub },
      ]
    : [{ label: "Code", href: project.github }]

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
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
      {code.map(({ label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} ${label.toLowerCase()} on GitHub (opens in a new tab)`}
          className={codeLink}
        >
          <span className="link-underline">{label}</span>
        </a>
      ))}
    </div>
  )
}
