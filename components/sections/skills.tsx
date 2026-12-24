import { SkillExplorer } from "@/components/skill-explorer"
import { SectionHeading } from "@/components/ui/section-heading"
import { EVERYDAY_TOOLS } from "@/data/skills"

const tools = new Intl.ListFormat("en").format(EVERYDAY_TOOLS)

export function Skills() {
  return (
    <section
      id="skills"
      className="section container-page"
      aria-labelledby="skills-heading"
    >
      <SectionHeading id="skills-heading" title="What I work with">
        Pick a technology to see which projects I used it in.
      </SectionHeading>
      <div className="mt-10 sm:mt-12">
        <SkillExplorer />
        <p className="mt-6 text-muted-foreground">
          My everyday tools are {tools}.
        </p>
      </div>
    </section>
  )
}
