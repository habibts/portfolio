import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

import type { Project } from "@/data/projects"

/** A screenshot linked to its live demo. */
export function ProjectShot({ project }: { project: Project }) {
  return (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open the ${project.name} live demo (opens in a new tab)`}
      className="group/shot relative block aspect-[9/5] overflow-hidden rounded-card bg-muted"
    >
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        sizes="(max-width: 767px) 92vw, (max-width: 1152px) 55vw, 40rem"
        placeholder="blur"
        className="object-cover transition-transform duration-700 ease-out-soft group-hover/card:scale-[1.05]"
        style={{ objectPosition: project.imagePosition ?? "50% 0%" }}
      />
      <span
        aria-hidden="true"
        className="absolute right-3 bottom-3 inline-flex translate-y-3 items-center gap-1.5 rounded-control bg-primary px-3.5 py-2 text-[0.9375rem] font-semibold text-primary-foreground opacity-0 transition-[opacity,translate] duration-300 ease-out-soft group-hover/shot:translate-y-0 group-hover/shot:opacity-100 group-focus-visible/shot:translate-y-0 group-focus-visible/shot:opacity-100"
      >
        Open live site
        <ArrowUpRight className="size-4" />
      </span>
    </a>
  )
}
