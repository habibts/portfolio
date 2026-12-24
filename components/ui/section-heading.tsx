import { Reveal } from "@/components/ui/reveal"

export function SectionHeading({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children?: React.ReactNode
}) {
  return (
    <Reveal className="max-w-xl">
      <h2 id={id} className="section-heading">
        {title}
      </h2>
      {children && <p className="mt-3 text-muted-foreground">{children}</p>}
    </Reveal>
  )
}
