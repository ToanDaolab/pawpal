"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Eye, EyeOff, CheckCircle } from "lucide-react"
import { registerUser } from "@/lib/auth"
import { getStoredLanguage, t, type Language } from "@/lib/i18n"

interface RegisterDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSwitchToLogin: () => void
}

export function RegisterDialog({ open, onOpenChange, onSwitchToLogin }: RegisterDialogProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [lang, setLang] = useState<Language>("vi")

  useEffect(() => {
    setLang(getStoredLanguage())
  }, [])

  const validateForm = () => {
    if (username.length < 3) {
      setError(t("usernameRequired", lang))
      return false
    }

    if (password.length < 6) {
      setError(t("passwordRequired", lang))
      return false
    }

    if (password !== confirmPassword) {
      setError(t("passwordMismatch", lang))
      return false
    }

    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (!validateForm()) {
      setIsLoading(false)
      return
    }

    try {
      const result = registerUser(username, password)

      if (result.success) {
        setSuccess(true)
        setTimeout(() => {
          onSwitchToLogin()
          handleClose()
        }, 2000)
      } else {
        setError(result.message)
      }
    } catch (err) {
      setError("Đã xảy ra lỗi khi đăng ký")
    } finally {
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    onOpenChange(false)
    setUsername("")
    setPassword("")
    setConfirmPassword("")
    setError("")
    setSuccess(false)
  }

  if (success) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-[425px]">
          <div className="text-center py-8">
            <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />
            <DialogTitle className="text-xl mb-2">{t("registerSuccess", lang)}</DialogTitle>
            <DialogDescription>{t("registerSuccessDesc", lang)}</DialogDescription>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-center">{t("joinFamily", lang)}</DialogTitle>
          <DialogDescription className="text-center">{t("registerDesc", lang)}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="reg-username">{t("username", lang)}</Label>
            <Input
              id="reg-username"
              type="text"
              placeholder={t("chooseUsername", lang)}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reg-password">{t("password", lang)}</Label>
            <div className="relative">
              <Input
                id="reg-password"
                type={showPassword ? "text" : "password"}
                placeholder={t("createPassword", lang)}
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

          <div className="space-y-2">
            <Label htmlFor="reg-confirm-password">{t("confirmPassword", lang)}</Label>
            <div className="relative">
              <Input
                id="reg-confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder={t("confirmPasswordPlaceholder", lang)}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={isLoading}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                disabled={isLoading}
              >
                {showConfirmPassword ? (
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
                {t("creatingAccount", lang)}
              </>
            ) : (
              t("createAccount", lang)
            )}
          </Button>
        </form>

        <div className="text-center text-sm">
          <span className="text-gray-600">{t("haveAccount", lang)} </span>
          <Button
            variant="link"
            className="p-0 h-auto text-blue-600 hover:text-blue-700"
            onClick={onSwitchToLogin}
            disabled={isLoading}
          >
            {t("signInHere", lang)}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
