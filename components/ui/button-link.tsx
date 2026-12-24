import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonLinkVariants = cva(
  "group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-control font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out-soft active:scale-[0.98] [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-card hover:bg-[color-mix(in_oklab,var(--primary)_88%,var(--foreground))] hover:shadow-lift",
        outline:
          "border border-foreground/25 text-foreground hover:border-foreground/60 hover:bg-foreground/5",
        quiet: "text-foreground hover:bg-foreground/7",
      },
      size: {
        md: "min-h-11 px-4 text-[0.9375rem]",
        lg: "min-h-13 px-4.5 text-base sm:px-6",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
)

type ButtonLinkProps = React.ComponentProps<"a"> &
  VariantProps<typeof buttonLinkVariants> & {
    /** Opens in a new tab and says so to screen readers. */
    external?: boolean
  }

export function ButtonLink({
  className,
  variant,
  size,
  external,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(buttonLinkVariants({ variant, size }), className)}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}
