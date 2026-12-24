"use client"

import type { CSSProperties, PointerEvent } from "react"
import { motion, type Variants } from "motion/react"

import { ProjectLinks } from "@/components/projects/project-links"
import { ProjectShot } from "@/components/projects/project-shot"
import type { Project } from "@/data/projects"

const EASE = [0.22, 1, 0.36, 1] as const

const shot: Variants = {
  hidden: { opacity: 0, x: -36 },
  shown: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE } },
}
const copy: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
}
const line: Variants = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

/** Lets the CSS glow follow the pointer without re-rendering. */
function trackPointer(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget
  const box = card.getBoundingClientRect()
  card.style.setProperty("--x", `${event.clientX - box.left}px`)
  card.style.setProperty("--y", `${event.clientY - box.top}px`)
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
    >
      <article
        aria-labelledby={`${project.id}-title`}
        style={{ "--tone": project.tone } as CSSProperties}
        onPointerMove={trackPointer}
        className="project-card group/card grid items-center gap-6 rounded-panel p-3 sm:p-4 md:grid-cols-[1.35fr_1fr] md:gap-8 lg:gap-12"
      >
        <motion.div data-reveal variants={shot}>
          <ProjectShot project={project} />
        </motion.div>
        <motion.div
          variants={copy}
          className="px-2 pb-4 sm:px-3 md:py-4 md:pr-4 md:pl-0"
        >
          <motion.div data-reveal variants={line}>
            <h3
              id={`${project.id}-title`}
              className="text-2xl sm:text-[1.75rem]"
            >
              {project.name}
              {project.id === "bazar-dor" && <span lang="bn"> বাজার দর</span>}
            </h3>
            <span aria-hidden="true" className="project-rule" />
            <p className="mt-2.5 leading-snug font-medium text-primary">
              {project.summary}
            </p>
          </motion.div>
          <motion.p
            data-reveal
            variants={line}
            className="mt-4 text-foreground/80"
          >
            {project.description} {project.highlight}
          </motion.p>
          <motion.p
            data-reveal
            variants={line}
            className="mt-4 text-[0.9375rem] leading-relaxed font-medium"
          >
            {project.technologies.join(", ")}
          </motion.p>
          <motion.div data-reveal variants={line} className="mt-5">
            <ProjectLinks project={project} />
          </motion.div>
        </motion.div>
      </article>
    </motion.div>
  )
}
