"use client"

import Image from "next/image"
import { motion } from "motion/react"

import type { Project } from "@/data/projects"
import { cn } from "@/lib/utils"

/** A screenshot linked to its live demo, unmasked as it scrolls into view. */
export function ProjectShot({
  project,
  sizes,
  className,
}: {
  project: Project
  sizes: string
  className?: string
}) {
  return (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open the ${project.name} live demo (opens in a new tab)`}
      className={cn("group/shot relative block", className)}
    >
      <motion.div
        data-reveal
        initial={{ opacity: 0, clipPath: "inset(12% 6% 0% 6% round 18px)" }}
        whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 18px)" }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full overflow-hidden rounded-card bg-muted"
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes={sizes}
          placeholder="blur"
          className="object-cover transition-transform duration-700 ease-out-soft group-hover/shot:scale-[1.025]"
          style={{ objectPosition: project.imagePosition ?? "50% 0%" }}
        />
      </motion.div>
    </a>
  )
}
