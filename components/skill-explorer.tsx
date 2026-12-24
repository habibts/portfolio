"use client"

import * as React from "react"
import Image from "next/image"
import { Check } from "lucide-react"

import { PROJECT_LIST, PROJECTS } from "@/data/projects"
import { SKILL_CATEGORIES } from "@/data/skills"
import { cn } from "@/lib/utils"

const ALL_SKILLS = SKILL_CATEGORIES.flatMap((category) => category.skills)

const listFormat = new Intl.ListFormat("en", { type: "conjunction" })

export function SkillExplorer() {
  const [selected, setSelected] = React.useState("Next.js")
  const skill = ALL_SKILLS.find(({ name }) => name === selected)!

  const summary = skill.usedIn.length
    ? `I used ${skill.name} in ${listFormat.format(
        skill.usedIn.map((id) => PROJECTS[id].name)
      )}.`
    : `${skill.name} is on my resume, but none of these four projects needed it.`

  return (
    <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <div className="sticky top-[calc(var(--navbar-height)-1px)] z-10 -mx-5 self-start border-b bg-background px-5 py-4 sm:-mx-8 sm:px-8 lg:top-[calc(var(--navbar-height)+2rem)] lg:order-2 lg:mx-0 lg:rounded-panel lg:border-0 lg:bg-surface lg:p-6 lg:shadow-card">
        <ul className="grid grid-cols-4 gap-2 lg:grid-cols-2 lg:gap-3">
          {PROJECT_LIST.map((project) => {
            const used = skill.usedIn.includes(project.id)
            return (
              <li
                key={project.id}
                className={cn(
                  "transition-opacity duration-300",
                  !used && "opacity-45"
                )}
              >
                <div
                  className={cn(
                    "relative aspect-[16/10] overflow-hidden rounded-lg ring-2 transition-[box-shadow,filter] duration-300",
                    used ? "ring-primary" : "ring-transparent grayscale"
                  )}
                >
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(max-width: 1023px) 24vw, 14rem"
                    className="object-cover"
                    style={{
                      objectPosition: project.imagePosition ?? "50% 0%",
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-1.5 right-1.5 grid size-5 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 ease-out-soft lg:size-6",
                      used ? "scale-100" : "scale-0"
                    )}
                  >
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                </div>
                <p className="mt-1.5 truncate text-xs font-medium sm:text-sm">
                  {project.name}
                </p>
              </li>
            )
          })}
        </ul>
        <p
          role="status"
          className="mt-3 min-h-[2.75em] text-[0.9375rem] leading-snug lg:mt-5 lg:min-h-[3.2em] lg:text-base"
        >
          {summary}
        </p>
      </div>

      <div className="lg:order-1">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.title}
            className="grid gap-3 border-t py-6 last:border-b max-lg:first:border-t-0 sm:grid-cols-[8rem_1fr] sm:gap-6"
          >
            <h3 className="pt-2 text-lg">{category.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {category.skills.map(({ name }) => (
                <li key={name}>
                  <button
                    type="button"
                    aria-pressed={name === selected}
                    onClick={() => setSelected(name)}
                    className={cn(
                      "min-h-11 rounded-control border px-4 text-[0.9375rem] font-medium transition-[background-color,border-color,color] duration-200",
                      name === selected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-surface hover:border-foreground/45"
                    )}
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
