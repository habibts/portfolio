import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { EDUCATION, JOURNEY_STEPS } from "@/data/journey"
import { PROJECTS } from "@/data/projects"

const row =
  "grid gap-1 py-5 first:pt-0 last:pb-0 sm:grid-cols-[9rem_1fr] sm:gap-6"

export function Journey() {
  return (
    <section
      id="journey"
      className="container-page"
      aria-labelledby="journey-heading"
    >
      <div className="section section-grid">
        <SectionHeading id="journey-heading" title="Journey">
          Each project added something new to what I could build.
        </SectionHeading>
        <Reveal>
          <ol className="divide-y">
            {[...JOURNEY_STEPS].reverse().map((step) => (
              <li key={step.project} className={row}>
                <time
                  dateTime={step.dateTime}
                  className="text-muted-foreground"
                >
                  {step.when}
                </time>
                <div>
                  <h3 className="text-lg">{PROJECTS[step.project].name}</h3>
                  <p className="text-muted-foreground">Added: {step.layer}</p>
                </div>
              </li>
            ))}
            <li className={row}>
              <span className="text-muted-foreground">{EDUCATION.period}</span>
              <div>
                <h3 className="text-lg">{EDUCATION.degree}</h3>
                <p className="text-muted-foreground">{EDUCATION.school}</p>
                <p className="mt-1 text-[0.9375rem] text-muted-foreground">
                  Coursework: {EDUCATION.coursework.join(", ")}
                </p>
              </div>
            </li>
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
