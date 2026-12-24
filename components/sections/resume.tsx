import Image from "next/image"
import { Download } from "lucide-react"

import { ButtonLink } from "@/components/ui/button-link"
import { Reveal } from "@/components/ui/reveal"
import { RESUME_PATH } from "@/data/site"
import preview from "@/public/images/resume-preview.png"

export function Resume() {
  return (
    <section
      id="resume"
      className="container-page pb-20 sm:pb-28"
      aria-labelledby="resume-heading"
    >
      <div className="grid overflow-hidden rounded-panel bg-[color-mix(in_oklab,var(--primary)_12%,var(--surface))] md:grid-cols-2">
        <Reveal className="flex flex-col justify-center px-6 pt-10 pb-8 sm:px-10 md:py-16 lg:px-14">
          <h2 id="resume-heading" className="section-heading">
            Resume
          </h2>
          <p className="mt-4 max-w-md text-lg text-foreground/80">
            Skills, projects, education and contact details on a single page.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={RESUME_PATH} download size="lg">
              <Download
                aria-hidden="true"
                className="transition-transform duration-300 ease-out-soft group-hover/btn:translate-y-0.5"
              />
              Download PDF
            </ButtonLink>
            <ButtonLink href={RESUME_PATH} external size="lg" variant="outline">
              Open in browser
            </ButtonLink>
          </div>
        </Reveal>
        <a
          href={RESUME_PATH}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="group/sheet relative block h-64 md:h-auto md:min-h-[26rem]"
        >
          <Image
            src={preview}
            alt=""
            sizes="(max-width: 767px) 80vw, 30rem"
            className="absolute top-6 left-1/2 h-auto w-[min(84%,29rem)] -translate-x-1/2 rotate-2 rounded-lg shadow-lift transition-transform duration-500 ease-out-soft group-hover/sheet:-translate-y-3 group-hover/sheet:rotate-0 md:top-12"
          />
        </a>
      </div>
    </section>
  )
}
