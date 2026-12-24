import { Download } from "lucide-react"

import { ButtonLink } from "@/components/ui/button-link"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { RESUME_PATH } from "@/data/site"

export function Resume() {
  return (
    <section
      id="resume"
      className="container-page pb-16 sm:pb-24"
      aria-labelledby="resume-heading"
    >
      <div className="section-grid rounded-panel bg-[color-mix(in_oklab,var(--primary)_12%,var(--surface))] px-6 py-10 sm:px-10 sm:py-14">
        <SectionHeading id="resume-heading" title="Resume" />
        <Reveal>
          <p className="text-lg text-foreground/80">
            Skills, projects, education and contact details on a single page.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={RESUME_PATH} download size="lg">
              <Download aria-hidden="true" />
              Download PDF
            </ButtonLink>
            <ButtonLink href={RESUME_PATH} external size="lg" variant="outline">
              Open in browser
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
