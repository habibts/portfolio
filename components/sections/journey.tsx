import { LayerStack } from "@/components/layer-stack"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { CLUBS, EDUCATION, LANGUAGES } from "@/data/journey"

export function Journey() {
  return (
    <section
      id="journey"
      className="section container-page"
      aria-labelledby="journey-heading"
    >
      <SectionHeading id="journey-heading" title="Each project added a layer">
        Each project here uses the stack of the one before it, plus something
        new.
      </SectionHeading>

      <div className="mt-12 sm:mt-16">
        <LayerStack />
      </div>

      <div className="mt-16 grid gap-10 border-t pt-10 sm:mt-20 md:grid-cols-2 lg:grid-cols-[1.6fr_1.2fr_0.8fr] lg:gap-14">
        <Reveal>
          <h3 className="text-xl">Education</h3>
          <p className="mt-3 font-semibold">{EDUCATION.degree}</p>
          <p className="text-muted-foreground">
            {EDUCATION.school}, {EDUCATION.period}
          </p>
          <p className="mt-3 text-[0.9375rem] text-muted-foreground">
            Coursework in{" "}
            {new Intl.ListFormat("en").format(EDUCATION.coursework)}.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h3 className="text-xl">Student clubs</h3>
          <ul className="mt-3 space-y-2">
            {CLUBS.map((club) => (
              <li key={club}>
                <span className="font-semibold">{club}</span>
                <span className="block text-muted-foreground">Member</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.16}>
          <h3 className="text-xl">Languages</h3>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
            {LANGUAGES.map(({ name, level }) => (
              <div key={name} className="contents">
                <dt className="font-semibold">{name}</dt>
                <dd className="text-muted-foreground">{level}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
