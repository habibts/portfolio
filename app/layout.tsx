import type { Metadata, Viewport } from "next"
import { Anek_Bangla, Hanken_Grotesk } from "next/font/google"

import "./globals.css"
import { MotionProvider } from "@/components/motion-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { EDUCATION } from "@/data/journey"
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/data/site"
import { GITHUB_PROFILE_URL, LINKEDIN_PROFILE_URL } from "@/data/social-links"
import { cn } from "@/lib/utils"

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" })

// Covers Latin and Bangla, so the Bazar Dor name sets in the same family.
const anek = Anek_Bangla({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anek",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  authors: [{ name: "Habibur Rahman", url: SITE_URL }],
  creator: "Habibur Rahman",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Habibur Rahman",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef4f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1513" },
  ],
}

const themeScript = `
  try {
    const stored = localStorage.getItem("theme");
    const theme = stored === "light" || stored === "dark" ? stored : "system";
    const resolved = theme === "system"
      ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      : theme;
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(resolved);
  } catch (_) {}
`

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Habibur Rahman",
  jobTitle: "Full-Stack Developer",
  url: SITE_URL,
  sameAs: [GITHUB_PROFILE_URL, LINKEDIN_PROFILE_URL],
  affiliation: { "@type": "CollegeOrUniversity", name: EDUCATION.school },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={cn("antialiased", hanken.variable, anek.variable)}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-svh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider defaultTheme="system">
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
