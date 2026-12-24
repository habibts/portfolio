"use client"

import { motion } from "motion/react"

export function SkillChips({ skills }: { skills: string[] }) {
  return (
    <motion.ul
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ staggerChildren: 0.05 }}
      variants={{ hidden: {}, shown: {} }}
      className="flex flex-wrap gap-2"
    >
      {skills.map((skill) => (
        <motion.li
          key={skill}
          data-reveal
          variants={{
            hidden: { opacity: 0, y: 14, scale: 0.9 },
            shown: { opacity: 1, y: 0, scale: 1 },
          }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          whileHover={{ y: -3 }}
          className="rounded-control border bg-surface px-3.5 py-1.5 text-[0.9375rem] font-medium transition-[background-color,border-color,color] duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground"
        >
          {skill}
        </motion.li>
      ))}
    </motion.ul>
  )
}
