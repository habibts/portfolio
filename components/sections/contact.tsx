import { Mail } from "lucide-react"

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
    href: GITHUB_PROFILE_URL,
    Icon: GitHubIcon,
  },
  {
    name: "LinkedIn",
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
        <div className="section-grid mx-auto max-w-[76rem] px-5 py-16 sm:px-8 sm:py-24">
          <Reveal>
            <h2 id="contact-heading" className="section-heading">
              Contact
            </h2>
          </Reveal>
          <Reveal>
            <p className="max-w-xl text-lg text-foreground/80">
              Have a role or a project in mind? Write to me.
            </p>
            <a
              href={EMAIL_CONTACT_LINK}
              className="mt-4 inline-block font-heading text-[clamp(1.375rem,0.8rem+2.4vw,2.25rem)] font-medium tracking-[-0.015em]"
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
            <ul className="mt-4 flex flex-wrap gap-x-6">
              {PROFILES.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:underline"
                  >
                    <Icon className="size-[1.125rem]" />
                    {name}
                    <span className="sr-only"> (opens in a new tab)</span>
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
