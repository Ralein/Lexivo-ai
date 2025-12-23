"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { translations } from "@/lib/translations"

type Language = "en" | "ta"

interface LanguageContextType {
  language: Language
  toggleLanguage: (lang?: string) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  // Initialize from local storage after mount
  useEffect(() => {
    const stored = localStorage.getItem("lexivo-language") as Language | null
    if (stored) {
      setLanguage(stored)
    }
  }, [])

  const toggleLanguage = (lang?: string) => {
    const newLang = (lang as Language) || (language === "en" ? "ta" : "en")
    setLanguage(newLang)
    localStorage.setItem("lexivo-language", newLang)
  }

  const t = (key: string): string => {
    return translations[key]?.[language] || key
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
