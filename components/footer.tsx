import { ArrowUp } from "lucide-react"

export function Footer() {
  return (
    <footer className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-8 text-[0.9375rem] text-muted-foreground">
      <p>© {new Date().getFullYear()} Habibur Rahman. Dhaka, Bangladesh.</p>
      <a
        href="#top"
        className="group/top inline-flex min-h-11 items-center gap-2 font-medium text-foreground"
      >
        <span className="link-underline">Back to top</span>
        <ArrowUp
          aria-hidden="true"
          className="size-4 transition-transform duration-300 ease-out-soft group-hover/top:-translate-y-0.5"
        />
      </a>
    </footer>
  )
}
