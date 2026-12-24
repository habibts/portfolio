import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { CLUBS, EDUCATION, LANGUAGES } from "@/data/journey"

export function About() {
  return (
    <section
      id="about"
      className="border-y bg-surface"
      aria-labelledby="about-heading"
    >
      <div className="section section-grid container-page">
        <SectionHeading id="about-heading" title="About" />
        <Reveal>
          <div className="max-w-[42rem] space-y-5 text-lg">
            <p>
              I’m a full-stack developer and a computer science graduate of{" "}
              {EDUCATION.school}. I care about web applications that solve a
              real problem and stay easy to use.
            </p>
            <p className="text-muted-foreground">
              I like following a feature through every layer: a clear interface
              in React and Next.js, then the Node.js API and the database behind
              it. I’m also exploring where AI can be useful in the kind of
              applications I already build.
            </p>
            <p className="text-muted-foreground">
              I’m looking for a junior full-stack role, remote or in Dhaka,
              where I can build real products with a team.
            </p>
          </div>
          <dl className="mt-10 grid gap-8 border-t pt-8 sm:grid-cols-2">
            <div>
              <dt className="font-semibold">Languages</dt>
              {LANGUAGES.map(({ name, level }) => (
                <dd key={name} className="mt-1.5 text-muted-foreground">
                  {level ? `${name}, ${level}` : name}
                </dd>
              ))}
            </div>
            <div>
              <dt className="font-semibold">Club memberships</dt>
              {CLUBS.map((club) => (
                <dd key={club} className="mt-1.5 text-muted-foreground">
                  {club}
                </dd>
              ))}
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
