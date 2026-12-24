import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { EDUCATION } from "@/data/journey"

const POINTS = [
  {
    title: "How I work",
    body: "I like following a feature through every layer: a clear, responsive interface in React and Next.js, then the Node.js API and the database behind it.",
  },
  {
    title: "What I’m exploring",
    body: "AI-powered solutions, and where they can be useful in the kind of applications I already build.",
  },
  {
    title: "What I’m looking for",
    body: "Real-world projects where I can apply what I know, sharpen my problem-solving and keep growing as a developer.",
  },
]

export function About() {
  return (
    <section
      id="about"
      className="border-y bg-surface"
      aria-labelledby="about-heading"
    >
      <div className="section container-page grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <SectionHeading id="about-heading" title="About me" />
        <div>
          <Reveal>
            <p className="font-heading text-[clamp(1.5rem,1.1rem+1.5vw,2.125rem)] leading-[1.28] font-medium tracking-[-0.012em]">
              I’m an aspiring full-stack developer and a computer science
              student at {EDUCATION.school}. I care about web applications that
              solve a real problem and stay easy to use.
            </p>
          </Reveal>
          <dl className="mt-10 sm:mt-14">
            {POINTS.map((point, index) => (
              <Reveal key={point.title} delay={index * 0.08} y={16}>
                <div className="grid gap-1.5 border-t py-6 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="font-heading text-lg font-semibold">
                    {point.title}
                  </dt>
                  <dd className="text-muted-foreground">{point.body}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
