import { Reveal } from "@/components/ui/reveal"
import { cn } from "@/lib/utils"

export function SectionHeading({
  id,
  title,
  children,
  className,
}: {
  id: string
  title: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <h2 id={id} className="section-heading">
        {title}
      </h2>
      {children && (
        <p className="mt-4 text-lg text-muted-foreground">{children}</p>
      )}
    </Reveal>
  )
}
