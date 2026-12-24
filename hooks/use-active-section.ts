import * as React from "react"

/** Returns the id of the section currently under the navbar, or null above them. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = React.useState<string | null>(null)

  React.useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      let current: string | null = null
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && top <= line) current = id
      }
      setActive(atBottom ? ids[ids.length - 1] : current)
    }
    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    request()
    window.addEventListener("scroll", request, { passive: true })
    window.addEventListener("resize", request)
    return () => {
      window.removeEventListener("scroll", request)
      window.removeEventListener("resize", request)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [ids])

  return active
}
