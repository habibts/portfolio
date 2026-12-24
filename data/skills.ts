import type { ProjectId } from "@/data/projects"

export type Skill = {
  name: string
  /** Projects on this site whose code uses the skill. */
  usedIn: ProjectId[]
}

export type SkillCategory = {
  title: string
  skills: Skill[]
}

const ALL: ProjectId[] = ["studiospace", "salonbook", "bazar-dor", "dev-stack"]
const NEXT_APPS: ProjectId[] = ["studiospace", "salonbook", "bazar-dor"]
const EXPRESS_APPS: ProjectId[] = ["studiospace", "salonbook"]

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      { name: "TypeScript", usedIn: ALL },
      { name: "JavaScript", usedIn: EXPRESS_APPS },
      { name: "Python", usedIn: [] },
      { name: "C", usedIn: [] },
    ],
  },
  {
    title: "Front end",
    skills: [
      { name: "React", usedIn: ALL },
      { name: "Next.js", usedIn: NEXT_APPS },
      { name: "Tailwind CSS", usedIn: ALL },
      { name: "shadcn/ui", usedIn: EXPRESS_APPS },
      { name: "HTML", usedIn: ALL },
      { name: "CSS", usedIn: ALL },
    ],
  },
  {
    title: "Back end",
    skills: [
      { name: "Node.js", usedIn: EXPRESS_APPS },
      { name: "Express.js", usedIn: EXPRESS_APPS },
      { name: "REST APIs", usedIn: NEXT_APPS },
      { name: "Next.js Route Handlers", usedIn: NEXT_APPS },
      { name: "Better Auth", usedIn: NEXT_APPS },
      { name: "JWT", usedIn: EXPRESS_APPS },
      { name: "Stripe", usedIn: ["salonbook"] },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", usedIn: NEXT_APPS },
      { name: "SQL (basic queries)", usedIn: [] },
    ],
  },
]

export const EVERYDAY_TOOLS = ["Git", "GitHub", "npm", "VS Code", "Postman"]
