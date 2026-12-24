import { Timeline } from "@/components/timeline"
import { SectionHeading } from "@/components/ui/section-heading"
import { EDUCATION, JOURNEY_STEPS } from "@/data/journey"
import { PROJECTS } from "@/data/projects"

const items = [
  ...[...JOURNEY_STEPS].reverse().map((step) => ({
    key: step.project,
    when: <time dateTime={step.dateTime}>{step.when}</time>,
    title: PROJECTS[step.project].name,
    body: <p className="text-muted-foreground">Added: {step.layer}</p>,
  })),
  {
    key: "education",
    when: EDUCATION.period,
    title: EDUCATION.degree,
    body: (
      <>
        <p className="text-muted-foreground">{EDUCATION.school}</p>
        <p className="mt-1 text-[0.9375rem] text-muted-foreground">
          Coursework: {EDUCATION.coursework.join(", ")}
        </p>
      </>
    ),
  },
]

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
        <Timeline items={items} />
      </div>
    </section>
  )
}
