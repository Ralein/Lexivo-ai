import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Noto_Sans_Tamil } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })
const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-tamil",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Lexivo AI - Legal Document Generator",
  description: "AI-powered legal, police, and court documentation generator and editor with Tamil and English support",
  keywords: ["legal documents", "Tamil legal", "document generator", "court documents", "police documentation"],
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
}

import { LanguageProvider } from "@/hooks/use-language"

// ... imports

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${notoTamil.variable}`}>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground selection:bg-accent selection:text-accent-foreground">

        <LanguageProvider>
          {children}
          <Analytics />
        </LanguageProvider>

      </body>
    </html>
  )
}
