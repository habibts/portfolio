import type { CSSProperties } from "react"
import Image from "next/image"
import { ArrowDown, Download, Mail } from "lucide-react"

import { HeroPortrait } from "@/components/hero-portrait"
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons"
import { ButtonLink } from "@/components/ui/button-link"
import { EDUCATION } from "@/data/journey"
import { OPEN_TO, RESUME_PATH } from "@/data/site"
import {
  EMAIL_CONTACT_LINK,
  GITHUB_PROFILE_URL,
  LINKEDIN_PROFILE_URL,
} from "@/data/social-links"
import portrait from "@/public/images/habibur-rahman-cutout.png"

const after = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties

const LINKS = [
  { label: "GitHub", href: GITHUB_PROFILE_URL, Icon: GitHubIcon },
  { label: "LinkedIn", href: LINKEDIN_PROFILE_URL, Icon: LinkedInIcon },
  { label: "Email", href: EMAIL_CONTACT_LINK, Icon: Mail },
]

export function Hero() {
  return (
    <section
      id="top"
      className="px-2.5 pt-[var(--navbar-height)] sm:px-4"
      aria-labelledby="hero-heading"
    >
      <div className="dawn rounded-panel">
        <div className="mx-auto grid max-w-[76rem] px-5 sm:px-8 md:grid-cols-[1.15fr_1fr] md:gap-8 lg:gap-12">
          <div className="self-center pt-10 pb-8 sm:pt-14 md:py-16">
            <h1
              id="hero-heading"
              className="enter text-[clamp(2.625rem,1.7rem+3.2vw,4.25rem)]"
              style={after(60)}
            >
              Habibur Rahman
            </h1>
            <p
              className="enter mt-3 font-heading text-[clamp(1.375rem,1.2rem+0.9vw,1.875rem)] leading-tight font-medium text-primary"
              style={after(130)}
            >
              Full-stack developer
            </p>
            <p
              className="enter mt-6 max-w-[33rem] text-lg text-foreground/80"
              style={after(200)}
            >
              I build web apps with Next.js, TypeScript, Express and MongoDB. My
              recent projects handle doctor appointments, salon payments and
              studio bookings.
            </p>
            <p className="enter mt-4 max-w-[33rem] text-lg" style={after(235)}>
              <span className="text-foreground/80">Open to: </span>
              <span className="font-semibold">{OPEN_TO}</span>
            </p>
            <div className="enter mt-8 flex flex-wrap gap-3" style={after(270)}>
              <ButtonLink href="#projects" size="lg">
                See my projects
                <ArrowDown aria-hidden="true" className="nudge" />
              </ButtonLink>
              <ButtonLink
                href={RESUME_PATH}
                download
                size="lg"
                variant="outline"
              >
                <Download aria-hidden="true" />
                Resume
              </ButtonLink>
            </div>
            <ul
              className="enter mt-4 flex flex-wrap gap-x-6"
              style={after(330)}
            >
              {LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http") && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:underline"
                  >
                    <Icon aria-hidden="true" className="size-[1.125rem]" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <dl
              className="enter mt-7 grid gap-4 border-t border-foreground/20 pt-6 text-[0.9375rem] leading-snug lg:grid-cols-[auto_1fr] lg:gap-10"
              style={after(390)}
            >
              <div>
                <dt className="text-foreground/75">Based in</dt>
                <dd className="mt-1 font-semibold">Dhaka, Bangladesh</dd>
              </div>
              <div>
                <dt className="text-foreground/75">Graduated</dt>
                <dd className="mt-1 font-semibold">
                  {EDUCATION.degree}, {EDUCATION.school}
                </dd>
              </div>
            </dl>
          </div>

          <HeroPortrait className="w-full max-w-[24rem] self-end justify-self-center md:max-w-[33rem]">
            <Image
              src={portrait}
              alt="Portrait of Habibur Rahman in a dark suit and navy tie, arms folded"
              preload
              sizes="(max-width: 767px) 24rem, (max-width: 1216px) 44vw, 33rem"
              className="enter-portrait -mb-1 h-auto w-full md:pt-8"
            />
          </HeroPortrait>
        </div>
      </div>
    </section>
  )
}
