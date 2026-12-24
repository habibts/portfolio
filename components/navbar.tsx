"use client"

import * as React from "react"
import { motion } from "motion/react"
import { Menu, Moon, Sun, X } from "lucide-react"

import { ScrollProgress } from "@/components/scroll-progress"
import { useTheme } from "@/components/theme-provider"
import { ButtonLink } from "@/components/ui/button-link"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { NAV_LINKS, RESUME_PATH } from "@/data/site"
import { useActiveSection } from "@/hooks/use-active-section"
import { cn } from "@/lib/utils"

const SECTION_IDS = NAV_LINKS.map((link) => link.id)

const iconButton =
  "grid size-11 place-items-center rounded-control text-foreground transition-colors duration-200 hover:bg-foreground/7"

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      aria-label="Switch between light and dark theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={iconButton}
    >
      <span className="relative size-5" aria-hidden="true">
        <Moon className="absolute inset-0 size-5 transition-[transform,opacity] duration-500 ease-out-soft dark:-rotate-90 dark:opacity-0" />
        <Sun className="absolute inset-0 size-5 rotate-90 opacity-0 transition-[transform,opacity] duration-500 ease-out-soft dark:rotate-0 dark:opacity-100" />
      </span>
    </button>
  )
}

export function Navbar() {
  const [open, setOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const active = useActiveSection(SECTION_IDS)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    const frame = window.requestAnimationFrame(onScroll)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-[var(--navbar-height)]">
      <div
        aria-hidden="true"
        className={cn(
          "glass absolute inset-0 border-x-0 border-t-0 border-b-border transition-opacity duration-300",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      />
      <ScrollProgress />
      <nav
        aria-label="Main"
        className="container-page relative flex h-full items-center justify-between gap-6"
      >
        <a
          href="#top"
          className="font-heading text-xl font-semibold tracking-[-0.02em]"
        >
          Habibur Rahman
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={cn(
                  "relative block rounded-control px-3.5 py-2.5 text-[0.9375rem] font-medium transition-colors duration-200",
                  active === id
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="nav-marker"
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-warm"
                    transition={{ type: "spring", stiffness: 400, damping: 36 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <ButtonLink href="#resume" className="ml-1 hidden sm:inline-flex">
            Resume
          </ButtonLink>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className={cn(iconButton, "lg:hidden")}
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent
              side="top"
              showCloseButton={false}
              className="gap-0 rounded-b-panel px-5 pt-3.5 pb-7 sm:px-8"
            >
              <div className="flex items-center justify-between">
                <SheetTitle className="text-xl font-semibold tracking-[-0.02em]">
                  Habibur Rahman
                </SheetTitle>
                <SheetClose aria-label="Close menu" className={iconButton}>
                  <X className="size-5" aria-hidden="true" />
                </SheetClose>
              </div>
              <ul className="mt-4">
                {NAV_LINKS.map(({ id, label }) => (
                  <li key={id} className="border-t">
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      className="flex min-h-14 items-center font-heading text-2xl font-medium"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={RESUME_PATH}
                download
                size="lg"
                onClick={() => setOpen(false)}
                className="mt-4 w-full"
              >
                Download resume
              </ButtonLink>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
