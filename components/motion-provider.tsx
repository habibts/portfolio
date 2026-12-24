"use client"

import { MotionConfig } from "motion/react"

/** Drops movement (but keeps fades) for visitors who prefer reduced motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
