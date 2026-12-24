import type { StaticImageData } from "next/image"

import bazarDor from "@/public/images/projects/bazar-dor.png"
import devStack from "@/public/images/projects/dev-stack.png"
import salonBook from "@/public/images/projects/salonBook.png"
import studioSpace from "@/public/images/projects/studiospace.png"

export type ProjectId = "studiospace" | "salonbook" | "bazar-dor" | "dev-stack"

export type Project = {
  id: ProjectId
  name: string
  /** One line a recruiter can read on its own. */
  summary: string
  description: string
  features: string[]
  technologies: string[]
  live: string
  github: string
  /** Present when the API lives in its own repository. */
  serverGithub?: string
  image: StaticImageData
  imageAlt: string
  /** object-position that hides browser chrome captured in the screenshot. */
  imagePosition?: string
  /** Taken from the project's own interface; tints its panel. */
  tone: string
}

export const PROJECTS: Record<ProjectId, Project> = {
  studiospace: {
    id: "studiospace",
    name: "StudioSpace",
    summary: "Booking platform for photo, video and creative studios",
    description:
      "People looking for a creative space can search studios, compare hourly rates and request a time. Owners list their own studios and manage them from the same account.",
    features: [
      "Search, category filters and sorting by price, rating or date",
      "Hourly pricing with a security deposit worked out before you book",
      "Listings that owners can add, edit and remove",
      "Sign-in with email, Google or GitHub",
    ],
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
      "StudioSpace home page with the headline Find Your Perfect Creative Space",
    tone: "#e8890c",
  },
  salonbook: {
    id: "salonbook",
    name: "SalonBook",
    summary: "Salon appointments, from booking to card payment",
    description:
      "Customers browse salon services, book an appointment and pay online once it is confirmed. Admins run the other side: services, customers, appointments and payment records.",
    features: [
      "Separate customer and admin dashboards",
      "Card payments through Stripe",
      "Service management with image upload",
      "Admin routes guarded by role on the server",
    ],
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
    imagePosition: "50% 27%",
    tone: "#b08a4a",
  },
  "bazar-dor": {
    id: "bazar-dor",
    name: "Bazar Dor",
    summary: "Daily market prices in Bangladesh, in Bangla",
    description:
      "Prices of rice, fish, vegetables and other essentials shift from day to day and market to market. Bazar Dor puts them in one Bangla interface, so shoppers can see what changed and where an item costs less.",
    features: [
      "Eight product categories, sortable by price",
      "Lowest, highest and average price across markets",
      "Price rises and drops shown at a glance",
    ],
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
    imagePosition: "50% 100%",
    tone: "#157a35",
  },
  "dev-stack": {
    id: "dev-stack",
    name: "Dev Stack",
    summary: "Compare web technologies and assemble a stack",
    description:
      "A front-end app for exploring frameworks, databases and tools by category, difficulty and rating, then adding the ones you like to your own stack.",
    features: [
      "Add or remove technologies, with duplicates caught",
      "Loading states built with React Suspense",
    ],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    live: "https://a05-dev-stack-opal.vercel.app/",
    github: "https://github.com/habibts/A05-DevStack",
    image: devStack,
    imageAlt:
      "Dev Stack home page with the headline Build Your Ideal Development Stack",
    imagePosition: "5% 100%",
    tone: "#7a35c8",
  },
}

export const PROJECT_LIST: Project[] = [
  PROJECTS.studiospace,
  PROJECTS.salonbook,
  PROJECTS["bazar-dor"],
  PROJECTS["dev-stack"],
]
