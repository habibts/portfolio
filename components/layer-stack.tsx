"use client"

import { motion } from "motion/react"

import { JOURNEY_STEPS } from "@/data/journey"
import { PROJECTS } from "@/data/projects"
import { cn } from "@/lib/utils"

/**
 * One column per project, one block per layer of the stack. Each project keeps
 * the layers below it and adds one on top.
 */
export function LayerStack() {
  return (
    <motion.ol
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.35 }}
      className="grid gap-7 md:grid-cols-4 md:items-end md:gap-4 lg:gap-6"
    >
      {JOURNEY_STEPS.map((step, column) => {
        const layers = JOURNEY_STEPS.slice(0, column + 1)
        return (
          <li
            key={step.project}
            className="grid grid-cols-[4.5rem_1fr] items-end gap-5 md:block"
          >
            <div
              aria-hidden="true"
              className="flex flex-col-reverse gap-1 md:gap-1.5"
            >
              {layers.map((layer, row) => {
                const added = row === column
                return (
                  <motion.div
                    key={layer.layer}
                    data-reveal
                    variants={{
                      hidden: { opacity: 0, y: -18 },
                      shown: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.5,
                          delay: column * 0.22 + row * 0.07,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }}
                    className={cn(
                      "flex h-4 items-center rounded-[5px] md:h-[4.75rem] md:rounded-control md:px-4",
                      added
                        ? "bg-primary text-primary-foreground"
                        : "bg-[color-mix(in_oklab,var(--primary)_16%,var(--background))]"
                    )}
                  >
                    <span
                      className={cn(
                        "hidden text-[0.9375rem] leading-tight md:block",
                        added ? "font-semibold" : "text-foreground/70"
                      )}
                    >
                      {layer.layer}
                    </span>
                  </motion.div>
                )
              })}
            </div>
            <div className="md:mt-4">
              <h3 className="text-xl">{PROJECTS[step.project].name}</h3>
              <p className="leading-snug font-medium md:sr-only">
                Added: {step.layer}
              </p>
              <time
                dateTime={step.dateTime}
                className="mt-0.5 block text-[0.9375rem] text-muted-foreground"
              >
                {step.when}
              </time>
            </div>
          </li>
        )
      })}
    </motion.ol>
  )
}
