import type { CSSProperties } from "react"
import Image from "next/image"
import { ArrowDown, Mail } from "lucide-react"

import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons"
import { ButtonLink } from "@/components/ui/button-link"
import { EDUCATION } from "@/data/journey"
import {
  EMAIL_CONTACT_LINK,
  GITHUB_PROFILE_URL,
  LINKEDIN_PROFILE_URL,
} from "@/data/social-links"
import portrait from "@/public/images/habibur-rahman-cutout.png"

const after = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties

const socialLink =
  "inline-flex min-h-11 items-center gap-2 font-medium [&_svg]:size-[1.125rem]"

export function Hero() {
  return (
    <section
      id="top"
      className="px-2.5 pt-[var(--navbar-height)] sm:px-4"
      aria-labelledby="hero-heading"
    >
      <div className="dawn rounded-panel">
        <div className="mx-auto grid max-w-[76rem] lg:min-h-[min(calc(100svh-var(--navbar-height)-1rem),50rem)] lg:grid-cols-[1.25fr_1fr]">
          <div className="flex flex-col justify-center px-5 pt-10 pb-6 sm:px-8 sm:pt-16 lg:py-16 lg:pr-0">
            <p
              className="enter font-heading text-xl font-medium sm:text-2xl"
              style={after(60)}
            >
              Habibur Rahman, full-stack developer
            </p>
            <h1
              id="hero-heading"
              className="enter mt-4 text-[clamp(2.5rem,1.35rem+4.2vw,4.375rem)]"
              style={after(140)}
            >
              I build web apps from the booking form to the database.
            </h1>
            <p
              className="enter mt-6 max-w-[34rem] text-lg text-foreground/80"
              style={after(240)}
            >
              I work mostly with Next.js, TypeScript, Express and MongoDB. My
              recent projects handle studio bookings, salon payments and daily
              market prices.
            </p>
            <div className="enter mt-8 flex flex-wrap gap-3" style={after(320)}>
              <ButtonLink href="#projects" size="lg">
                See my projects
                <ArrowDown
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out-soft group-hover/btn:translate-y-0.5"
                />
              </ButtonLink>
              <ButtonLink href={EMAIL_CONTACT_LINK} size="lg" variant="outline">
                <Mail aria-hidden="true" />
                Email me
              </ButtonLink>
            </div>
            <div className="enter mt-5 flex gap-6" style={after(390)}>
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={socialLink}
              >
                <GitHubIcon />
                <span className="link-underline">GitHub</span>
              </a>
              <a
                href={LINKEDIN_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={socialLink}
              >
                <LinkedInIcon />
                <span className="link-underline">LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="relative flex items-end justify-center">
            <Image
              src={portrait}
              alt="Portrait of Habibur Rahman in a dark suit, arms folded"
              preload
              sizes="(max-width: 1023px) 22rem, 30rem"
              className="enter-portrait -mb-1 h-auto w-[min(94%,24rem)] lg:w-[min(100%,29rem)]"
            />
            <dl
              className="glass enter absolute inset-x-5 bottom-5 grid gap-x-6 gap-y-2 rounded-card px-5 py-4 text-[0.9375rem] leading-snug sm:inset-x-10 sm:grid-cols-[auto_1fr] lg:right-10 lg:left-0"
              style={after(520)}
            >
              <div className="sm:contents">
                <dt className="text-foreground/75">Studying</dt>
                <dd className="font-semibold">
                  {EDUCATION.degree}, {EDUCATION.school}
                </dd>
              </div>
              <div className="sm:contents">
                <dt className="text-foreground/75">Based in</dt>
                <dd className="font-semibold">Dhaka, Bangladesh</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
