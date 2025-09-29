import type React from "react"
import type { Metadata } from "next"
import { DM_Sans, Poppins } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Full Stack Developer & AI Voice Agent Expert | Portfolio",
  description:
    "Professional portfolio showcasing full-stack development, AI voice agent setup, CRM integrations, and custom web solutions. Expertise in React, Next.js, WordPress, GoHighLevel, and more.",
  keywords:
    "Full Stack Developer, AI Voice Agent, React Developer, Next.js, WordPress, GoHighLevel, CRM Integration, Web Development, Portfolio",
  authors: [{ name: "Portfolio Owner" }],
  creator: "Portfolio Owner",
  publisher: "Portfolio Owner",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Full Stack Developer & AI Voice Agent Expert | Portfolio",
    description:
      "Professional portfolio showcasing full-stack development, AI voice agent setup, CRM integrations, and custom web solutions.",
    siteName: "Portfolio Website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Full Stack Developer & AI Voice Agent Expert | Portfolio",
    description:
      "Professional portfolio showcasing full-stack development, AI voice agent setup, CRM integrations, and custom web solutions.",
  },
  viewport: "width=device-width, initial-scale=1",
  generator: "Next.js",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${poppins.variable}`}>
      <head>
        <style>{`
html {
  font-family: ${dmSans.style.fontFamily}, ${poppins.style.fontFamily};
  --font-sans: ${dmSans.variable};
  --font-poppins: ${poppins.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
