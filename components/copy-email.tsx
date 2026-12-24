"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"

import { EMAIL_ADDRESS } from "@/data/social-links"

export function CopyEmail() {
  const [state, setState] = React.useState<"idle" | "copied" | "failed">("idle")

  React.useEffect(() => {
    if (state === "idle") return
    const timer = window.setTimeout(() => setState("idle"), 2400)
    return () => window.clearTimeout(timer)
  }, [state])

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setState("copied")
    } catch {
      setState("failed")
    }
  }

  const Icon = state === "copied" ? Check : Copy
  const label = {
    idle: "Copy address",
    copied: "Copied",
    failed: "Select the address to copy it",
  }[state]

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-13 items-center justify-center gap-2 rounded-control border border-foreground/25 px-4.5 font-semibold transition-[background-color,border-color,transform] duration-200 hover:border-foreground/60 hover:bg-foreground/5 active:scale-[0.98] sm:px-6"
    >
      <Icon className="size-4" aria-hidden="true" />
      <span aria-live="polite">{label}</span>
    </button>
  )
}
