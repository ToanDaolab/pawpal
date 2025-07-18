"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Eye, EyeOff } from "lucide-react"
import { loginUser } from "@/lib/auth"
import { getStoredLanguage, t, type Language } from "@/lib/i18n"
import { toast } from "@/hooks/use-toast"

interface LoginDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onLoginSuccess: () => void
  onSwitchToRegister: () => void
}

export function LoginDialog({ open, onOpenChange, onLoginSuccess, onSwitchToRegister }: LoginDialogProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [lang, setLang] = useState<Language>("vi")

  useEffect(() => {
    setLang(getStoredLanguage())
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const result = loginUser(username, password)

      if (result.success) {
        toast({
          title: t("loginSuccess", lang),
          description: `${t("welcome", lang)} ${username}!`,
        })
        onLoginSuccess()
        onOpenChange(false)
        setUsername("")
        setPassword("")
      } else {
        setError(result.message)
      }
    } catch (err) {
      setError("Đã xảy ra lỗi khi đăng nhập")
    } finally {
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    onOpenChange(false)
    setUsername("")
    setPassword("")
    setError("")
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-center">{t("welcome", lang)}</DialogTitle>
          <DialogDescription className="text-center">{t("loginDesc", lang)}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="username">{t("username", lang)}</Label>
            <Input
              id="username"
              type="text"
              placeholder={t("enterUsername", lang)}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">{t("password", lang)}</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder={t("enterPassword", lang)}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-gray-400" />
                ) : (
                  <Eye className="h-4 w-4 text-gray-400" />
                )}
              </Button>
            </div>
          </div>

          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t("signingIn", lang)}
              </>
            ) : (
              t("signIn", lang)
            )}
          </Button>
        </form>

        <div className="text-center text-sm">
          <span className="text-gray-600">{t("noAccount", lang)} </span>
          <Button
            variant="link"
            className="p-0 h-auto text-blue-600 hover:text-blue-700"
            onClick={onSwitchToRegister}
            disabled={isLoading}
          >
            {t("signUpHere", lang)}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
