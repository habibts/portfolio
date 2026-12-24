import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { SKILL_CATEGORIES } from "@/data/skills"

export function Skills() {
  return (
    <section
      id="skills"
      className="container-page"
      aria-labelledby="skills-heading"
    >
      <div className="section section-grid">
        <SectionHeading id="skills-heading" title="Skills" />
        <Reveal>
          <dl className="divide-y">
            {SKILL_CATEGORIES.map(({ title, skills }) => (
              <div
                key={title}
                className="grid gap-2.5 py-5 first:pt-0 last:pb-0 sm:grid-cols-[9rem_1fr] sm:gap-6"
              >
                <dt className="font-semibold sm:pt-1.5">{title}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-control border bg-surface px-3.5 py-1.5 text-[0.9375rem] font-medium"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
