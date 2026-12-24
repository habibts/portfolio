"use client"

import * as React from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

const SPRING = { stiffness: 90, damping: 18 }

/** Drifts the portrait a few pixels against the pointer for depth. */
export function HeroPortrait({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const reduced = useReducedMotion()
  const pointer = useMotionValue(0)
  const x = useSpring(useTransform(pointer, [-1, 1], [14, -14]), SPRING)

  React.useEffect(() => {
    if (reduced || !window.matchMedia("(hover: hover)").matches) return
    const onMove = (event: PointerEvent) =>
      pointer.set((event.clientX / window.innerWidth) * 2 - 1)
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [pointer, reduced])

  return (
    <motion.div style={{ x }} className={className}>
      {children}
    </motion.div>
  )
}
