import type { ProjectId } from "@/data/projects"

export type JourneyStep = {
  project: ProjectId
  /** Month of the project's main work, from its public commit history. */
  when: string
  dateTime: string
  /** What this project added on top of the ones before it. */
  layer: string
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    project: "dev-stack",
    when: "September 2026",
    dateTime: "2026-09",
    layer: "React and TypeScript interface",
  },
  {
    project: "bazar-dor",
    when: "October 2026",
    dateTime: "2026-10",
    layer: "Next.js, sign-in and a database",
  },
  {
    project: "studiospace",
    when: "November 2026",
    dateTime: "2026-11",
    layer: "My own Express API",
  },
  {
    project: "salonbook",
    when: "November 2026",
    dateTime: "2026-11",
    layer: "User roles and card payments",
  },
  {
    project: "care-sync",
    when: "December 2026",
    dateTime: "2026-12",
    layer: "An AI assistant, video visits and PDF receipts",
  },
]

export const EDUCATION = {
  school: "Daffodil International University",
  degree: "B.Sc. in Computer Science and Engineering",
  period: "2023 – 2026, graduated",
  coursework: [
    "Data Structures",
    "Algorithms",
    "Database Management Systems",
    "Object-Oriented Programming",
  ],
}

export const CLUBS = [
  "DIU Computer & Programming Club (DIU CPC)",
  "DIU Cyber Security Club",
]

export const LANGUAGES: { name: string; level?: string }[] = [
  { name: "Bangla", level: "Native" },
  { name: "English" },
  { name: "Hindi", level: "Conversational" },
]
