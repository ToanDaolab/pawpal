"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Globe } from "lucide-react"
import { getStoredLanguage, setStoredLanguage, type Language, t } from "@/lib/i18n"

interface LanguageSwitcherProps {
  onLanguageChange?: (lang: Language) => void
}

export function LanguageSwitcher({ onLanguageChange }: LanguageSwitcherProps) {
  const [currentLang, setCurrentLang] = useState<Language>("vi")

  useEffect(() => {
    setCurrentLang(getStoredLanguage())
  }, [])

  const handleLanguageChange = (lang: Language) => {
    setCurrentLang(lang)
    setStoredLanguage(lang)
    onLanguageChange?.(lang)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="flex items-center space-x-2">
          <Globe className="w-4 h-4" />
          <span className="text-sm">{currentLang === "vi" ? "VI" : "EN"}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => handleLanguageChange("vi")}>
          <span className={currentLang === "vi" ? "font-semibold" : ""}>{t("vietnamese", currentLang)}</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleLanguageChange("en")}>
          <span className={currentLang === "en" ? "font-semibold" : ""}>{t("english", currentLang)}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
