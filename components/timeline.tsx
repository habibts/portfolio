"use client"

import * as React from "react"
import { motion, useScroll, useSpring } from "motion/react"

export type TimelineItem = {
  key: string
  when: React.ReactNode
  title: string
  body: React.ReactNode
}

/** A rail that fills as you scroll, with a dot for each step. */
export function Timeline({ items }: { items: TimelineItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  return (
    <div ref={ref} className="relative">
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[7px] w-0.5 bg-border"
      >
        <motion.span
          style={{ scaleY }}
          className="block h-full w-full origin-top bg-linear-to-b from-primary to-warm"
        />
      </div>
      <ol className="space-y-9 pl-9">
        {items.map(({ key, when, title, body }) => (
          <motion.li
            key={key}
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, margin: "0px 0px -22% 0px" }}
            className="relative"
          >
            <motion.span
              aria-hidden="true"
              data-reveal
              variants={{ hidden: { scale: 0 }, shown: { scale: 1 } }}
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
              className="absolute top-1.5 -left-9 size-4 rounded-full border-[3px] border-primary bg-background"
            />
            <motion.div
              data-reveal
              variants={{
                hidden: { opacity: 0, x: 20 },
                shown: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6"
            >
              <div className="text-muted-foreground">{when}</div>
              <div>
                <h3 className="text-lg">{title}</h3>
                {body}
              </div>
            </motion.div>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
