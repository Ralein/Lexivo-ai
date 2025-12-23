"use client"

import { useEffect, useState } from "react"
import { translations } from "@/lib/translations"

export function useLanguage() {
  const [language, setLanguage] = useState<"en" | "ta">("en")

  useEffect(() => {
    const stored = localStorage.getItem("lexivo-language") as "en" | "ta" | null
    if (stored) {
      setLanguage(stored)
    }
  }, [])

  const toggleLanguage = (lang?: string) => {
    const newLang = lang || (language === "en" ? "ta" : "en")
    setLanguage(newLang as "en" | "ta")
    localStorage.setItem("lexivo-language", newLang)
  }

  const t = (key: string): string => {
    return translations[key]?.[language] || key
  }

  return { language, toggleLanguage, t }
}
