"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Search, User, LogOut } from "lucide-react"
import { LoginDialog } from "@/components/auth/login-dialog"
import { RegisterDialog } from "@/components/auth/register-dialog"
import { UserMenu } from "@/components/auth/user-menu"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useAuth } from "@/components/auth/auth-provider"
import { getStoredLanguage, t, type Language } from "@/lib/i18n"
import { logoutUser } from "@/lib/auth"
import { toast } from "@/hooks/use-toast"

export function Header() {
  const [showLoginDialog, setShowLoginDialog] = useState(false)
  const [showRegisterDialog, setShowRegisterDialog] = useState(false)
  const [lang, setLang] = useState<Language>("vi")
  const { isAuthenticated, user, login, logout } = useAuth()

  useEffect(() => {
    setLang(getStoredLanguage())
  }, [])

  const handleSwitchToRegister = () => {
    setShowLoginDialog(false)
    setShowRegisterDialog(true)
  }

  const handleSwitchToLogin = () => {
    setShowRegisterDialog(false)
    setShowLoginDialog(true)
  }

  const handleLoginSuccess = () => {
    login()
  }

  const handleLogout = () => {
    logoutUser()
    toast({
      title: t("logoutSuccess", lang),
      description: t("seeYouSoon", lang),
    })
    logout()
  }

  const handleLanguageChange = (newLang: Language) => {
    setLang(newLang)
  }

  return (
    <>
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl">🐾</span>
            <span className="text-2xl font-bold text-blue-600">PawPal</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600">
              {t("home", lang)}
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-blue-600">
              {t("products", lang)}
            </Link>
            {/* <Link href="/about" className="text-gray-700 hover:text-blue-600">
              {t("about", lang)}
            </Link> */}
          </nav>

          <div className="flex items-center space-x-4">
            <Search className="w-5 h-5 text-gray-600 cursor-pointer" />
            <div className="w-5 h-5 text-gray-600 cursor-pointer">🛒</div>

            <LanguageSwitcher onLanguageChange={handleLanguageChange} />

            {isAuthenticated && user ? (
              <div className="flex items-center space-x-2">
                <UserMenu user={user} onLogout={handleLogout} />
                {/* Nút logout bổ sung */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">{t("logout", lang)}</span>
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowLoginDialog(true)}
                className="flex items-center space-x-2"
              >
                <User className="w-4 h-4" />
                <span>{t("login", lang)}</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      <LoginDialog
        open={showLoginDialog}
        onOpenChange={setShowLoginDialog}
        onLoginSuccess={handleLoginSuccess}
        onSwitchToRegister={handleSwitchToRegister}
      />

      <RegisterDialog
        open={showRegisterDialog}
        onOpenChange={setShowRegisterDialog}
        onSwitchToLogin={handleSwitchToLogin}
      />
    </>
  )
}
