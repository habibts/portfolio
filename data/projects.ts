import type { StaticImageData } from "next/image"

import bazarDor from "@/public/images/projects/bazar-dor.webp"
import careSync from "@/public/images/projects/care-sync.webp"
import devStack from "@/public/images/projects/dev-stack.webp"
import salonBook from "@/public/images/projects/salonbook.webp"
import studioSpace from "@/public/images/projects/studiospace.webp"

export type ProjectId =
  "care-sync" | "studiospace" | "salonbook" | "bazar-dor" | "dev-stack"

export type Project = {
  id: ProjectId
  name: string
  /** One line a recruiter can read on its own. */
  summary: string
  description: string
  /** The one detail worth knowing about how it was built. */
  highlight: string
  technologies: string[]
  live: string
  github: string
  /** Present when the API lives in its own repository. */
  serverGithub?: string
  /** Captured at 9:5, the shape of the card, so nothing is cropped. */
  image: StaticImageData
  imageAlt: string
  /** Taken from the project's own interface; tints its panel. */
  tone: string
}

export const PROJECTS: Record<ProjectId, Project> = {
  "care-sync": {
    id: "care-sync",
    name: "CareSync",
    summary: "Telehealth and specialist booking platform",
    description:
      "Patients find a doctor, book a time and pay online. Doctors manage their schedules and prescriptions, and admins approve doctors and run the platform.",
    highlight:
      "An AI assistant suggests which department to see, and two patients can’t book the same time.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe",
      "Better Auth",
      "Gemini",
    ],
    live: "https://care-sync-client-ruddy.vercel.app/",
    github: "https://github.com/habibts/care-sync-client",
    serverGithub: "https://github.com/habibts/care-sync-server",
    image: careSync,
    imageAlt:
      "CareSync home page with the headline See a specialist at a time you choose, a doctor search and the next open times",
    tone: "#0b7f8a",
  },
  studiospace: {
    id: "studiospace",
    name: "StudioSpace",
    summary: "Booking platform for photo, video and creative studios",
    description:
      "Search studios, compare hourly rates and request a time. Owners list and manage their own studios from the same account.",
    highlight:
      "The API checks each request for overlapping bookings before it accepts one.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
    ],
    live: "https://studio-space-client-steel.vercel.app/",
    github: "https://github.com/habibts/studio-space-client",
    serverGithub: "https://github.com/habibts/studio-space-server",
    image: studioSpace,
    imageAlt:
      "StudioSpace home page with the headline Bring Your Creative Vision to Life",
    tone: "#e8890c",
  },
  salonbook: {
    id: "salonbook",
    name: "SalonBook",
    summary: "Salon appointments, from booking to card payment",
    description:
      "Customers book a service and pay online once it is confirmed. Admins manage services, customers, appointments and payments.",
    highlight:
      "The server confirms each Stripe payment and matches the amount before marking an appointment paid.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe",
      "Better Auth",
    ],
    live: "https://salon-book-client-wine.vercel.app/",
    github: "https://github.com/habibts/salonBook-client",
    serverGithub: "https://github.com/habibts/salonBook-server",
    image: salonBook,
    imageAlt:
      "SalonBook home page with the headline Look sharp. Feel confident.",
    tone: "#b08a4a",
  },
  "bazar-dor": {
    id: "bazar-dor",
    name: "Bazar Dor",
    summary: "Daily market prices in Bangladesh, in Bangla",
    description:
      "Prices of rice, fish, vegetables and other essentials in one Bangla interface, so shoppers can see what changed and where an item costs less.",
    highlight:
      "Every item shows its lowest, highest and average price across markets.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Better Auth",
    ],
    live: "https://bazar-dor-gkq2.vercel.app/",
    github: "https://github.com/habibts/Bazar-Dor",
    image: bazarDor,
    imageAlt:
      "Bazar Dor home page in Bangla with a running ticker of market prices",
    tone: "#157a35",
  },
  "dev-stack": {
    id: "dev-stack",
    name: "Dev Stack",
    summary: "Compare web technologies and assemble a stack",
    description:
      "Explore frameworks, databases and tools by category, difficulty and rating, then add the ones you like to your own stack.",
    highlight:
      "Loading states use React Suspense, and duplicate picks are caught.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    live: "https://a05-dev-stack-opal.vercel.app/",
    github: "https://github.com/habibts/A05-DevStack",
    image: devStack,
    imageAlt:
      "Dev Stack home page with the headline Build Your Ideal Development Stack",
    tone: "#7a35c8",
  },
}

export const PROJECT_LIST: Project[] = [
  PROJECTS["care-sync"],
  PROJECTS.salonbook,
  PROJECTS.studiospace,
  PROJECTS["bazar-dor"],
  PROJECTS["dev-stack"],
]
