import { ArrowUpRight, Mail } from "lucide-react"

import { CopyEmail } from "@/components/copy-email"
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons"
import { ButtonLink } from "@/components/ui/button-link"
import { Reveal } from "@/components/ui/reveal"
import {
  EMAIL_ADDRESS,
  EMAIL_CONTACT_LINK,
  GITHUB_PROFILE_URL,
  LINKEDIN_PROFILE_URL,
} from "@/data/social-links"

const PROFILES = [
  {
    name: "GitHub",
    handle: "github.com/habibts",
    href: GITHUB_PROFILE_URL,
    Icon: GitHubIcon,
  },
  {
    name: "LinkedIn",
    handle: "linkedin.com/in/habib-ts",
    href: LINKEDIN_PROFILE_URL,
    Icon: LinkedInIcon,
  },
]

export function Contact() {
  return (
    <section
      id="contact"
      className="px-2.5 sm:px-4"
      aria-labelledby="contact-heading"
    >
      <div className="dawn rounded-panel">
        <div className="mx-auto grid max-w-[76rem] gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <Reveal>
            <h2 id="contact-heading" className="section-heading max-w-xl">
              Have a role or a project in mind? Write to me.
            </h2>
            <a
              href={EMAIL_CONTACT_LINK}
              className="mt-8 inline-block font-heading text-[clamp(1.3rem,0.7rem+2.6vw,2.25rem)] font-medium tracking-[-0.015em]"
            >
              <span className="link-underline pb-1">{EMAIL_ADDRESS}</span>
            </a>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href={EMAIL_CONTACT_LINK} size="lg">
                <Mail aria-hidden="true" />
                Send an email
              </ButtonLink>
              <CopyEmail />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="glass rounded-card">
              {PROFILES.map(({ name, handle, href, Icon }) => (
                <li key={name} className="border-t first:border-t-0">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/row flex items-center gap-4 px-5 py-4"
                  >
                    <Icon className="size-5 shrink-0" />
                    <span className="min-w-0 flex-1 leading-snug">
                      <span className="block font-semibold">{name}</span>
                      <span className="block truncate text-[0.9375rem] text-foreground/80">
                        {handle}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 shrink-0 transition-transform duration-300 ease-out-soft group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
