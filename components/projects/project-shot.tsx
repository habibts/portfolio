import Image from "next/image"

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
        className="object-cover transition-transform duration-700 ease-out-soft group-hover/shot:scale-[1.02]"
        style={{ objectPosition: project.imagePosition ?? "50% 0%" }}
      />
    </a>
  )
}
